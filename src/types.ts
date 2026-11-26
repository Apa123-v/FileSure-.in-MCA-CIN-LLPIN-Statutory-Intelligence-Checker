export type EntityType = 'Company' | 'LLP' | 'Unknown';
export type ListingStatus = 'Listed' | 'Unlisted' | 'Not Applicable' | 'Invalid';

export type CompanyCategory = 
  | 'Private Limited'
  | 'Public Limited'
  | 'One Person Company'
  | 'Central Government Company'
  | 'State Government Company'
  | 'Subsidiary of Foreign Company'
  | 'Section 8 / Non-Profit Company'
  | 'Guarantee Company (Public)'
  | 'Guarantee Company (Private)'
  | 'Unlimited Liability (Public)'
  | 'Unlimited Liability (Private)'
  | 'Financial Lease Company (Public)'
  | 'Limited Liability Partnership (LLP)'
  | 'Foreign LLP'
  | 'Unknown';

export interface SegmentBreakdown {
  label: string;
  code: string;
  startIndex: number;
  endIndex: number;
  meaning: string;
  isValid: boolean;
  notes?: string;
  colorScheme: 'blue' | 'emerald' | 'amber' | 'purple' | 'indigo' | 'rose' | 'slate';
}

export interface ParseResult {
  id: string;
  lineNumber: number;
  rawInput: string;
  cleanedInput: string;
  isValid: boolean;
  entityType: EntityType;
  listingStatus: ListingStatus;
  
  // Specific fields
  stateCode: string;
  stateName: string;
  yearOfIncorporation: number | null;
  companyTypeCode: string;
  companyTypeName: string;
  companyCategory: CompanyCategory;
  
  // Industry (CIN 5 digits)
  industryNicCode: string;
  industryDescription: string;
  
  // Serial / RoC registration
  registrationNumber: string;
  
  // LLP specific
  llpPrefix?: string;
  llpSerial?: string;
  
  // Errors and Diagnostic Warnings
  errors: string[];
  warnings: string[];
  
  // Detailed character segments for interactive UI
  segments: SegmentBreakdown[];
}

export interface SummaryStats {
  total: number;
  valid: number;
  invalid: number;
  companies: number;
  llps: number;
  listedCompanies: number;
  unlistedCompanies: number;
  avgParseTimeMs: number;
}
