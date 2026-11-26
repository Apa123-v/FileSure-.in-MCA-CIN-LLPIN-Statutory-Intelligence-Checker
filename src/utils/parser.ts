import { 
  ParseResult, 
  ListingStatus, 
  CompanyCategory, 
  SegmentBreakdown,
  SummaryStats 
} from '../types';
import { 
  MCA_STATE_CODES, 
  MCA_COMPANY_TYPES, 
  NIC_2DIGIT_DIVISIONS 
} from '../data/mcaConstants';

const CURRENT_YEAR = new Date().getFullYear();

/**
 * Main parser entry point. Processes a multi-line string of CINs and LLPINs.
 */
export function parseBulkInputs(rawText: string): { results: ParseResult[]; stats: SummaryStats } {
  const startTime = performance.now();
  const lines = rawText.split(/\r?\n/);
  const results: ParseResult[] = [];

  let lineIndex = 0;
  for (const rawLine of lines) {
    lineIndex++;
    const trimmed = rawLine.trim();
    if (!trimmed) {
      continue; // Skip purely empty lines
    }

    const parsed = parseSingleInput(trimmed, lineIndex);
    results.push(parsed);
  }

  const endTime = performance.now();
  const totalTime = Math.max(0.1, Number((endTime - startTime).toFixed(2)));

  const stats = calculateStats(results, totalTime);
  return { results, stats };
}

/**
 * Parses and validates an individual line item.
 */
export function parseSingleInput(input: string, lineNumber: number = 1): ParseResult {
  const id = `item-${lineNumber}-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
  // Remove accidental surrounding quotes, commas, semicolons or trailing periods
  const clean = input.replace(/^["'`\s]+|["'`,;\s]+$/g, '').trim().toUpperCase();

  // Determine potential type by structure heuristics
  const isLikelyLLP = /^[A-Z]{2,4}[- ]?[0-9]{3,5}$/i.test(clean) || 
                      (clean.length >= 7 && clean.length <= 9 && clean.includes('-'));

  if (isLikelyLLP || (clean.length >= 6 && clean.length <= 10 && !clean.startsWith('L') && !clean.startsWith('U'))) {
    // Attempt LLP parsing first
    const llpResult = parseLLPIN(input, clean, id, lineNumber);
    if (llpResult.isValid || clean.includes('-') || clean.length < 15) {
      return llpResult;
    }
  }

  // Otherwise, default to CIN parsing
  return parseCIN(input, clean, id, lineNumber);
}

/**
 * Parses and validates an Indian 21-character Corporate Identity Number (CIN).
 */
