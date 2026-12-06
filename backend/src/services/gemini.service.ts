import { z } from 'zod';
import { GoogleGenAI, Type } from '@google/genai';
import type { Schema } from '@google/genai';
import { env } from '../config/env';
import { AppError } from '../middleware/errorHandler';

// ── Request timeout (ms) ──────────────────────────────────────
const REQUEST_TIMEOUT_MS = 10_000;

// ── Wire schema (sent to Gemini as responseSchema) ────────────
// Explicit Schema object: the installed SDK (3.7.0) does not convert
// Zod schemas for responseSchema, so we define the wire schema
// explicitly and use the Zod schema below for validation only.
const responseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    productName: { type: Type.STRING, nullable: true },
    category: { type: Type.STRING, nullable: true },
    description: { type: Type.STRING, nullable: true },
    hsCode: { type: Type.STRING, nullable: true },
    confidence: { type: Type.STRING, enum: ['high', 'medium', 'low'] },
    standards: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          isNumber: { type: Type.STRING, nullable: true },
          title: { type: Type.STRING, nullable: true },
          scope: { type: Type.STRING, nullable: true },
          isPrimary: { type: Type.BOOLEAN },
        },
        required: ['isPrimary'],
      },
    },
    certification: {
      type: Type.OBJECT,
      properties: {
        scheme: { type: Type.STRING, enum: ['ISI_MARK', 'CRS', 'FMCS', 'ECO_MARK', 'HALLMARK', 'OTHER'], nullable: true },
        applicability: { type: Type.STRING, enum: ['MANDATORY', 'VOLUNTARY', 'NOT_APPLICABLE', 'UNVERIFIED'], nullable: true },
        applicationProcess: { type: Type.STRING, nullable: true },
        inspectionDetails: { type: Type.STRING, nullable: true },
      },
    },
    testingRequirements: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          testName: { type: Type.STRING, nullable: true },
          testDescription: { type: Type.STRING, nullable: true },
          standardReference: { type: Type.STRING, nullable: true },
          isMandatory: { type: Type.BOOLEAN },
        },
        required: ['isMandatory'],
      },
    },
    documents: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, nullable: true },
          description: { type: Type.STRING, nullable: true },
          category: { type: Type.STRING, nullable: true },
          isRequired: { type: Type.BOOLEAN },
        },
        required: ['isRequired'],
      },
    },
  },
  required: ['confidence', 'standards', 'certification', 'testingRequirements', 'documents'],
  propertyOrdering: [
    'productName', 'category', 'description', 'hsCode', 'confidence',
    'standards', 'certification', 'testingRequirements', 'documents',
  ],
};

// ── Zod schema: validates the model's output before returning ──
const standardSchema = z.object({
  isNumber: z.string().nullable(),
  title: z.string().nullable(),
  scope: z.string().nullable(),
  isPrimary: z.boolean(),
});

const certificationSchema = z.object({
  scheme: z.enum(['ISI_MARK', 'CRS', 'FMCS', 'ECO_MARK', 'HALLMARK', 'OTHER']).nullable(),
  applicability: z.enum(['MANDATORY', 'VOLUNTARY', 'NOT_APPLICABLE', 'UNVERIFIED']).nullable(),
  applicationProcess: z.string().nullable(),
  inspectionDetails: z.string().nullable(),
});

const testingRequirementSchema = z.object({
  testName: z.string().nullable(),
  testDescription: z.string().nullable(),
  standardReference: z.string().nullable(),
  isMandatory: z.boolean(),
});

const documentSchema = z.object({
  name: z.string().nullable(),
  description: z.string().nullable(),
  category: z.string().nullable(),
  isRequired: z.boolean(),
});

export const geminiProductResultSchema = z.object({
  productName: z.string().nullable(),
  category: z.string().nullable(),
  description: z.string().nullable(),
  hsCode: z.string().nullable(),
  confidence: z.enum(['high', 'medium', 'low']),
  standards: z.array(standardSchema),
  certification: certificationSchema,
  testingRequirements: z.array(testingRequirementSchema),
  documents: z.array(documentSchema),
});

export type GeminiProductResult = z.infer<typeof geminiProductResultSchema>;

// ── System instruction ─────────────────────────────────────────
const SYSTEM_INSTRUCTION = `You are an assistant for Indian BIS (Bureau of Indian Standards) compliance.

Rules:
- Answer ONLY about BIS/IS standards for Indian products.
- If the query is not a product, return an empty result: set productName to null, all description-like fields to null, and all arrays to empty.
- NEVER invent IS numbers. If you are unsure about an IS number, set that field to null and set confidence to "low".
- NEVER mention laboratories (no laboratory names, links, or references) in any field.
- All IS numbers must be real, published Bureau of Indian Standards numbers for the product, or null.`;

// ── Lazy client (only created when a key is configured) ───────
let client: GoogleGenAI | null = null;

function getClient(): GoogleGenAI {
  if (!env.GEMINI_API_KEY) {
    throw new AppError(
      'Gemini search is not configured. Set GEMINI_API_KEY in backend/.env (get a key at https://aistudio.google.com/apikey).',
      503,
    );
  }
  if (!client) {
    client = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY });
  }
  return client;
}

// ── Public API ────────────────────────────────────────────────
export async function searchProductWithGemini(query: string): Promise<GeminiProductResult> {
  const ai = getClient();

  let text: string | undefined;
  try {
    const call = ai.models.generateContent({
      model: env.GEMINI_MODEL,
      contents: `Product search query: ${query}`,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: 'application/json',
        responseSchema,
        httpOptions: { timeout: REQUEST_TIMEOUT_MS },
      },
    });

    // Hard 10s cap, independent of SDK timeout handling.
    const response = await Promise.race([
      call,
      new Promise<never>((_, reject) =>
        setTimeout(
          () => reject(new AppError('Gemini request timed out after 10 seconds.', 502)),
          REQUEST_TIMEOUT_MS,
        ),
      ),
    ]);

    text = response.text;
  } catch (err) {
    if (err instanceof AppError) throw err;
    // Never echo the API key (it is not part of SDK error messages, but be defensive).
    const message = (err instanceof Error ? err.message : String(err)).replace(env.GEMINI_API_KEY, '[redacted]');
    throw new AppError(`Gemini request failed: ${message}`, 502);
  }

  if (!text || !text.trim()) {
    throw new AppError('Gemini returned an empty response.', 502);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new AppError(`Gemini returned invalid JSON: ${text.slice(0, 200)}…`, 502);
  }

  const validated = geminiProductResultSchema.safeParse(parsed);
  if (!validated.success) {
    const issues = validated.error.issues.map(i => `${i.path.join('.')}: ${i.message}`).join('; ');
    throw new AppError(`Gemini response did not match the expected schema: ${issues}`, 502);
  }

  return validated.data;
}
