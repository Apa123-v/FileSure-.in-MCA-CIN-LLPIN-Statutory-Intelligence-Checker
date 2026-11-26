// Complete MCA State Codes mapping (incorporates historical, renamed and UT variations)
export const MCA_STATE_CODES: Record<string, string> = {
  'AN': 'Andaman and Nicobar Islands',
  'AP': 'Andhra Pradesh',
  'AR': 'Arunachal Pradesh',
  'AS': 'Assam',
  'BR': 'Bihar',
  'CH': 'Chandigarh',
  'CG': 'Chhattisgarh',
  'CT': 'Chhattisgarh (historical CT)',
  'DD': 'Daman and Diu',
  'DN': 'Dadra and Nagar Haveli',
  'DH': 'Dadra and Nagar Haveli and Daman and Diu',
  'DL': 'Delhi',
  'GA': 'Goa',
  'GJ': 'Gujarat',
  'HP': 'Himachal Pradesh',
  'HR': 'Haryana',
  'JH': 'Jharkhand',
  'JK': 'Jammu and Kashmir',
  'KA': 'Karnataka',
  'KL': 'Kerala',
  'LA': 'Ladakh',
  'LD': 'Lakshadweep',
  'MP': 'Madhya Pradesh',
  'MH': 'Maharashtra',
  'MN': 'Manipur',
  'ML': 'Meghalaya',
  'MZ': 'Mizoram',
  'NL': 'Nagaland',
  'OD': 'Odisha',
  'OR': 'Odisha (historical OR)',
  'PB': 'Punjab',
  'PY': 'Puducherry',
  'RJ': 'Rajasthan',
  'SK': 'Sikkim',
  'TN': 'Tamil Nadu',
  'TR': 'Tripura',
  'TS': 'Telangana',
  'TG': 'Telangana (state gazette code)',
  'UP': 'Uttar Pradesh',
  'UT': 'Uttarakhand',
  'UK': 'Uttarakhand (alt UK)',
  'UR': 'Uttarakhand (historical Uttaranchal)',
  'UC': 'Uttarakhand (alt UC)',
  'WB': 'West Bengal',
};

export interface CompanyTypeMeta {
  code: string;
  name: string;
  description: string;
  legalAct: string;
  isPublic: boolean;
  category: 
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
    | 'Unknown';
}

export const MCA_COMPANY_TYPES: Record<string, CompanyTypeMeta> = {
  'PTC': {
    code: 'PTC',
    name: 'Private Limited Company',
    description: 'Privately held company with restrictions on share transfer and maximum 200 members.',
    legalAct: 'Companies Act, 2013 § 2(68)',
    isPublic: false,
    category: 'Private Limited',
  },
  'PLC': {
    code: 'PLC',
    name: 'Public Limited Company',
    description: 'Company whose shares may be publicly traded or held with minimum 7 members and no upper cap.',
    legalAct: 'Companies Act, 2013 § 2(71)',
    isPublic: true,
    category: 'Public Limited',
  },
  'OPC': {
    code: 'OPC',
    name: 'One Person Company',
    description: 'A company formed with only one person as member and director under modern MCA rules.',
    legalAct: 'Companies Act, 2013 § 2(62)',
    isPublic: false,
    category: 'One Person Company',
  },
  'GOI': {
    code: 'GOI',
    name: 'Central Government Company',
    description: 'Company in which not less than 51% of paid-up share capital is held by the Government of India.',
    legalAct: 'Companies Act, 2013 § 2(45)',
    isPublic: true,
    category: 'Central Government Company',
  },
  'SGC': {
    code: 'SGC',
    name: 'State Government Company',
    description: 'Company in which not less than 51% of paid-up capital is held by one or more State Governments.',
    legalAct: 'Companies Act, 2013 § 2(45)',
    isPublic: true,
    category: 'State Government Company',
  },
  'FTC': {
    code: 'FTC',
    name: 'Subsidiary of Foreign Company',
    description: 'A private limited entity incorporated in India as a subsidiary of a foreign corporate body.',
    legalAct: 'Companies Act, 2013 § 2(42)',
    isPublic: false,
    category: 'Subsidiary of Foreign Company',
  },
  'NPL': {
    code: 'NPL',
    name: 'Section 8 / Non-Profit License Company',
    description: 'Company established for charitable, cultural, or educational aims without dividend distribution (formerly Section 25).',
    legalAct: 'Companies Act, 2013 § 8',
    isPublic: false,
    category: 'Section 8 / Non-Profit Company',
  },
  'GAP': {
    code: 'GAP',
    name: 'General Association (Public) / Guarantee Company',
    description: 'Public entity limited by guarantee without share capital or with share capital.',
    legalAct: 'Companies Act, 2013 § 2(21)',
    isPublic: true,
    category: 'Guarantee Company (Public)',
  },
  'GAT': {
    code: 'GAT',
    name: 'General Association (Private) / Guarantee Company',
    description: 'Private entity limited by guarantee where members pledge liability up to a set memorandum amount.',
    legalAct: 'Companies Act, 2013 § 2(21)',
    isPublic: false,
    category: 'Guarantee Company (Private)',
  },
  'ULL': {
    code: 'ULL',
    name: 'Unlimited Liability Company (Public)',
    description: 'Public entity where liability of members is not limited by shares or guarantee.',
    legalAct: 'Companies Act, 2013 § 2(92)',
    isPublic: true,
    category: 'Unlimited Liability (Public)',
  },
  'ULT': {
    code: 'ULT',
    name: 'Unlimited Liability Company (Private)',
    description: 'Private entity where members bear unlimited personal liability for debts.',
    legalAct: 'Companies Act, 2013 § 2(92)',
    isPublic: false,
    category: 'Unlimited Liability (Private)',
  },
  'FLC': {
    code: 'FLC',
    name: 'Financial Lease Company (Public)',
    description: 'Public entity involved in equipment leasing, hire-purchase and asset financing.',
    legalAct: 'Companies Act & RBI NBFC Guidelines',
    isPublic: true,
    category: 'Financial Lease Company (Public)',
  },
};

