import { parse } from 'json2csv';

export function jsonToCSV(data: any[], fields?: string[]) {
  return parse(data, { fields });
}
