import { prisma } from '../config/database';

export async function getAllCertifications(params: {
  page: number;
  limit: number;
  scheme?: string;
  applicability?: string;
}) {
  const { page, limit, scheme, applicability } = params;
  const skip = (page - 1) * limit;

  const where: any = {};
  if (scheme) where.scheme = scheme;
  if (applicability) where.applicability = applicability;

  const [items, total] = await Promise.all([
    prisma.certification.findMany({
      where,
      include: { product: { include: { category: true } } },
      skip,
      take: limit,
    }),
    prisma.certification.count({ where }),
  ]);

  return { items, total, page, limit };
}

export async function getCertificationById(id: string) {
  return prisma.certification.findUnique({
    where: { id },
    include: {
      product: {
        include: {
          category: true,
          standards: { include: { standard: true } },
        },
      },
    },
  });
}
