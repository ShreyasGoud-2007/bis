import { prisma } from '../config/database';

export async function getAllDocuments(params: { page: number; limit: number; category?: string }) {
  const { page, limit, category } = params;
  const skip = (page - 1) * limit;
  const where = category ? { category: category as any } : {};

  const [items, total] = await Promise.all([
    prisma.document.findMany({ where, skip, take: limit, orderBy: { name: 'asc' } }),
    prisma.document.count({ where }),
  ]);

  return { items, total, page, limit };
}

export async function getDocumentById(id: string) {
  return prisma.document.findUnique({
    where: { id },
    include: { products: { include: { product: { include: { category: true } } } } },
  });
}
