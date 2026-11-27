import type {
  ClienteFilter,
  ClienteSort,
  ClienteSortKey,
} from "../../../types/ClienteTypes";

export interface Options {
  filter?: Omit<ClienteFilter, "search">;
  sort?: ClienteSort;
}

export const sortLabels = {
  nome: "Cliente",
  cpfCnpj: "CPF / CNPJ",
  agencia: "Agência",
  rendaAnual: "Renda anual",
  patrimonio: "Patrimônio",
} satisfies Record<ClienteSortKey, string>;

export function equalOptions(a: Options, b: Options) {
  return (
    a.sort?.key === b.sort?.key &&
    a.sort?.direction === b.sort?.direction &&
    a.filter?.agencia === b.filter?.agencia &&
    a.filter?.documentKind === b.filter?.documentKind &&
    a.filter?.minRenda === b.filter?.minRenda &&
    a.filter?.minPatrimonio === b.filter?.minPatrimonio
  );
}