function parseCIN(rawInput: string, clean: string, id: string, lineNumber: number): ParseResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  const segments: SegmentBreakdown[] = [];

  let listingStatus: ListingStatus = 'Invalid';
  let stateCode = '';
  let stateName = 'Unknown State';
  let year: number | null = null;
  let companyTypeCode = '';
  let companyTypeName = 'Unknown Company Type';
  let companyCategory: CompanyCategory = 'Unknown';
  let industryNicCode = '';
  let industryDescription = 'Unrecognized Industry Code';
  let registrationNumber = '';

  const length = clean.length;

  if (length !== 21) {
    errors.push(
      `Invalid length: CIN must be exactly 21 characters long. Current input has ${length} characters.`
    );
  }

  // 1. Listing status: Position 0 (1st character)
  const listingChar = clean.charAt(0);
  if (listingChar === 'L') {
    listingStatus = 'Listed';
    segments.push({
      label: 'Listing Status',
      code: 'L',
      startIndex: 0,
      endIndex: 1,
      meaning: 'Listed on a recognized Indian Stock Exchange (BSE / NSE)',
      isValid: true,
      colorScheme: 'emerald'
    });
  } else if (listingChar === 'U') {
    listingStatus = 'Unlisted';
    segments.push({
      label: 'Listing Status',
      code: 'U',
      startIndex: 0,
      endIndex: 1,
      meaning: 'Unlisted Company (Closely held / not publicly traded)',
      isValid: true,
      colorScheme: 'blue'
    });
  } else {
    listingStatus = 'Invalid';
    errors.push(
      `Position 1 (Listing Status) must be either 'L' (Listed) or 'U' (Unlisted); found '${listingChar || 'empty'}'.`
    );
    segments.push({
      label: 'Listing Status',
      code: listingChar || '-',
      startIndex: 0,
      endIndex: 1,
      meaning: `Invalid listing identifier '${listingChar}'. Expected 'L' or 'U'.`,
      isValid: false,
      colorScheme: 'rose'
    });
  }

  // 2. Industry / NIC Code: Positions 1 to 5 (characters 2-6)
  const nicCode = clean.substring(1, 6);
  industryNicCode = nicCode;
  const isNicDigits = /^[0-9]{5}$/.test(nicCode);

  if (nicCode.length < 5) {
    errors.push(`Positions 2–6 (Economic Activity / NIC code) is incomplete; found '${nicCode}'.`);
    segments.push({
      label: 'NIC Industry Code',
      code: nicCode,
      startIndex: 1,
      endIndex: 6,
      meaning: 'Truncated 5-digit National Industrial Classification code.',
      isValid: false,
      colorScheme: 'rose'
    });
  } else if (!isNicDigits) {
    errors.push(
      `Positions 2–6 (NIC Industry Code) must be 5 numeric digits; found non-digit characters in '${nicCode}'.`
    );
    segments.push({
      label: 'NIC Industry Code',
      code: nicCode,
      startIndex: 1,
      endIndex: 6,
      meaning: `Invalid NIC code '${nicCode}'. Must contain 5 numbers [0-9].`,
      isValid: false,
      colorScheme: 'rose'
    });
  } else {
    // Decode 2-digit division
    const div2 = nicCode.substring(0, 2);
    const nicInfo = NIC_2DIGIT_DIVISIONS[div2];
    if (nicInfo) {
      industryDescription = `${nicInfo.sector}: ${nicInfo.description}`;
    } else {
      industryDescription = `General Commercial Activity (Division ${div2})`;
    }
    segments.push({
      label: 'NIC Industry Code',
      code: nicCode,
      startIndex: 1,
      endIndex: 6,
      meaning: industryDescription,
      isValid: true,
      colorScheme: 'purple'
    });
  }

  // 3. State Code: Positions 6 to 7 (characters 7-8)
  const stateChars = clean.substring(6, 8);
  stateCode = stateChars;

  if (stateChars.length < 2) {
    errors.push(`Positions 7–8 (State Code) is truncated; found '${stateChars}'.`);
    segments.push({
      label: 'State / UT',
      code: stateChars,
      startIndex: 6,
      endIndex: 8,
      meaning: 'Incomplete state abbreviation.',
      isValid: false,
      colorScheme: 'rose'
    });
  } else if (MCA_STATE_CODES[stateChars]) {
    stateName = MCA_STATE_CODES[stateChars];
    segments.push({
      label: 'State / UT',
      code: stateChars,
      startIndex: 6,
      endIndex: 8,
      meaning: stateName,
      isValid: true,
      colorScheme: 'indigo'
    });
  } else {
    errors.push(
      `Positions 7–8 (State Code) '${stateChars}' is not a recognized Indian State or Union Territory code.`
    );
    segments.push({
      label: 'State / UT',
      code: stateChars,
      startIndex: 6,
      endIndex: 8,
      meaning: `Invalid state code '${stateChars}'. Expected standard MCA code like MH, DL, KA, etc.`,
      isValid: false,
      colorScheme: 'rose'
    });
  }

  // 4. Year of Incorporation: Positions 8 to 11 (characters 9-12)
  const yearChars = clean.substring(8, 12);
  const isYearDigits = /^[0-9]{4}$/.test(yearChars);

  if (yearChars.length < 4) {
    errors.push(`Positions 9–12 (Year of Incorporation) is truncated; found '${yearChars}'.`);
    segments.push({
      label: 'Incorporation Year',
      code: yearChars,
      startIndex: 8,
      endIndex: 12,
      meaning: 'Incomplete year format.',
      isValid: false,
      colorScheme: 'rose'
    });
  } else if (!isYearDigits) {
    errors.push(
      `Positions 9–12 (Year of Incorporation) must be 4 numeric digits; found '${yearChars}'.`
    );
    segments.push({
      label: 'Incorporation Year',
      code: yearChars,
      startIndex: 8,
      endIndex: 12,
      meaning: `Invalid year format '${yearChars}'. Must be a 4-digit year.`,
      isValid: false,
      colorScheme: 'rose'
    });
  } else {
    const parsedYear = parseInt(yearChars, 10);
    year = parsedYear;
    if (parsedYear > CURRENT_YEAR) {
      errors.push(
        `Positions 9–12 (Incorporation Year) '${parsedYear}' cannot be in the future (current year: ${CURRENT_YEAR}).`
      );
      segments.push({
        label: 'Incorporation Year',
        code: yearChars,
        startIndex: 8,
        endIndex: 12,
        meaning: `Future year ${parsedYear} is invalid for registered companies.`,
        isValid: false,
        colorScheme: 'rose'
      });
    } else if (parsedYear < 1850) {
      errors.push(
        `Positions 9–12 (Incorporation Year) '${parsedYear}' pre-dates Indian corporate registration history (must be ≥ 1850).`
      );
      segments.push({
        label: 'Incorporation Year',
        code: yearChars,
        startIndex: 8,
        endIndex: 12,
        meaning: `Implausible historical year ${parsedYear}.`,
        isValid: false,
        colorScheme: 'rose'
      });
    } else {
      segments.push({
        label: 'Incorporation Year',
        code: yearChars,
        startIndex: 8,
        endIndex: 12,
        meaning: `Incorporated in calendar year ${parsedYear}`,
        isValid: true,
        colorScheme: 'amber'
      });
    }
  }

  // 5. Company Type / Classification: Positions 12 to 14 (characters 13-15)
  const typeChars = clean.substring(12, 15);
  companyTypeCode = typeChars;

  if (typeChars.length < 3) {
    errors.push(`Positions 13–15 (Company Classification) is truncated; found '${typeChars}'.`);
    segments.push({
      label: 'Company Type',
      code: typeChars,
      startIndex: 12,
      endIndex: 15,
      meaning: 'Incomplete company ownership code.',
      isValid: false,
      colorScheme: 'rose'
    });
  } else if (MCA_COMPANY_TYPES[typeChars]) {
    const typeMeta = MCA_COMPANY_TYPES[typeChars];
    companyTypeName = typeMeta.name;
    companyCategory = typeMeta.category;
    segments.push({
      label: 'Company Type',
      code: typeChars,
      startIndex: 12,
      endIndex: 15,
      meaning: `${typeMeta.name} (${typeMeta.legalAct})`,
      notes: typeMeta.description,
      isValid: true,
      colorScheme: 'blue'
    });
  } else {
    errors.push(
      `Positions 13–15 (Company Classification) '${typeChars}' is not a recognized MCA company type (expected PTC, PLC, OPC, GOI, SGC, FTC, NPL, GAP, GAT, ULL, ULT, or FLC).`
    );
    segments.push({
      label: 'Company Type',
      code: typeChars,
      startIndex: 12,
      endIndex: 15,
      meaning: `Unknown company classification '${typeChars}'.`,
      isValid: false,
      colorScheme: 'rose'
    });
  }

  // 6. RoC Registration Serial Number: Positions 15 to 20 (characters 16-21)
  const serialChars = clean.substring(15, 21);
  registrationNumber = serialChars;
  const isSerialDigits = /^[0-9]{6}$/.test(serialChars);

  if (serialChars.length < 6) {
    errors.push(
      `Positions 16–21 (RoC Registration Serial Number) is truncated; expected 6 digits, found ${serialChars.length} ('${serialChars}').`
    );
    segments.push({
      label: 'RoC Registration No.',
      code: serialChars,
      startIndex: 15,
      endIndex: 21,
      meaning: 'Incomplete registration sequence.',
      isValid: false,
      colorScheme: 'rose'
    });
  } else if (!isSerialDigits) {
    errors.push(
      `Positions 16–21 (RoC Registration Serial Number) must be 6 numeric digits; found '${serialChars}'.`
    );
    segments.push({
      label: 'RoC Registration No.',
      code: serialChars,
      startIndex: 15,
      endIndex: 21,
      meaning: `Invalid serial '${serialChars}'. Must be 6 digits allotted by Registrar of Companies.`,
      isValid: false,
      colorScheme: 'rose'
    });
  } else {
    segments.push({
      label: 'RoC Registration No.',
      code: serialChars,
      startIndex: 15,
      endIndex: 21,
      meaning: `Sequential Registrar of Companies (RoC) registration serial: ${serialChars}`,
      isValid: true,
      colorScheme: 'slate'
    });
  }

  // Check extra trailing characters
  if (clean.length > 21) {
    const extraChars = clean.substring(21);
    errors.push(`Input exceeds 21 characters: unexpected trailing characters '${extraChars}'.`);
    segments.push({
      label: 'Extra Characters',
      code: extraChars,
      startIndex: 21,
      endIndex: clean.length,
      meaning: `Unexpected surplus ${extraChars.length} characters beyond standard 21-char CIN length.`,
      isValid: false,
      colorScheme: 'rose'
    });
  }

  const isValid = errors.length === 0;

  return {
    id,
    lineNumber,
    rawInput,
    cleanedInput: clean,
    isValid,
    entityType: 'Company',
    listingStatus,
    stateCode,
    stateName,
    yearOfIncorporation: year,
    companyTypeCode,
    companyTypeName,
    companyCategory,
    industryNicCode,
    industryDescription,
    registrationNumber,
    errors,
    warnings,
    segments
  };
}

