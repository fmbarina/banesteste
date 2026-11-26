import type { Agencia } from "../types/AgenciaTypes";
import { type CsvRow, parseNumber } from "../utils/CsvUtils";

export function AgenciaMapper(row: CsvRow): Agencia {
  return {
    id: row.id,
    codigo: parseNumber(row.codigo, "codigo"),
    nome: row.nome,
    endereco: row.endereco,
  };
}
