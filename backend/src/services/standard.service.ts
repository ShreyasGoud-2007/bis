import { prisma } from '../config/database';

const standardInclude = {
  products: { include: { product: { include: { category: true } } } },
  dataSource: true,
};

export async function getAllStandards(params: { page: number; limit: number; status?: string }) {
  const { page, limit, status } = params;
  const skip = (page - 1) * limit;
  const where = status ? { status } : {};

  const [standards, total] = await Promise.all([
    prisma.standard.findMany({ where, skip, take: limit, orderBy: { isNumber: 'asc' } }),
    prisma.standard.count({ where }),
  ]);

  return { standards, total, page, limit };
}

export async function getStandardById(id: string) {
  return prisma.standard.findUnique({ where: { id }, include: standardInclude });
}

export async function searchStandards(query: string) {
  const q = query.trim();
  return prisma.standard.findMany({
    where: {
      OR: [
        { isNumber: { contains: q } },
        { title: { contains: q } },
        { scope: { contains: q } },
        { description: { contains: q } },
      ],
    },
    include: { products: { include: { product: { include: { category: true } } } } },
    take: 20,
    orderBy: { isNumber: 'asc' },
  });
}
