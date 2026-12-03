/**
 * BISConnect – Demo Seed Data
 *
 * IMPORTANT: All data is DEMONSTRATION only.
 * IS numbers, cert applicability, lab details and testing requirements are illustrative.
 * Always verify at https://www.bis.gov.in/ and https://www.services.bis.gov.in/
 */

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting BISConnect demo seed...\n');

  // Clean up non-idempotent tables before re-seeding
  await prisma.labTesting.deleteMany({});
  await prisma.testingRequirement.deleteMany({});
  await prisma.certification.deleteMany({});
  console.log('   Cleared non-idempotent tables.');

  // ── Data Sources ──────────────────────────────────────────
  const demoSource = await prisma.dataSource.upsert({
    where: { id: 'demo-source-01' },
    update: {},
    create: {
      id: 'demo-source-01',
      name: 'BISConnect Demo Dataset',
      url: 'https://www.bis.gov.in/',
      description: 'Illustrative demonstration data. Not verified official BIS records.',
      isOfficial: false,
    },
  });

  await prisma.dataSource.upsert({
    where: { id: 'bis-official-01' },
    update: {},
    create: {
      id: 'bis-official-01',
      name: 'Bureau of Indian Standards (BIS)',
      url: 'https://www.bis.gov.in/',
      description: 'Official BIS website – primary reference for all standards.',
      isOfficial: true,
      lastVerifiedAt: new Date('2024-01-01'),
    },
  });

  // ── Categories ────────────────────────────────────────────
  const cats = await Promise.all([
    prisma.category.upsert({ where: { slug: 'electronics' }, update: {}, create: { name: 'Electronics & Electrical', slug: 'electronics', description: 'Consumer electronics, electrical appliances, wiring accessories' } }),
    prisma.category.upsert({ where: { slug: 'construction' }, update: {}, create: { name: 'Construction Materials', slug: 'construction', description: 'Cement, steel, pipes, building materials' } }),
    prisma.category.upsert({ where: { slug: 'toys' }, update: {}, create: { name: 'Toys & Children\'s Products', slug: 'toys', description: 'Toys, games, children\'s safety products' } }),
    prisma.category.upsert({ where: { slug: 'food-beverages' }, update: {}, create: { name: 'Food & Beverages', slug: 'food-beverages', description: 'Packaged foods, beverages, food processing equipment' } }),
    prisma.category.upsert({ where: { slug: 'chemicals' }, update: {}, create: { name: 'Chemicals & Fertilizers', slug: 'chemicals', description: 'Industrial chemicals, fertilizers, pesticides' } }),
    prisma.category.upsert({ where: { slug: 'automotive' }, update: {}, create: { name: 'Automotive & Accessories', slug: 'automotive', description: 'Vehicle components, tyres, batteries, accessories' } }),
    prisma.category.upsert({ where: { slug: 'textiles' }, update: {}, create: { name: 'Textiles & Apparel', slug: 'textiles', description: 'Fabrics, garments, yarn, textile processing' } }),
    prisma.category.upsert({ where: { slug: 'medical' }, update: {}, create: { name: 'Medical Devices', slug: 'medical', description: 'Medical equipment, devices, diagnostics' } }),
  ]);

  const catMap: Record<string, string> = {};
  for (const c of cats) catMap[c.slug] = c.id;

  // ── Standards ─────────────────────────────────────────────
  const standards = await Promise.all([
    prisma.standard.upsert({ where: { isNumber: 'IS 302' }, update: {}, create: { isNumber: 'IS 302', title: 'Safety of Household and Similar Electrical Appliances', scope: 'General and particular requirements for safety of household and similar electrical appliances', description: 'Specifies safety requirements for household electrical appliances including refrigerators, washing machines, air conditioners, and similar devices.', status: 'ACTIVE', publishedYear: 2008, verificationStatus: 'DEMO', sourceUrl: 'https://www.bis.gov.in/', dataSourceId: demoSource.id } }),
    prisma.standard.upsert({ where: { isNumber: 'IS 1489' }, update: {}, create: { isNumber: 'IS 1489', title: 'Portland Pozzolana Cement', scope: 'Specification for Portland pozzolana cement', description: 'Covers requirements for Portland pozzolana cement made by intimately and uniformly blending Portland cement and pozzolana.', status: 'ACTIVE', publishedYear: 1991, lastReviewedYear: 2015, verificationStatus: 'DEMO', sourceUrl: 'https://www.bis.gov.in/', dataSourceId: demoSource.id } }),
    prisma.standard.upsert({ where: { isNumber: 'IS 1077' }, update: {}, create: { isNumber: 'IS 1077', title: 'Common Burnt Clay Building Bricks', scope: 'Specification for common burnt clay building bricks', description: 'Lays down requirements for common burnt clay building bricks used in masonry construction.', status: 'ACTIVE', publishedYear: 1992, verificationStatus: 'DEMO', sourceUrl: 'https://www.bis.gov.in/', dataSourceId: demoSource.id } }),
    prisma.standard.upsert({ where: { isNumber: 'IS 2062' }, update: {}, create: { isNumber: 'IS 2062', title: 'Hot Rolled Medium and High Tensile Structural Steel', scope: 'Specification for steel used in structural applications', description: 'Covers requirements of weldable structural steel used for structural purposes in buildings, bridges and general construction.', status: 'ACTIVE', publishedYear: 2011, verificationStatus: 'DEMO', sourceUrl: 'https://www.bis.gov.in/', dataSourceId: demoSource.id } }),
    prisma.standard.upsert({ where: { isNumber: 'IS 1860' }, update: {}, create: { isNumber: 'IS 1860', title: 'Electric Fans for Household and Similar Purposes', scope: 'Safety requirements for electric fans', description: 'Specifies general and particular requirements for the safety and performance of electric fans for household and similar purposes.', status: 'ACTIVE', publishedYear: 2003, verificationStatus: 'DEMO', sourceUrl: 'https://www.bis.gov.in/', dataSourceId: demoSource.id } }),
    prisma.standard.upsert({ where: { isNumber: 'IS 1554' }, update: {}, create: { isNumber: 'IS 1554', title: 'PVC Insulated Cables for Working Voltages', scope: 'PVC insulated cables up to and including 1100V', description: 'Covers requirements for PVC insulated cables for working voltages up to and including 1100 V for use in power distribution.', status: 'ACTIVE', publishedYear: 1988, verificationStatus: 'DEMO', sourceUrl: 'https://www.bis.gov.in/', dataSourceId: demoSource.id } }),
    prisma.standard.upsert({ where: { isNumber: 'IS 10654' }, update: {}, create: { isNumber: 'IS 10654', title: 'Battery Operated Toys', scope: 'Safety requirements for battery operated toys', description: 'Specifies safety requirements for battery operated toys intended for use by children.', status: 'ACTIVE', publishedYear: 2006, verificationStatus: 'DEMO', sourceUrl: 'https://www.bis.gov.in/', dataSourceId: demoSource.id } }),
    prisma.standard.upsert({ where: { isNumber: 'IS 9873' }, update: {}, create: { isNumber: 'IS 9873', title: 'Toys - Safety Requirements', scope: 'General safety requirements for toys', description: 'Specifies safety requirements and test methods for toys. Aims to protect children from hazards presented by toys.', status: 'ACTIVE', publishedYear: 2019, verificationStatus: 'DEMO', sourceUrl: 'https://www.bis.gov.in/', dataSourceId: demoSource.id } }),
    prisma.standard.upsert({ where: { isNumber: 'IS 1443' }, update: {}, create: { isNumber: 'IS 1443', title: 'Electric Immersion Water Heaters', scope: 'Safety and performance of electric immersion water heaters', description: 'Specifies requirements for electric immersion type water heaters for household and similar use.', status: 'ACTIVE', publishedYear: 2010, verificationStatus: 'DEMO', sourceUrl: 'https://www.bis.gov.in/', dataSourceId: demoSource.id } }),
    prisma.standard.upsert({ where: { isNumber: 'IS 694' }, update: {}, create: { isNumber: 'IS 694', title: 'PVC Insulated Cables for Working Voltages up to 1100V', scope: 'Flexible cables and cords', description: 'Covers PVC insulated flexible cables and cords for internal wiring and general use.', status: 'ACTIVE', publishedYear: 2010, verificationStatus: 'DEMO', sourceUrl: 'https://www.bis.gov.in/', dataSourceId: demoSource.id } }),
  ]);

  const stdMap: Record<string, string> = {};
  for (const s of standards) stdMap[s.isNumber] = s.id;

  // ── Products ──────────────────────────────────────────────
  const products = await Promise.all([
    prisma.product.upsert({ where: { slug: 'ceiling-fan' }, update: {}, create: { name: 'Ceiling Fan', slug: 'ceiling-fan', description: 'An electric ceiling fan used for air circulation in household and commercial spaces. Operated at standard 230V AC supply.', categoryId: catMap['electronics'], hsCode: '8414.51', verificationStatus: 'DEMO', dataSourceId: demoSource.id } }),
    prisma.product.upsert({ where: { slug: 'pvc-insulated-cable' }, update: {}, create: { name: 'PVC Insulated Cable', slug: 'pvc-insulated-cable', description: 'PVC insulated electric cables for internal wiring and power distribution up to 1100V.', categoryId: catMap['electronics'], hsCode: '8544.49', verificationStatus: 'DEMO', dataSourceId: demoSource.id } }),
    prisma.product.upsert({ where: { slug: 'portland-pozzolana-cement' }, update: {}, create: { name: 'Portland Pozzolana Cement', slug: 'portland-pozzolana-cement', description: 'Blended hydraulic cement made by intimately mixing clinker, gypsum, and pozzolanic materials.', categoryId: catMap['construction'], hsCode: '2523.90', verificationStatus: 'DEMO', dataSourceId: demoSource.id } }),
    prisma.product.upsert({ where: { slug: 'structural-steel' }, update: {}, create: { name: 'Structural Steel (Hot Rolled)', slug: 'structural-steel', description: 'Hot rolled medium and high tensile structural steel for use in building, bridge and general construction.', categoryId: catMap['construction'], hsCode: '7216.33', verificationStatus: 'DEMO', dataSourceId: demoSource.id } }),
    prisma.product.upsert({ where: { slug: 'immersion-water-heater' }, update: {}, create: { name: 'Electric Immersion Water Heater', slug: 'immersion-water-heater', description: 'Electric immersion type water heater for domestic hot water supply.', categoryId: catMap['electronics'], hsCode: '8516.10', verificationStatus: 'DEMO', dataSourceId: demoSource.id } }),
    prisma.product.upsert({ where: { slug: 'battery-operated-toy' }, update: {}, create: { name: 'Battery Operated Toy', slug: 'battery-operated-toy', description: 'Children\'s toys powered by batteries, including remote-controlled cars, educational toys, and electronic games.', categoryId: catMap['toys'], hsCode: '9503.00', verificationStatus: 'DEMO', dataSourceId: demoSource.id } }),
    prisma.product.upsert({ where: { slug: 'common-burnt-clay-brick' }, update: {}, create: { name: 'Common Burnt Clay Building Brick', slug: 'common-burnt-clay-brick', description: 'Burnt clay bricks used for masonry construction in buildings and infrastructure.', categoryId: catMap['construction'], hsCode: '6901.00', verificationStatus: 'DEMO', dataSourceId: demoSource.id } }),
  ]);

  const prodMap: Record<string, string> = {};
  for (const p of products) prodMap[p.slug] = p.id;

  // ── Product-Standard links ─────────────────────────────────
  await Promise.all([
    prisma.productStandard.upsert({ where: { productId_standardId: { productId: prodMap['ceiling-fan'], standardId: stdMap['IS 1860'] } }, update: {}, create: { productId: prodMap['ceiling-fan'], standardId: stdMap['IS 1860'], isPrimary: true } }),
    prisma.productStandard.upsert({ where: { productId_standardId: { productId: prodMap['pvc-insulated-cable'], standardId: stdMap['IS 694'] } }, update: {}, create: { productId: prodMap['pvc-insulated-cable'], standardId: stdMap['IS 694'], isPrimary: true } }),
    prisma.productStandard.upsert({ where: { productId_standardId: { productId: prodMap['pvc-insulated-cable'], standardId: stdMap['IS 1554'] } }, update: {}, create: { productId: prodMap['pvc-insulated-cable'], standardId: stdMap['IS 1554'], isPrimary: false } }),
    prisma.productStandard.upsert({ where: { productId_standardId: { productId: prodMap['portland-pozzolana-cement'], standardId: stdMap['IS 1489'] } }, update: {}, create: { productId: prodMap['portland-pozzolana-cement'], standardId: stdMap['IS 1489'], isPrimary: true } }),
    prisma.productStandard.upsert({ where: { productId_standardId: { productId: prodMap['structural-steel'], standardId: stdMap['IS 2062'] } }, update: {}, create: { productId: prodMap['structural-steel'], standardId: stdMap['IS 2062'], isPrimary: true } }),
    prisma.productStandard.upsert({ where: { productId_standardId: { productId: prodMap['immersion-water-heater'], standardId: stdMap['IS 1443'] } }, update: {}, create: { productId: prodMap['immersion-water-heater'], standardId: stdMap['IS 1443'], isPrimary: true } }),
    prisma.productStandard.upsert({ where: { productId_standardId: { productId: prodMap['battery-operated-toy'], standardId: stdMap['IS 10654'] } }, update: {}, create: { productId: prodMap['battery-operated-toy'], standardId: stdMap['IS 10654'], isPrimary: true } }),
    prisma.productStandard.upsert({ where: { productId_standardId: { productId: prodMap['battery-operated-toy'], standardId: stdMap['IS 9873'] } }, update: {}, create: { productId: prodMap['battery-operated-toy'], standardId: stdMap['IS 9873'], isPrimary: false } }),
    prisma.productStandard.upsert({ where: { productId_standardId: { productId: prodMap['common-burnt-clay-brick'], standardId: stdMap['IS 1077'] } }, update: {}, create: { productId: prodMap['common-burnt-clay-brick'], standardId: stdMap['IS 1077'], isPrimary: true } }),
  ]);

  // ── Certifications ─────────────────────────────────────────
  await Promise.all([
    prisma.certification.create({ data: { productId: prodMap['ceiling-fan'], scheme: 'ISI_MARK', applicability: 'MANDATORY', applicationProcess: 'Apply to BIS via online portal at services.bis.gov.in. Submit application form with required documents. BIS officer evaluates the application and schedules factory inspection. Testing of product samples at BIS-recognized laboratories. Grant of licence on satisfactory compliance.', inspectionDetails: 'Factory inspection by BIS officer. Random sampling of products from factory and market. Annual surveillance inspection.', officialUrl: 'https://www.services.bis.gov.in/', verificationStatus: 'DEMO', notes: 'Demo data – verify mandatory applicability at services.bis.gov.in' } }),
    prisma.certification.create({ data: { productId: prodMap['pvc-insulated-cable'], scheme: 'ISI_MARK', applicability: 'MANDATORY', applicationProcess: 'Apply online at BIS services portal. Manufacturer must have adequate manufacturing and testing facilities.', inspectionDetails: 'BIS inspection of manufacturing premises. Testing of cable samples at accredited laboratories.', officialUrl: 'https://www.services.bis.gov.in/', verificationStatus: 'DEMO', notes: 'Demo data – verify at BIS portal' } }),
    prisma.certification.create({ data: { productId: prodMap['portland-pozzolana-cement'], scheme: 'ISI_MARK', applicability: 'MANDATORY', applicationProcess: 'Submit application to BIS with manufacturing details, QC plan, and test reports from NABL-accredited laboratory.', inspectionDetails: 'Plant inspection by BIS. Verification of raw material quality and production process.', officialUrl: 'https://www.services.bis.gov.in/', verificationStatus: 'DEMO', notes: 'Demo data' } }),
    prisma.certification.create({ data: { productId: prodMap['structural-steel'], scheme: 'ISI_MARK', applicability: 'MANDATORY', applicationProcess: 'Apply to BIS with melting/rolling process details, test equipment details, and quality management plan.', officialUrl: 'https://www.services.bis.gov.in/', verificationStatus: 'DEMO', notes: 'Demo data' } }),
    prisma.certification.create({ data: { productId: prodMap['battery-operated-toy'], scheme: 'ISI_MARK', applicability: 'MANDATORY', applicationProcess: 'Apply to BIS. Toys must comply with IS 9873 (Parts 1-19) and IS 10654. Testing at BIS-recognized laboratory required before licence grant.', inspectionDetails: 'Product testing for mechanical, electrical, flammability, and chemical safety hazards.', officialUrl: 'https://www.services.bis.gov.in/', verificationStatus: 'DEMO', notes: 'Demo data' } }),
  ]);

  // ── Testing Requirements ───────────────────────────────────
  const testReqs = await Promise.all([
    prisma.testingRequirement.create({ data: { productId: prodMap['ceiling-fan'], testName: 'Electrical Safety Test', testDescription: 'Tests insulation resistance, dielectric strength, and earthing continuity.', standardReference: 'IS 1860', isMandatory: true, verificationStatus: 'DEMO' } }),
    prisma.testingRequirement.create({ data: { productId: prodMap['ceiling-fan'], testName: 'Performance Test', testDescription: 'Measurement of air delivery, power consumption, and speed.', standardReference: 'IS 1360', isMandatory: true, verificationStatus: 'DEMO' } }),
    prisma.testingRequirement.create({ data: { productId: prodMap['pvc-insulated-cable'], testName: 'Conductor Resistance Test', testDescription: 'Measures DC resistance of conductor at 20 degrees C.', standardReference: 'IS 694', isMandatory: true, verificationStatus: 'DEMO' } }),
    prisma.testingRequirement.create({ data: { productId: prodMap['pvc-insulated-cable'], testName: 'Insulation Resistance Test', testDescription: 'Tests insulation resistance after immersion in water.', standardReference: 'IS 694', isMandatory: true, verificationStatus: 'DEMO' } }),
    prisma.testingRequirement.create({ data: { productId: prodMap['portland-pozzolana-cement'], testName: 'Compressive Strength Test', testDescription: 'Tests compressive strength of cement mortar cubes at 3, 7, and 28 days.', standardReference: 'IS 1489', isMandatory: true, verificationStatus: 'DEMO' } }),
    prisma.testingRequirement.create({ data: { productId: prodMap['battery-operated-toy'], testName: 'Mechanical Safety Test', testDescription: 'Tests for sharp edges, points, and small parts that could pose hazards to children.', standardReference: 'IS 9873', isMandatory: true, verificationStatus: 'DEMO' } }),
    prisma.testingRequirement.create({ data: { productId: prodMap['battery-operated-toy'], testName: 'Electrical Safety Test', testDescription: 'Tests voltage, current, temperature rise and short circuit protection for battery-operated toys.', standardReference: 'IS 10654', isMandatory: true, verificationStatus: 'DEMO' } }),
  ]);

  // ── Documents ──────────────────────────────────────────────
  const docs = await Promise.all([
    prisma.document.upsert({ where: { id: 'doc-01' }, update: {}, create: { id: 'doc-01', name: 'Business Registration Certificate', description: 'Certificate of incorporation or firm registration (SSI/MSME/Company)', category: 'BUSINESS', isRequired: true } }),
    prisma.document.upsert({ where: { id: 'doc-02' }, update: {}, create: { id: 'doc-02', name: 'Factory Licence', description: 'Valid factory licence issued by state authority', category: 'FACILITY', isRequired: true } }),
    prisma.document.upsert({ where: { id: 'doc-03' }, update: {}, create: { id: 'doc-03', name: 'Quality Control Plan', description: 'Documented in-process quality control procedures and test frequencies', category: 'TECHNICAL', isRequired: true } }),
    prisma.document.upsert({ where: { id: 'doc-04' }, update: {}, create: { id: 'doc-04', name: 'Product Test Report', description: 'Test report from a BIS-recognized/NABL-accredited laboratory confirming IS compliance', category: 'TESTING', isRequired: true } }),
    prisma.document.upsert({ where: { id: 'doc-05' }, update: {}, create: { id: 'doc-05', name: 'Layout Plan of Manufacturing Premises', description: 'Floor plan showing production area, testing area, and storage', category: 'FACILITY', isRequired: true } }),
    prisma.document.upsert({ where: { id: 'doc-06' }, update: {}, create: { id: 'doc-06', name: 'List of Testing Equipment', description: 'Complete list of testing and measuring instruments with calibration records', category: 'TECHNICAL', isRequired: true } }),
    prisma.document.upsert({ where: { id: 'doc-07' }, update: {}, create: { id: 'doc-07', name: 'Raw Material Sources', description: 'Details of raw material suppliers and input quality inspection records', category: 'TECHNICAL', isRequired: false } }),
    prisma.document.upsert({ where: { id: 'doc-08' }, update: {}, create: { id: 'doc-08', name: 'Trade Mark / Brand Name Authorisation', description: 'If a brand name is used, authorisation from the brand owner', category: 'BUSINESS', isRequired: false } }),
    prisma.document.upsert({ where: { id: 'doc-09' }, update: {}, create: { id: 'doc-09', name: 'GST Registration Certificate', description: 'Valid GSTIN registration document', category: 'BUSINESS', isRequired: true } }),
    prisma.document.upsert({ where: { id: 'doc-10' }, update: {}, create: { id: 'doc-10', name: 'PAN Card', description: 'Permanent Account Number card of the entity or proprietor', category: 'IDENTITY', isRequired: true } }),
  ]);

  // Link all documents to all products
  for (const product of products) {
    for (const doc of docs) {
      await prisma.productDocument.upsert({
        where: { productId_documentId: { productId: product.id, documentId: doc.id } },
        update: {},
        create: { productId: product.id, documentId: doc.id, isRequired: doc.isRequired },
      });
    }
  }

  // ── Laboratories ────────────────────────────────────────────
  const labs = await Promise.all([
    prisma.laboratory.upsert({ where: { id: 'lab-01' }, update: {}, create: { id: 'lab-01', name: 'Central Power Research Institute (CPRI)', address: 'Sir C.V. Raman Road, Sadashivanagar', city: 'Bengaluru', state: 'Karnataka', pincode: '560080', phone: '080-23601066', website: 'https://www.cpri.in/', capabilities: JSON.stringify(['Electrical safety testing', 'Power cables', 'Switchgear', 'Transformers', 'Energy meters']), recognitionBody: 'BIS / NABL', isVerified: false, officialUrl: 'https://www.cpri.in/' } }),
    prisma.laboratory.upsert({ where: { id: 'lab-02' }, update: {}, create: { id: 'lab-02', name: 'Electronics Regional Test Laboratory (ERTL) North', address: 'Plot No. 4-B, Sector 16A, Phase-V, NOIDA', city: 'Noida', state: 'Uttar Pradesh', pincode: '201301', phone: '0120-2516074', website: 'https://www.ertlindia.gov.in/', capabilities: JSON.stringify(['Electronics testing', 'EMI/EMC testing', 'Safety testing', 'Consumer electronics']), recognitionBody: 'NABL / BIS', isVerified: false, officialUrl: 'https://www.ertlindia.gov.in/' } }),
    prisma.laboratory.upsert({ where: { id: 'lab-03' }, update: {}, create: { id: 'lab-03', name: 'National Test House (NTH) Kolkata', address: 'Block GN, Sector V, Salt Lake', city: 'Kolkata', state: 'West Bengal', pincode: '700091', phone: '033-23673056', website: 'https://www.nth.gov.in/', capabilities: JSON.stringify(['Cement testing', 'Steel testing', 'Civil engineering materials', 'Construction materials', 'Chemicals']), recognitionBody: 'NABL', isVerified: false, officialUrl: 'https://www.nth.gov.in/' } }),
    prisma.laboratory.upsert({ where: { id: 'lab-04' }, update: {}, create: { id: 'lab-04', name: 'Central Institute of Plastics Engineering and Technology (CIPET)', address: 'T.V.K. Industrial Estate, Guindy', city: 'Chennai', state: 'Tamil Nadu', pincode: '600032', phone: '044-22254780', website: 'https://www.cipet.gov.in/', capabilities: JSON.stringify(['Plastics testing', 'PVC cable insulation', 'Polymer characterization', 'Food packaging']), recognitionBody: 'NABL / BIS', isVerified: false, officialUrl: 'https://www.cipet.gov.in/' } }),
    prisma.laboratory.upsert({ where: { id: 'lab-05' }, update: {}, create: { id: 'lab-05', name: 'Toys Testing Laboratory (Toy Research Institute)', address: 'D-2/1, Okhla Industrial Area, Phase-II', city: 'New Delhi', state: 'Delhi', pincode: '110020', capabilities: JSON.stringify(['Toy safety testing', 'Mechanical hazards', 'Flammability', 'Chemical safety in toys', 'Electrical toy testing']), recognitionBody: 'BIS Recognized (Demo - verify at BIS portal)', isVerified: false, officialUrl: 'https://www.bis.gov.in/' } }),
    prisma.laboratory.upsert({ where: { id: 'lab-06' }, update: {}, create: { id: 'lab-06', name: 'BIS Laboratory, New Delhi', address: 'Manak Bhavan, 9 Bahadur Shah Zafar Marg', city: 'New Delhi', state: 'Delhi', pincode: '110002', phone: '011-23230131', website: 'https://www.bis.gov.in/', capabilities: JSON.stringify(['BIS certification testing', 'Product conformity', 'Various IS standards']), recognitionBody: 'BIS', isVerified: false, officialUrl: 'https://www.bis.gov.in/' } }),
  ]);

  // Link labs to testing requirements
  await Promise.all([
    prisma.labTesting.upsert({ where: { laboratoryId_testingRequirementId: { laboratoryId: 'lab-01', testingRequirementId: testReqs[0].id } }, update: {}, create: { laboratoryId: 'lab-01', testingRequirementId: testReqs[0].id } }),
    prisma.labTesting.upsert({ where: { laboratoryId_testingRequirementId: { laboratoryId: 'lab-01', testingRequirementId: testReqs[1].id } }, update: {}, create: { laboratoryId: 'lab-01', testingRequirementId: testReqs[1].id } }),
    prisma.labTesting.upsert({ where: { laboratoryId_testingRequirementId: { laboratoryId: 'lab-04', testingRequirementId: testReqs[2].id } }, update: {}, create: { laboratoryId: 'lab-04', testingRequirementId: testReqs[2].id } }),
    prisma.labTesting.upsert({ where: { laboratoryId_testingRequirementId: { laboratoryId: 'lab-04', testingRequirementId: testReqs[3].id } }, update: {}, create: { laboratoryId: 'lab-04', testingRequirementId: testReqs[3].id } }),
    prisma.labTesting.upsert({ where: { laboratoryId_testingRequirementId: { laboratoryId: 'lab-03', testingRequirementId: testReqs[4].id } }, update: {}, create: { laboratoryId: 'lab-03', testingRequirementId: testReqs[4].id } }),
    prisma.labTesting.upsert({ where: { laboratoryId_testingRequirementId: { laboratoryId: 'lab-05', testingRequirementId: testReqs[5].id } }, update: {}, create: { laboratoryId: 'lab-05', testingRequirementId: testReqs[5].id } }),
    prisma.labTesting.upsert({ where: { laboratoryId_testingRequirementId: { laboratoryId: 'lab-05', testingRequirementId: testReqs[6].id } }, update: {}, create: { laboratoryId: 'lab-05', testingRequirementId: testReqs[6].id } }),
  ]);

  console.log('\n✅ Seed complete!');
  console.log('   Categories:', cats.length);
  console.log('   Standards:', standards.length);
  console.log('   Products:', products.length);
  console.log('   Testing requirements:', testReqs.length);
  console.log('   Documents:', docs.length);
  console.log('   Laboratories:', labs.length);
  console.log('\n   DATABASE: SQLite (backend/prisma/bisconnect.db)');
  console.log('   NOTE: All data is DEMONSTRATION only.\n');
}

main()
  .catch(e => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
