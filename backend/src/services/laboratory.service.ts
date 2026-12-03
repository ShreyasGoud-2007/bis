import { prisma } from '../config/database';

/** Parse capabilities JSON string back to array, safe fallback to [] */
function parseCaps(lab: any) {
  try {
    lab.capabilities = typeof lab.capabilities === 'string'
      ? JSON.parse(lab.capabilities)
      : lab.capabilities ?? [];
  } catch {
    lab.capabilities = [];
  }
  return lab;
}

export async function getAllLaboratories(params: {
  page: number;
  limit: number;
  city?: string;
  state?: string;
}) {
  const { page, limit, city, state } = params;
  const skip = (page - 1) * limit;

  const where: any = {};
  if (city) where.city = { contains: city };
  if (state) where.state = { contains: state };

  const [laboratories, total] = await Promise.all([
    prisma.laboratory.findMany({ where, skip, take: limit, orderBy: { name: 'asc' } }),
    prisma.laboratory.count({ where }),
  ]);

  return { laboratories: laboratories.map(parseCaps), total, page, limit };
}

export async function getLaboratoryById(id: string) {
  const lab = await prisma.laboratory.findUnique({
    where: { id },
    include: {
      labTestings: { include: { testingRequirement: { include: { product: true } } } },
    },
  });
  return lab ? parseCaps(lab) : null;
}

export async function searchLaboratories(query: string) {
  const q = query.trim();
  // SQLite: no array operations; search name, city, state, capabilities string
  const labs = await prisma.laboratory.findMany({
    where: {
      OR: [
        { name: { contains: q } },
        { city: { contains: q } },
        { state: { contains: q } },
        { capabilities: { contains: q } },
      ],
    },
    take: 20,
    orderBy: { name: 'asc' },
  });
  return labs.map(parseCaps);
}