/**
 * Parses and validates an Indian Limited Liability Partnership Identification Number (LLPIN).
 * Format: Standard AAA-1234 (3 letters, hyphen, 4 digits) or Foreign LLP FLLP / FAA-1234
 */
function parseLLPIN(rawInput: string, clean: string, id: string, lineNumber: number): ParseResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  const segments: SegmentBreakdown[] = [];

  // Check if hyphen was omitted by mistake (e.g. AAA1234)
  let normalized = clean;
  if (/^[A-Z]{3}[0-9]{4}$/.test(clean)) {
    normalized = `${clean.substring(0, 3)}-${clean.substring(3)}`;
    warnings.push(
      `Missing hyphen delimiter: normalized '${clean}' to canonical MCA format '${normalized}'.`
    );
  }

  const match = normalized.match(/^([A-Z]+)([- ]?)([0-9]+)$/);

  let prefix = '';
  let delimiter = '';
  let serial = '';
  let isForeign = false;

  if (match) {
    prefix = match[1];
    delimiter = match[2];
    serial = match[3];
  } else {
    // Attempt split by hyphen
    const parts = normalized.split('-');
    prefix = parts[0] || '';
    serial = parts.slice(1).join('');
    delimiter = normalized.includes('-') ? '-' : '';
  }

  // 1. Prefix checks (usually 3 letters, or 4 for FLLP)
  if (prefix.startsWith('F') || prefix === 'FLLP') {
    isForeign = true;
  }

  if (!/^[A-Z]+$/.test(prefix)) {
    errors.push(
      `LLPIN alphabetic prefix must contain only letters [A-Z]; found '${prefix || 'empty'}'.`
    );
    segments.push({
      label: 'Series Prefix',
      code: prefix || '-',
      startIndex: 0,
      endIndex: prefix.length,
      meaning: 'Invalid prefix character sequence.',
      isValid: false,
      colorScheme: 'rose'
    });
  } else if (prefix.length !== 3 && !(isForeign && (prefix.length === 3 || prefix.length === 4))) {
    errors.push(
      `LLPIN alphabetic prefix must be exactly 3 letters (e.g. AAA, AAB); found ${prefix.length} letters ('${prefix}').`
    );
    segments.push({
      label: 'Series Prefix',
      code: prefix,
      startIndex: 0,
      endIndex: prefix.length,
      meaning: `Non-standard prefix length: ${prefix.length} characters.`,
      isValid: false,
      colorScheme: 'rose'
    });
  } else {
    segments.push({
      label: 'Series Prefix',
      code: prefix,
      startIndex: 0,
      endIndex: prefix.length,
      meaning: isForeign 
        ? `Foreign LLP series block (${prefix})`
        : `Chronological registration series block (${prefix})`,
      isValid: true,
      colorScheme: 'blue'
    });
  }

  // 2. Delimiter checks
  if (delimiter !== '-') {
    if (!delimiter) {
      errors.push("Missing hyphen separator '-' between prefix and serial number (e.g., AAA-1234).");
    } else {
      errors.push(`Invalid separator '${delimiter}'. Expected standard hyphen '-'.`);
    }
  } else {
    segments.push({
      label: 'Separator',
      code: '-',
      startIndex: prefix.length,
      endIndex: prefix.length + 1,
      meaning: 'Standard MCA hyphen separator',
      isValid: true,
      colorScheme: 'slate'
    });
  }

  // 3. Serial Number checks (4 digits)
  if (!/^[0-9]+$/.test(serial)) {
    errors.push(
      `LLPIN serial number must contain only numeric digits [0-9]; found '${serial || 'empty'}'.`
    );
    segments.push({
      label: 'Sequential Number',
      code: serial || '-',
      startIndex: prefix.length + (delimiter ? 1 : 0),
      endIndex: normalized.length,
      meaning: 'Invalid numeric serial.',
      isValid: false,
      colorScheme: 'rose'
    });
  } else if (serial.length !== 4) {
    errors.push(
      `LLPIN sequential number must be exactly 4 digits (0001–9999); found ${serial.length} digits ('${serial}').`
    );
    segments.push({
      label: 'Sequential Number',
      code: serial,
      startIndex: prefix.length + (delimiter ? 1 : 0),
      endIndex: normalized.length,
      meaning: `Invalid digit length: ${serial.length} digits (expected 4 digits).`,
      isValid: false,
      colorScheme: 'rose'
    });
  } else {
    segments.push({
      label: 'Sequential Number',
      code: serial,
      startIndex: prefix.length + (delimiter ? 1 : 0),
      endIndex: normalized.length,
      meaning: `Sequential registration allotment number: ${serial} of series ${prefix}`,
      isValid: true,
      colorScheme: 'emerald'
    });
  }

  const isValid = errors.length === 0;

  return {
    id,
    lineNumber,
    rawInput,
    cleanedInput: normalized,
    isValid,
    entityType: 'LLP',
    listingStatus: 'Unlisted', // Indian law does not permit public listing of LLPs
    stateCode: 'N/A',
    stateName: 'Not encoded in LLPIN (Centralized national allotment)',
    yearOfIncorporation: null,
    companyTypeCode: isForeign ? 'FLLP' : 'LLP',
    companyTypeName: isForeign 
      ? 'Foreign Limited Liability Partnership' 
      : 'Limited Liability Partnership',
    companyCategory: isForeign ? 'Foreign LLP' : 'Limited Liability Partnership (LLP)',
    industryNicCode: 'N/A',
    industryDescription: 'Industry activity is filed via Form FiLLiP, not encoded in LLPIN',
    registrationNumber: serial,
    llpPrefix: prefix,
    llpSerial: serial,
    errors,
    warnings,
    segments
  };
}

/**
 * Calculates aggregate summary metrics for the analyzed batch.
 */
function calculateStats(results: ParseResult[], avgParseTimeMs: number): SummaryStats {
  const total = results.length;
  let valid = 0;
  let invalid = 0;
  let companies = 0;
  let llps = 0;
  let listedCompanies = 0;
  let unlistedCompanies = 0;

  for (const r of results) {
    if (r.isValid) {
      valid++;
      if (r.entityType === 'Company') {
        companies++;
        if (r.listingStatus === 'Listed') {
          listedCompanies++;
        } else if (r.listingStatus === 'Unlisted') {
          unlistedCompanies++;
        }
      } else if (r.entityType === 'LLP') {
        llps++;
      }
    } else {
      invalid++;
      if (r.entityType === 'Company') companies++;
      else if (r.entityType === 'LLP') llps++;
    }
  }

  return {
    total,
    valid,
    invalid,
    companies,
    llps,
    listedCompanies,
    unlistedCompanies,
    avgParseTimeMs
  };
}