// NIC 2-Digit Divisions (National Industrial Classification)
export const NIC_2DIGIT_DIVISIONS: Record<string, { sector: string; description: string }> = {
  '01': { sector: 'Agriculture', description: 'Crop and animal production, hunting and related service activities' },
  '02': { sector: 'Forestry', description: 'Forestry and logging' },
  '03': { sector: 'Fishing', description: 'Fishing and aquaculture' },
  '05': { sector: 'Mining', description: 'Mining of coal and lignite' },
  '06': { sector: 'Mining', description: 'Extraction of crude petroleum and natural gas' },
  '07': { sector: 'Mining', description: 'Mining of metal ores' },
  '08': { sector: 'Mining', description: 'Other mining and quarrying' },
  '09': { sector: 'Mining Support', description: 'Mining support service activities' },
  '10': { sector: 'Manufacturing', description: 'Manufacture of food products' },
  '11': { sector: 'Manufacturing', description: 'Manufacture of beverages' },
  '12': { sector: 'Manufacturing', description: 'Manufacture of tobacco products' },
  '13': { sector: 'Manufacturing', description: 'Manufacture of textiles' },
  '14': { sector: 'Manufacturing', description: 'Manufacture of wearing apparel' },
  '15': { sector: 'Manufacturing', description: 'Manufacture of leather and related products' },
  '16': { sector: 'Manufacturing', description: 'Manufacture of wood and products of wood and cork' },
  '17': { sector: 'Manufacturing', description: 'Manufacture of paper and paper products (or Textiles under NIC 2004)' },
  '18': { sector: 'Manufacturing', description: 'Printing and reproduction of recorded media' },
  '19': { sector: 'Manufacturing', description: 'Manufacture of coke and refined petroleum products' },
  '20': { sector: 'Manufacturing', description: 'Manufacture of chemicals and chemical products' },
  '21': { sector: 'Pharmaceuticals', description: 'Manufacture of basic pharmaceutical products and preparations' },
  '22': { sector: 'Manufacturing', description: 'Manufacture of rubber and plastics products' },
  '23': { sector: 'Manufacturing', description: 'Manufacture of other non-metallic mineral products' },
  '24': { sector: 'Manufacturing', description: 'Manufacture of basic metals' },
  '25': { sector: 'Manufacturing', description: 'Manufacture of fabricated metal products' },
  '26': { sector: 'Electronics', description: 'Manufacture of computer, electronic and optical products' },
  '27': { sector: 'Electrical', description: 'Manufacture of electrical equipment' },
  '28': { sector: 'Machinery', description: 'Manufacture of machinery and equipment n.e.c.' },
  '29': { sector: 'Automotive', description: 'Manufacture of motor vehicles, trailers and semi-trailers' },
  '30': { sector: 'Transport Equipment', description: 'Manufacture of other transport equipment' },
  '31': { sector: 'Furniture', description: 'Manufacture of furniture' },
  '32': { sector: 'Manufacturing', description: 'Other manufacturing' },
  '33': { sector: 'Repair & Installation', description: 'Repair and installation of machinery and equipment' },
  '35': { sector: 'Energy & Utilities', description: 'Electricity, gas, steam and air conditioning supply' },
  '36': { sector: 'Water Supply', description: 'Water collection, treatment and supply' },
  '37': { sector: 'Sewerage', description: 'Sewerage services' },
  '38': { sector: 'Waste Management', description: 'Waste collection, treatment and disposal activities' },
  '41': { sector: 'Construction', description: 'Construction of buildings' },
  '42': { sector: 'Civil Engineering', description: 'Civil engineering' },
  '43': { sector: 'Construction', description: 'Specialized construction activities' },
  '45': { sector: 'Automotive Trade', description: 'Wholesale and retail trade and repair of motor vehicles' },
  '46': { sector: 'Wholesale Trade', description: 'Wholesale trade, except of motor vehicles and motorcycles' },
  '47': { sector: 'Retail Trade', description: 'Retail trade, except of motor vehicles and motorcycles' },
  '49': { sector: 'Transportation', description: 'Land transport and transport via pipelines' },
  '50': { sector: 'Transportation', description: 'Water transport' },
  '51': { sector: 'Aviation', description: 'Air transport' },
  '52': { sector: 'Logistics', description: 'Warehousing and support activities for transportation' },
  '53': { sector: 'Postal & Courier', description: 'Postal and courier activities' },
  '55': { sector: 'Hospitality', description: 'Accommodation / Hotels' },
  '56': { sector: 'Food & Beverage', description: 'Food and beverage service activities / Restaurants' },
  '58': { sector: 'Publishing', description: 'Publishing activities' },
  '59': { sector: 'Media', description: 'Motion picture, video and television programme production' },
  '60': { sector: 'Broadcasting', description: 'Broadcasting and programming activities' },
  '61': { sector: 'Telecommunications', description: 'Telecommunications' },
  '62': { sector: 'Information Technology', description: 'Computer programming, consultancy and related activities' },
  '63': { sector: 'Information Services', description: 'Information service activities and data hosting' },
  '64': { sector: 'Financial Services', description: 'Financial service activities, except insurance and pension' },
  '65': { sector: 'Insurance', description: 'Insurance, reinsurance and pension funding' },
  '66': { sector: 'Financial Support', description: 'Activities auxiliary to financial service and insurance' },
  '68': { sector: 'Real Estate', description: 'Real estate activities' },
  '69': { sector: 'Legal & Accounting', description: 'Legal and accounting activities' },
  '70': { sector: 'Management Consulting', description: 'Activities of head offices; management consultancy activities' },
  '71': { sector: 'Architecture & Engineering', description: 'Architectural and engineering activities; technical testing' },
  '72': { sector: 'Scientific R&D / Tech', description: 'Scientific research and development (or IT under NIC 2004 72200)' },
  '73': { sector: 'Advertising', description: 'Advertising and market research' },
  '74': { sector: 'Professional Services', description: 'Other professional, scientific and technical activities' },
  '75': { sector: 'Veterinary', description: 'Veterinary activities' },
  '77': { sector: 'Rental & Leasing', description: 'Rental and leasing activities' },
  '78': { sector: 'Employment', description: 'Employment activities' },
  '79': { sector: 'Travel & Tourism', description: 'Travel agency, tour operator reservation service' },
  '80': { sector: 'Security & Investigation', description: 'Security and investigation activities' },
  '81': { sector: 'Services to Buildings', description: 'Services to buildings and landscape activities' },
  '82': { sector: 'Office Administration', description: 'Office administrative and business support activities' },
  '84': { sector: 'Public Administration', description: 'Public administration and defence' },
  '85': { sector: 'Education', description: 'Education' },
  '86': { sector: 'Healthcare', description: 'Human health activities' },
  '87': { sector: 'Residential Care', description: 'Residential care activities' },
  '88': { sector: 'Social Work', description: 'Social work activities without accommodation' },
  '90': { sector: 'Creative & Arts', description: 'Creative, arts and entertainment activities' },
  '91': { sector: 'Libraries & Museums', description: 'Libraries, archives, museums and other cultural activities' },
  '92': { sector: 'Gambling & Betting', description: 'Gambling and betting activities' },
  '93': { sector: 'Sports & Recreation', description: 'Sports activities and amusement and recreation activities' },
  '94': { sector: 'Membership Organizations', description: 'Activities of membership organizations' },
  '95': { sector: 'Repair of Goods', description: 'Repair of computers and personal and household goods' },
  '96': { sector: 'Personal Services', description: 'Other personal service activities' },
};

