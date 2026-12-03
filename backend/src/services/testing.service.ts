import { prisma } from '../config/database';

/** Parse capabilities JSON string on a lab object */
function parseLab(lab: any) {
  try {
    lab.capabilities = typeof lab.capabilities === 'string'
      ? JSON.parse(lab.capabilities)
      : lab.capabilities ?? [];
  } catch {
    lab.capabilities = [];
  }
  return lab;
}

function parseNested(item: any) {
  if (item.laboratories) {
    item.laboratories = item.laboratories.map((lt: any) => {
      if (lt.laboratory) lt.laboratory = parseLab(lt.laboratory);
      return lt;
    });
  }
  return item;
}

export async function getAllTesting(params: { page: number; limit: number; productId?: string }) {
  const { page, limit, productId } = params;
  const skip = (page - 1) * limit;
  const where = productId ? { productId } : {};

  const [items, total] = await Promise.all([
    prisma.testingRequirement.findMany({
      where,
      include: {
        product: { include: { category: true } },
        laboratories: { include: { laboratory: true } },
      },
      skip,
      take: limit,
      orderBy: { testName: 'asc' },
    }),
    prisma.testingRequirement.count({ where }),
  ]);

  return { items: items.map(parseNested), total, page, limit };
}

export async function getTestingById(id: string) {
  const item = await prisma.testingRequirement.findUnique({
    where: { id },
    include: {
      product: { include: { category: true } },
      laboratories: { include: { laboratory: true } },
    },
  });
  return item ? parseNested(item) : null;
}
