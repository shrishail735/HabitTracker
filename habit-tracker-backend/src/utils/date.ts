import { startOfDay } from 'date-fns';

export function toUTCDateMidnight(localDate: string | Date): Date {
  const d = typeof localDate === 'string' ? new Date(localDate) : localDate;
  const s = startOfDay(d);
  const utc = new Date(Date.UTC(s.getFullYear(), s.getMonth(), s.getDate()));
  return utc;
}
export function toDayString(d: Date): string {
  // Convert to UTC ISO string and extract date part
  return d.toISOString().split("T")[0];
}
// export function parseDay(dayString: string) {
//   const [y, m, d] = dayString.split('-').map(Number);
//   return new Date(y, m - 1, d);
// }
export function parseDay(dayString: string): Date {
  const [y, m, d] = dayString.split("-").map(Number);
  
  // Create date directly in local timezone, not UTC
  const date = new Date(Date.UTC(y, m - 1, d, 0, 0, 0, 0));
  
  return date;
}

// export function toUTCDateMidnight(localDate: string | Date): Date {
//   const d = typeof localDate === 'string' ? new Date(localDate) : localDate;
//   const s = startOfDay(d);
//   const utc = new Date(Date.UTC(s.getFullYear(), s.getMonth(), s.getDate()));
//   return utc;
// }

// /**
//  * Convert a Date -> "YYYY-MM-DD" using local date components (no UTC conversion).
//  */
// export function toDayString(d: Date): string {
//   const dt = new Date(d);
//   const y = dt.getFullYear();
//   const m = String(dt.getMonth() + 1).padStart(2, '0');
//   const day = String(dt.getDate()).padStart(2, '0');
//   return `${y}-${m}-${day}`;
// }

// /**
//  * Parse a "YYYY-MM-DD" string into a Date set to local midnight.
//  * This avoids timezone shifts caused by Date.parse/ISO interpretation.
//  */
// export function parseDay(dayString: string): Date {
//   const [y, m, d] = dayString.split("-").map(Number);
//   return new Date(y, m - 1, d, 0, 0, 0, 0); // local midnight
// }

// /**
//  * Normalize any Date to local midnight (use before saving/comparing).
//  */
// export function normalizeToLocalDay(date: Date | string): Date {
//   const dt = typeof date === "string" ? parseDay(date) : new Date(date);
//   return new Date(dt.getFullYear(), dt.getMonth(), dt.getDate(), 0, 0, 0, 0);
// }