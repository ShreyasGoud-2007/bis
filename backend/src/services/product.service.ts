import { prisma } from '../config/database';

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

export async function getProductById(id: string) {
  const product = await prisma.product.findUnique({ where: { id }, include: productInclude });
  return product ? parseCapsOnProduct(product) : null;
}

export async function getProductBySlug(slug: string) {
  return prisma.product.findUnique({ where: { slug }, include: productInclude });
}

export async function searchProducts(query: string) {
  const q = query.trim();
  // SQLite: no mode:'insensitive' needed, contains is already case-insensitive
  return prisma.product.findMany({
    where: {
      OR: [
        { name: { contains: q } },
        { description: { contains: q } },
        { category: { name: { contains: q } } },
        { standards: { some: { standard: { isNumber: { contains: q } } } } },
      ],
    },
    include: { category: true, standards: { include: { standard: true } } },
    take: 20,
    orderBy: { name: 'asc' },
  });
}

export async function getCategories() {
  return prisma.category.findMany({ orderBy: { name: 'asc' } });
}
