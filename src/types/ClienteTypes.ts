import { ServiceError } from "./ServiceError";

export const estadosCivis = [
  "Solteiro",
  "Casado",
  "Viúvo",
  "Divorciado",
] as const;

type EstadoCivil = (typeof estadosCivis)[number];

export interface Cliente {
  id: string;
  cpfCnpj: string;
  rg?: string;
  dataNascimento: Date;
  nome: string;
  nomeSocial?: string;
  email: string;
  endereco: string;
  rendaAnual: number;
  patrimonio: number;
  estadoCivil: EstadoCivil;
  codigoAgencia: number;
}

export type ClienteSortKey =
  "nome" | "rendaAnual" | "patrimonio" | "agencia" | "cpfCnpj";

export interface ClienteSort {
  key: ClienteSortKey;
  direction: "asc" | "desc";
}

export interface ClienteFilter {
  search?: string;
  agencia?: number[];
  documentKind?: "cpf" | "cnpj";
  minRenda?: number;
  minPatrimonio?: number;
}

// Consideremos que números de página começam em 1 para evitar confusão
export interface ClienteListOptions {
  page: number;
  filter?: ClienteFilter;
  sort?: ClienteSort;
}

export interface ClientePagination {
  items: Cliente[];
  totalItems: number;
  totalPages: number;
}

export type CreateClienteErrorCode =
  | "invalid_agencia"
  | "invalid_renda_anual"
  | "invalid_patrimonio"
  | "invalid_data_nascimento"
  | "invalid_email"
  | "invalid_cpf_cnpj"
  | "invalid_rg"
  | "duplicate_cpf_cnpj"
  | "duplicate_rg"
  | "duplicate_email";

export class CreateClienteError extends ServiceError<CreateClienteErrorCode> {
  override name = "CreateClienteError";
}
