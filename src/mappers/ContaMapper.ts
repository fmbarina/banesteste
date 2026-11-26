import type { Conta } from "../types/ContaTypes";
import { type CsvRow, parseNumber } from "../utils/CsvUtils";
import { normalizeDocument } from "../utils/StringUtils";

export function ContaMapper(row: CsvRow): Conta {
  return {
    id: row.id,
    cpfCnpjCliente: normalizeDocument(row.cpfCnpjCliente),
    tipo: row.tipo as Conta["tipo"],
    saldo: parseNumber(row.saldo, "saldo"),
    limiteCredito: parseNumber(row.limiteCredito, "limiteCredito"),
    creditoDisponivel: parseNumber(row.creditoDisponivel, "creditoDisponivel"),
  };
}
