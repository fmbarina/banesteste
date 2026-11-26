import { parse } from "csv-parse/browser/esm/sync";

import { sheetBaseUrl } from "../Config";
import httpService from "../services/HttpService";

export type CsvRow = Record<string, string>;

export async function loadSheet<T>(sheet: string, mapRow: (row: CsvRow) => T) {
  const text = await httpService.fetchText(sheetBaseUrl + sheet);
  return mapCsv(sheet, text, mapRow);
}

export function parseNumber(value: string, field: string): number {
  const number = Number(value);

  if (value === "" || !Number.isFinite(number)) {
    throw new Error(`${field}: expected a finite number`);
  }

  return number;
}

export function mapCsv<T>(
  sheet: string,
  text: string,
  mapRow: (row: CsvRow) => T,
) {
  // csv-parse facilita a filtragem e transformação de diversos valores
  // indesejáveis, como linhas/colunas vazias e strings "  com muitos espaços "
  const rows: CsvRow[] = parse(text, {
    skip_empty_lines: true,
    cast: (value: string) => value.trim(),
    columns: (headers: string[]) => headers.map((header) => header || false),
  });

  const records: T[] = [];
  let skipped = 0;
  for (const [index, row] of rows.entries()) {
    try {
      records.push(mapRow(row));
    } catch (error) {
      skipped++;
      console.warn(`${sheet}: could not map data row ${index + 1}`, error);
    }
  }

  return { records, skipped };
}
