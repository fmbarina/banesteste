import type { Cliente } from "../types/ClienteTypes";
import { type CsvRow, parseNumber } from "../utils/CsvUtils";
import { normalizeDocument, normalizeEmail } from "../utils/StringUtils";

export function ClienteMapper(row: CsvRow): Cliente {
  const rg = normalizeDocument(row.rg ?? "");
  return {
    id: row.id,
    cpfCnpj: normalizeDocument(row.cpfCnpj),
    ...(rg && { rg }),
    dataNascimento: new Date(`${row.dataNascimento}T00:00:00Z`),
    nome: row.nome,
    ...(row.nomeSocial && { nomeSocial: row.nomeSocial }),
    email: normalizeEmail(row.email),
    endereco: row.endereco,
    rendaAnual: parseNumber(row.rendaAnual, "rendaAnual"),
    patrimonio: parseNumber(row.patrimonio, "patrimonio"),
    estadoCivil: row.estadoCivil as Cliente["estadoCivil"],
    codigoAgencia: parseNumber(row.codigoAgencia, "codigoAgencia"),
  };
}
