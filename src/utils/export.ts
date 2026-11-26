import { ParseResult } from '../types';

/**
 * Formats parse results into standard CSV format with all decomposed fields.
 */
export function exportToCSV(results: ParseResult[]): void {
  const headers = [
    'Line',
    'Identifier',
    'Status',
    'Entity Type',
    'Listing Status',
    'State Code',
    'State / UT Name',
    'Year of Incorporation',
    'Company Type Code',
    'Company Type Name',
    'Category',
    'NIC Code',
    'Industry Description',
    'Registration Serial',
    'Errors / Reasons',
    'Warnings'
  ];

  const rows = results.map(r => [
    r.lineNumber,
    `"${r.cleanedInput.replace(/"/g, '""')}"`,
    r.isValid ? 'Valid' : 'Invalid',
    r.entityType,
    r.listingStatus,
    r.stateCode || 'N/A',
    `"${(r.stateName || '').replace(/"/g, '""')}"`,
    r.yearOfIncorporation ?? 'N/A',
    r.companyTypeCode || 'N/A',
    `"${(r.companyTypeName || '').replace(/"/g, '""')}"`,
    `"${(r.companyCategory || '').replace(/"/g, '""')}"`,
    r.industryNicCode || 'N/A',
    `"${(r.industryDescription || '').replace(/"/g, '""')}"`,
    r.registrationNumber || 'N/A',
    `"${r.errors.join(' | ').replace(/"/g, '""')}"`,
    `"${r.warnings.join(' | ').replace(/"/g, '""')}"`
  ]);

  const csvContent = [headers.join(','), ...rows.map(row => row.join(','))].join('\r\n');
  downloadBlob(csvContent, 'filesure-cin-llpin-analysis.csv', 'text/csv;charset=utf-8;');
}

/**
 * Exports parse results as structured JSON.
 */
export function exportToJSON(results: ParseResult[]): void {
  const jsonContent = JSON.stringify(results, null, 2);
  downloadBlob(jsonContent, 'filesure-cin-llpin-analysis.json', 'application/json');
}

/**
 * Helper to trigger client-side file download.
 */
function downloadBlob(content: string, fileName: string, contentType: string): void {
  const blob = new Blob([content], { type: contentType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
