export function validateRequiredFields(obj: Record<string, any>, fields: string[]): string | null {
  for (const field of fields) {
    if (obj[field] === undefined || obj[field] === null || obj[field] === '') {
      return `Missing required field: '${field}'`;
    }
  }
  return null;
}

export function isValidAttendanceStatus(status: string): boolean {
  return ['PRESENT', 'ABSENT', 'LEAVE'].includes(status);
}

export function isValidYearLevel(yearLevel: string): boolean {
  return ['1st Year', '2nd Year', '3rd Year', 'Alumni'].includes(yearLevel);
}

export function sanitizeInput(str: string): string {
  if (typeof str !== 'string') return '';
  return str.trim().replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
