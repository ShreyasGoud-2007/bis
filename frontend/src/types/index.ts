// ── API Response wrapper ──────────────────────────────────────
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  meta?: {
    total?: number;
    page?: number;
    limit?: number;
    query?: string;
    source?: 'gemini' | 'database';
  };
  error?: string;
}

// ── Enums (mirror backend) ────────────────────────────────────
export type VerificationStatus = 'VERIFIED' | 'UNVERIFIED' | 'DEMO';
export type StandardStatus = 'ACTIVE' | 'WITHDRAWN' | 'UNDER_REVISION';
export type CertificationScheme = 'ISI_MARK' | 'CRS' | 'FMCS' | 'ECO_MARK' | 'HALLMARK' | 'OTHER';
export type CertApplicability = 'MANDATORY' | 'VOLUNTARY' | 'NOT_APPLICABLE' | 'UNVERIFIED';
export type DocumentCategory = 'IDENTITY' | 'BUSINESS' | 'TECHNICAL' | 'TESTING' | 'FACILITY' | 'OTHER';

// ── Models ────────────────────────────────────────────────────
export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
}

export interface Standard {
  id: string;
  isNumber: string;
  title: string;
  scope: string;
  description: string;
  status: StandardStatus;
  publishedYear?: number;
  lastReviewedYear?: number;
  verificationStatus: VerificationStatus;
  sourceUrl?: string;
  products?: ProductStandardLink[];
}

export interface ProductStandardLink {
  id: string;
  isPrimary: boolean;
  standard?: Standard;
  product?: Product;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: Category;
  hsCode?: string;
  verificationStatus: VerificationStatus;
  aiConfidence?: 'high' | 'medium' | 'low';
  standards?: ProductStandardLink[];
  certifications?: Certification[];
  testingRequirements?: TestingRequirement[];
  documents?: ProductDocumentLink[];
  dataSource?: DataSource;
}

export interface Certification {
  id: string;
  productId: string;
  scheme: CertificationScheme;
  applicability: CertApplicability;
  applicationProcess?: string;
  inspectionDetails?: string;
  officialUrl?: string;
  verificationStatus: VerificationStatus;
  notes?: string;
  product?: Product;
}

export interface TestingRequirement {
  id: string;
  productId: string;
  testName: string;
  testDescription: string;
  testMethod?: string;
  standardReference?: string;
  isMandatory: boolean;
  verificationStatus: VerificationStatus;
  notes?: string;
  product?: Product;
  laboratories?: LabTestingLink[];
}

export interface LabTestingLink {
  id: string;
  laboratory?: Laboratory;
}

export interface Laboratory {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  pincode?: string;
  phone?: string;
  email?: string;
  website?: string;
  capabilities: string[];
  recognitionBody?: string;
  recognitionNo?: string;
  officialUrl?: string;
  isVerified: boolean;
}

export interface Document {
  id: string;
  name: string;
  description: string;
  category: DocumentCategory;
  isRequired: boolean;
  notes?: string;
}

export interface ProductDocumentLink {
  id: string;
  isRequired: boolean;
  document: Document;
}

export interface DataSource {
  id: string;
  name: string;
  url?: string;
  description?: string;
  isOfficial: boolean;
  lastVerifiedAt?: string;
}
