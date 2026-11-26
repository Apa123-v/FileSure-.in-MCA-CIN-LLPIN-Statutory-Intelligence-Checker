import { MCA_STATE_CODES } from './mcaConstants';

const SAMPLE_SECTORS = ['17110', '72200', '65110', '85110', '93030', '45200', '55101', '24230', '31909', '64191'];
const SAMPLE_TYPES = ['PTC', 'PLC', 'OPC', 'GOI', 'SGC', 'FTC', 'NPL', 'GAP', 'ULL'];
const STATE_KEYS = Object.keys(MCA_STATE_CODES).filter(k => k.length === 2 && !k.includes('('));

/**
 * Generates an authentic batch of 500 lines of CINs and LLPINs
 * including valid corporate entities, LLPs, and intentional edge/error cases.
 */
export function generate500SampleLines(): string {
  const lines: string[] = [];

  // Real anchor companies first
  lines.push('L17110MH1973PLC019786'); // Reliance
  lines.push('L72200MH1995PLC085699'); // TCS
  lines.push('L85110KA1981PLC013115'); // Infosys
  lines.push('L93030DL2010PLC198141'); // Zomato
  lines.push('L65110MH1994PLC080760'); // HDFC Bank
  lines.push('AAA-1234');              // LLP
  lines.push('AAB-5678');              // LLP

  let serial = 100000;
  let llpNum = 1001;

  while (lines.length < 500) {
    const idx = lines.length;
    // Every 15th item: an intentional error/edge case to test filtering & error detection
    if (idx % 25 === 0) {
      lines.push('U72200ZZ2020PTC123456'); // Bad state code ZZ
    } else if (idx % 25 === 5) {
      lines.push('L17110MH1973PLC01978'); // 20 chars (truncated)
    } else if (idx % 25 === 10) {
      lines.push('U72200KA2099PTC123456'); // Future year 2099
    } else if (idx % 25 === 15) {
      lines.push('AAA-123'); // Truncated LLPIN
    } else if (idx % 25 === 20) {
      lines.push('M72200DL2021PTC123456'); // Bad listing status 'M'
    } else if (idx % 4 === 0) {
      // Generate LLP
      const prefixChar1 = String.fromCharCode(65 + (Math.floor(idx / 50) % 26));
      const prefixChar2 = String.fromCharCode(65 + (Math.floor(idx / 10) % 26));
      const prefixChar3 = String.fromCharCode(65 + (idx % 26));
      lines.push(`${prefixChar1}${prefixChar2}${prefixChar3}-${String(llpNum++).padStart(4, '0')}`);
    } else {
      // Generate CIN
      const isListed = idx % 5 === 0 ? 'L' : 'U';
      const nic = SAMPLE_SECTORS[idx % SAMPLE_SECTORS.length];
      const state = STATE_KEYS[idx % STATE_KEYS.length];
      const year = 1970 + (idx % 56); // 1970 to 2025
      const type = SAMPLE_TYPES[idx % SAMPLE_TYPES.length];
      const reg = String(serial++);
      lines.push(`${isListed}${nic}${state}${year}${type}${reg}`);
    }
  }

  return lines.join('\n');
}
