export class DateUtils {
  // Returns YYYY-MM-DD (local) string
  static toDayString(d: Date): string {
  // Convert to UTC ISO string and extract date part
  console.log(typeof d);
  return d.toISOString().split("T")[0];
}
// export function parseDay(dayString: string) {
//   const [y, m, d] = dayString.split('-').map(Number);
//   return new Date(y, m - 1, d);
// }
static parseDay(dayString: string): Date {
  const [y, m, d] = dayString.split("T")[0].split("-").map(Number);
  
  // Create date directly in local timezone, not UTC
  const date = new Date(Date.UTC(y, m - 1, d, 0, 0, 0, 0));
  
  return date;
}

  // static toDayString(d: Date | string): string {
  //   const date = (typeof d === 'string') ? new Date(d) : new Date(d);
  //   const y = date.getFullYear(), m = date.getMonth(), day = date.getDate();
  //   // local midnight
  //   return new Date(y, m, day).toISOString().split('T')[0];
  // }

  static todayDayString(): string {
    return this.dayToString(new Date());
  }

  // static parseDay(d: string | Date): Date {
  //   const date = (typeof d === 'string') ? new Date(d) : new Date(d);
  //   return new Date(date.getFullYear(), date.getMonth(), date.getDate());
  // }

  // Generate array of days in month for given year/month (0-indexed month)
  static daysInMonth(year: number, month: number): Date[] {
    const arr: Date[] = [];
    const d = new Date(year, month, 1);
    while (d.getMonth() === month) {
      arr.push(new Date(d));
      d.setDate(d.getDate() + 1);
    }
    return arr;
  }

  static dayLabel(d: Date) {
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  }

   static normalizeToLocalDay(date: Date | string): Date {
    const dt = typeof date === "string" ? DateUtils.parseDay(date) : new Date(date);
    return new Date(dt.getFullYear(), dt.getMonth(), dt.getDate(), 0, 0, 0, 0);
  }

  static dayToString(date: Date): string {
        const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return`${y}-${m}-${d}`;
  }
}
