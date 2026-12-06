import { prisma } from '../config/database';
import { env } from '../config/env';
import { searchProductWithGemini } from './gemini.service';
import type { GeminiProductResult } from './gemini.service';

const productInclude = {
  category: true,
  standards: { include: { standard: true } },
  certifications: true,
  testingRequirements: {
    include: { laboratories: { include: { laboratory: true } } },
  },
  documents: { include: { document: true } },
  dataSource: true,
};

export async function getAllProducts(params: {
  page: number;
  limit: number;
  category?: string;
}) {
  const { page, limit, category } = params;
  const skip = (page - 1) * limit;

  const where = category ? { category: { slug: category } } : {};

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where,
      include: { category: true, standards: { include: { standard: true } } },
      skip,
      take: limit,
      orderBy: { name: 'asc' },
    }),
    prisma.product.count({ where }),
  ]);

  return { products, total, page, limit };
}

function parseCapsOnProduct(product: any) {
  if (product?.testingRequirements) {
    product.testingRequirements = product.testingRequirements.map((req: any) => {
      if (req.laboratories) {
        req.laboratories = req.laboratories.map((lt: any) => {
          if (lt.laboratory && typeof lt.laboratory.capabilities === 'string') {
            try { lt.laboratory.capabilities = JSON.parse(lt.laboratory.capabilities); }
            catch { lt.laboratory.capabilities = []; }
          }
          return lt;
        });
      }
      return req;
    });
  }
  return product;
}

// ══════════════════════════════════════════════════════════════
// Gemini-backed product search
// ══════════════════════════════════════════════════════════════

const GEMINI_CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

interface GeminiCacheEntry {
  /** Mapped products ([] when Gemini determined "not a product"). */
  products: any[];
  expires: number;
}

/** query (lowercased, trimmed) -> cached entry */
const geminiCache = new Map<string, GeminiCacheEntry>();

function removeExpiredGeminiCacheEntries(now = Date.now()) {
  for (const [key, entry] of geminiCache) {
    if (entry.expires <= now) geminiCache.delete(key);
  }
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const STOPWORDS = new Set(['the', 'and', 'for', 'with', 'from', 'this', 'that']);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length >= 3 && !STOPWORDS.has(t));
}

/**
 * Find up to `max` laboratories from the SQLite table whose
 * capabilities (JSON-encoded string) match the test / category /
 * product keywords. Gemini never supplies lab names — labs are
 * always sourced from our own mock data.
 */
async function findMatchingLabs(
  testName: string,
  testDescription: string,
  category: string,
  productName: string,
  max = 3,
): Promise<any[]> {
  const labs = await prisma.laboratory.findMany();
  const queryTokens = new Set(
    tokenize([testName, testDescription, category, productName].filter(Boolean).join(' ')),
  );
  if (queryTokens.size === 0) return [];

  const scored = labs
    .map((lab) => {
      let capabilities: string[] = [];
      try {
        const parsed = JSON.parse(lab.capabilities);
        if (Array.isArray(parsed)) capabilities = parsed.map(String);
      } catch {
        capabilities = [];
      }

      const capabilityTokens = new Set(
        capabilities.flatMap((c) => tokenize(c)),
      );
      let score = 0;
      for (const token of queryTokens) {
        if (capabilityTokens.has(token)) score += 2;
      }
      return { lab, capabilities, score };
    })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, max);

  return scored.map(({ lab, capabilities }) => ({
    ...lab,
    capabilities, // array, matching the parsed shape used elsewhere
  }));
}

/** Match Gemini's free-text category against the real Category table. */
async function resolveCategory(categoryName: string | null): Promise<any> {
  if (!categoryName?.trim()) {
    return { id: 'ai-uncategorized', name: 'Uncategorized (AI)', slug: 'ai-uncategorized', description: null, createdAt: null, updatedAt: null };
  }
  const normalized = categoryName.toLowerCase().replace(/[^a-z0-9]+/g, '');
  const categories = await prisma.category.findMany();
  const match = categories.find(
    (c) => c.name.toLowerCase().replace(/[^a-z0-9]+/g, '') === normalized,
  );
  if (match) return match;
  return {
    id: `ai-cat-${slugify(categoryName)}`,
    name: categoryName,
    slug: `ai-${slugify(categoryName)}`,
    description: null,
    createdAt: null,
    updatedAt: null,
  };
}