// Preset sample inputs for instant evaluation
export const SAMPLE_PRESETS: Record<string, { label: string; description: string; data: string }> = {
  mix: {
    label: 'Blue-Chip & Real Indian Entities',
    description: 'Real CINs & LLPINs from marquee Indian companies and top partnerships',
    data: [
      'L17110MH1973PLC019786', // Reliance Industries Limited
      'L72200MH1995PLC085699', // Tata Consultancy Services Limited
      'L85110KA1981PLC013115', // Infosys Limited
      'L93030DL2010PLC198141', // Zomato Limited
      'L65110MH1994PLC080760', // HDFC Bank Limited
      'AAA-1234',              // Standard Domestic LLP
      'AAB-5678',              // Sequential domestic LLP
      'U72900KA2021PTC145678', // Unlisted Private IT startup
      'U85300DL2018NPL334455', // Section 8 Non-Profit Company
      'U74999HR2015OPC054321', // One Person Company (OPC)
      'U40100DL1975GOI007966', // Central Government Company (NTPC)
      'U40101MH2005SGC153648', // State Government Company (MSEDCL)
      'U72200DL2004FTC123456', // Foreign Subsidiary Company
    ].join('\n')
  },
  edgeCases: {
    label: 'Specialized Legal Entities',
    description: 'Government, Section 8, Foreign Subsidiary, OPC, and Guarantee Companies',
    data: [
      'U85100MH2020NPL123456', // Section 8 Not-For-Profit
      'U74140DL2016OPC298765', // One Person Company
      'U40100DL1975GOI007966', // Central Government Entity
      'U40101MH2005SGC153648', // State Government Entity
      'U72200KA2012FTC065432', // Foreign Subsidiary
      'U91990MH1990GAP055555', // General Association Public (Guarantee)
      'U91990DL1995GAT066666', // General Association Private (Guarantee)
      'U65999MH1985ULL077777', // Unlimited Liability Public
      'U65999DL1990ULT088888', // Unlimited Liability Private
      'L65910MH1980FLC099999', // Financial Lease Company
      'AAA-0001',              // Early registration LLP
      'ABB-9999',              // Rollover LLPIN
    ].join('\n')
  },
  errors: {
    label: 'Malformed & Edge Cases',
    description: 'Exact diagnostic error triggers (invalid length, bad state, impossible year, wrong type)',
    data: [
      'L17110MH1973PLC01978',   // Only 20 characters (too short)
      'L17110MH1973PLC0197867', // 22 characters (too long)
      'M17110MH1973PLC019786',  // Invalid Listing status 'M'
      'U72200ZZ2020PTC123456',  // Invalid State Code 'ZZ'
      'U72200KA2099PTC123456',  // Future Year '2099'
      'U72200KA1810PTC123456',  // Implausible Year '1810'
      'U72200KA2020XYZ123456',  // Unknown Company Type 'XYZ'
      'U7220AKA2020PTC123456',  // Non-digit in NIC code ('A')
      'U72200KA2020PTC12345A',  // Non-digit in serial number ('A')
      'AA-1234',                // LLPIN prefix too short
      'AAAA-1234',              // LLPIN prefix too long
      'AAA1234',                // LLPIN missing hyphen
      'AAA-123',                // LLPIN serial too short
      'AAA-12345',              // LLPIN serial too long
      'INVALID_COMPANY_CODE',   // Random text
      '123456789012345678901',  // All numeric
    ].join('\n')
  }
};