/** Map a validated Gemini result into the Product JSON shape the frontend uses. */
async function mapGeminiProduct(result: GeminiProductResult): Promise<any> {
  const now = new Date().toISOString();
  const id = `ai-${slugify(result.productName!)}`;
  const category = await resolveCategory(result.category);

  const standards = result.standards.map((s, i) => ({
    id: `${id}-ps-${i}`,
    productId: id,
    standardId: `${id}-std-${i}`,
    isPrimary: s.isPrimary,
    notes: null,
    createdAt: now,
    standard: {
      id: `${id}-std-${i}`,
      isNumber: s.isNumber,
      title: s.title,
      scope: s.scope,
      description: null,
      status: 'ACTIVE',
      publishedYear: null,
      lastReviewedYear: null,
      verificationStatus: 'UNVERIFIED',
      sourceUrl: 'https://www.bis.gov.in/',
      dataSourceId: null,
      createdAt: now,
      updatedAt: now,
    },
  }));

  const cert = result.certification;
  const hasCert =
    cert && (cert.scheme || cert.applicability || cert.applicationProcess || cert.inspectionDetails);
  const certifications = hasCert
    ? [{
        id: `${id}-cert-0`,
        productId: id,
        scheme: cert.scheme,
        applicability: cert.applicability,
        applicationProcess: cert.applicationProcess,
        inspectionDetails: cert.inspectionDetails,
        officialUrl: 'https://www.services.bis.gov.in/',
        verificationStatus: 'UNVERIFIED',
        notes: 'AI-generated — verify applicability at the official BIS portal.',
        createdAt: now,
        updatedAt: now,
      }]
    : [];

  const testingRequirements = [];
  for (let i = 0; i < result.testingRequirements.length; i++) {
    const t = result.testingRequirements[i];
    const reqId = `${id}-tr-${i}`;
    const labs = await findMatchingLabs(
      t.testName ?? '',
      t.testDescription ?? '',
      result.category ?? '',
      result.productName ?? '',
    );
    testingRequirements.push({
      id: reqId,
      productId: id,
      testName: t.testName,
      testDescription: t.testDescription,
      testMethod: null,
      standardReference: t.standardReference,
      isMandatory: t.isMandatory,
      verificationStatus: 'UNVERIFIED',
      notes: null,
      createdAt: now,
      updatedAt: now,
      laboratories: labs.map((lab, j) => ({
        id: `${reqId}-lt-${j}`,
        laboratoryId: lab.id,
        testingRequirementId: reqId,
        createdAt: now,
        laboratory: lab,
      })),
    });
  }

  const documents = result.documents.map((d, i) => ({
    id: `${id}-pd-${i}`,
    productId: id,
    documentId: `${id}-doc-${i}`,
    isRequired: d.isRequired,
    notes: null,
    createdAt: now,
    document: {
      id: `${id}-doc-${i}`,
      name: d.name,
      description: d.description,
      category: d.category,
      isRequired: d.isRequired,
      notes: null,
      createdAt: now,
      updatedAt: now,
    },
  }));

  return {
    id,
    name: result.productName,
    slug: slugify(result.productName!),
    description: result.description,
    categoryId: category.id,
    hsCode: result.hsCode,
    verificationStatus: 'UNVERIFIED',
    dataSourceId: 'gemini',
    createdAt: now,
    updatedAt: now,
    category,
    standards,
    certifications,
    testingRequirements,
    documents,
    dataSource: {
      id: 'gemini',
      name: 'Google Gemini (AI-generated)',
      url: 'https://aistudio.google.com/',
      description: 'AI-generated result. Not verified. Always confirm with official BIS sources.',
      isOfficial: false,
      lastVerifiedAt: null,
      createdAt: now,
      updatedAt: now,
    },
    // extra signal fields
    aiConfidence: result.confidence,
  };
}

function cacheGeminiResult(queryKey: string, products: any[]) {
  removeExpiredGeminiCacheEntries();
  const entry = { products, expires: Date.now() + GEMINI_CACHE_TTL_MS };
  geminiCache.set(queryKey, entry);
}

export type SearchSource = 'gemini' | 'database';

export async function searchProducts(query: string): Promise<{
  products: any[];
  source: SearchSource;
}> {
  const q = query.trim();
  const cacheKey = q.toLowerCase();

  // ── Gemini path (only when an API key is configured) ──────
  if (env.GEMINI_API_KEY) {
    removeExpiredGeminiCacheEntries();
    const cached = geminiCache.get(cacheKey);
    if (cached) {
      console.info('Gemini product search cache hit.');
      return { products: cached.products, source: 'gemini' };
    }

    try {
      const result = await searchProductWithGemini(q);
      if (result.productName) {
        const product = await mapGeminiProduct(result);
        cacheGeminiResult(cacheKey, [product]);
        return { products: [product], source: 'gemini' };
      }
      // Gemini determined the query is not a product — cache the empty answer
      cacheGeminiResult(cacheKey, []);
      return { products: [], source: 'gemini' };
    } catch (err) {
      console.warn(
        '⚠️  Gemini search failed, falling back to database search:',
        err instanceof Error ? err.message : err,
      );
      // fall through to the database path
    }
  }

  // ── Database fallback ──────────────────────────────────────
  // Token-aware search: a multi-word query like "pvc cable" should
  // match "PVC Insulated Cable" (the old single-substring LIKE missed it).
  const tokens = q
    .toLowerCase()
    .split(/\s+/)
    .map((t) => t.replace(/[^a-z0-9.]/g, ''))
    .filter((t) => t.length >= 3)
    .slice(0, 8);
  const searchTerms = tokens.length > 0 ? tokens : [q];

  const orClauses = searchTerms.flatMap((term) => [
    { name: { contains: term } },
    { description: { contains: term } },
    { category: { name: { contains: term } } },
    { standards: { some: { standard: { isNumber: { contains: term } } } } },
  ]);

  const products = await prisma.product.findMany({
    where: { OR: orClauses },
    include: { category: true, standards: { include: { standard: true } } },
    take: 20,
    orderBy: { name: 'asc' },
  });
  return { products, source: 'database' };
}

export async function getProductById(id: string) {
  // Gemini-generated products live in the in-memory cache
  if (id.startsWith('ai-')) {
    removeExpiredGeminiCacheEntries();
    for (const entry of geminiCache.values()) {
      const product = entry.products.find((cachedProduct) => cachedProduct.id === id);
      if (product) return product;
    }
    return null;
  }
  const product = await prisma.product.findUnique({ where: { id }, include: productInclude });
  return product ? parseCapsOnProduct(product) : null;
}

export async function getProductBySlug(slug: string) {
  return prisma.product.findUnique({ where: { slug }, include: productInclude });
}

export async function getCategories() {
  return prisma.category.findMany({ orderBy: { name: 'asc' } });
}
