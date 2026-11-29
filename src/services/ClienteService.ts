import { ClienteMapper } from "../mappers/ClienteMapper";
import type {
  Cliente,
  ClienteListOptions,
  ClientePagination,
  ClienteSort,
} from "../types/ClienteTypes";
import { CreateClienteError } from "../types/ClienteTypes";
import { loadSheet } from "../utils/CsvUtils";
import { todayUTC } from "../utils/DateUtils";
import {
  isBlank,
  normalizeDocument,
  normalizeEmail,
} from "../utils/StringUtils";
import agenciaService from "./AgenciaService";

export const pageSize = 10;
const collator = new Intl.Collator("pt-BR");

function isValidAmount(value: number): boolean {
  return (
    Number.isFinite(value) && value >= 0 && Number(value.toFixed(2)) === value
  );
}

function isValidBirthDate(value: Date): boolean {
  const tomorrow = todayUTC();
  tomorrow.setUTCDate(tomorrow.getUTCDate() + 1);
  return value < tomorrow;
}

class ClienteService {
  private records: Cliente[] = [];
  private highestId: number | null = null;

  async load(): Promise<number> {
    const { records, skipped } = await loadSheet("clientes", ClienteMapper);
    this.records = records;
    this.highestId = null;
    return skipped;
  }

  findById(id: string): Cliente | undefined {
    return this.records.find((cliente) => cliente.id === id);
  }

  list({ page, filter, sort }: ClienteListOptions): ClientePagination {
    let matches = this.records;

    if (filter) {
      const {
        search = "",
        agencia,
        documentKind,
        minRenda,
        minPatrimonio,
      } = filter;
      const key = search.trim().toLowerCase();
      const docKey = normalizeDocument(key);

      matches = this.records.filter(
        ({
          nome,
          nomeSocial,
          cpfCnpj,
          rendaAnual,
          patrimonio,
          codigoAgencia,
        }) => {
          if (documentKind === "cpf" && cpfCnpj.length !== 11) return false;
          if (documentKind === "cnpj" && cpfCnpj.length !== 14) return false;
          if (minRenda !== undefined && rendaAnual < minRenda) return false;
          if (minPatrimonio !== undefined && patrimonio < minPatrimonio)
            return false;
          if (agencia !== undefined && agencia !== codigoAgencia) return false;
          return (
            !key ||
            nome.toLowerCase().includes(key) ||
            (nomeSocial?.toLowerCase().includes(key) ?? false) ||
            (docKey !== "" && cpfCnpj.includes(docKey))
          );
        },
      );
    }

    if (sort) matches = this.sortClientes(matches, sort);

    const start = (page - 1) * pageSize;
    return {
      items: matches.slice(start, start + pageSize),
      totalItems: matches.length,
      totalPages: Math.ceil(matches.length / pageSize),
    };
  }

  create(cliente: Omit<Cliente, "id">): void {
    const cpfCnpj = normalizeDocument(cliente.cpfCnpj);
    const email = normalizeEmail(cliente.email);
    const rg = isBlank(cliente.rg) ? undefined : normalizeDocument(cliente.rg!);
    const nomeSocial = isBlank(cliente.nomeSocial)
      ? undefined
      : cliente.nomeSocial!.trim();

    if (!/^(?:\d{11}|[A-Z0-9]{12}\d{2})$/.test(cpfCnpj))
      throw new CreateClienteError("invalid_cpf_cnpj", "CPF/CNPJ inválido.");
    if (this.records.some((other) => other.cpfCnpj === cpfCnpj))
      throw new CreateClienteError(
        "duplicate_cpf_cnpj",
        "CPF/CNPJ já cadastrado.",
      );

    if (rg && rg !== "ISENTO") {
      if (!/^[A-Z]{2}\d{7}$/.test(rg))
        throw new CreateClienteError("invalid_rg", "RG inválido.");
      if (this.records.some((other) => other.rg === rg))
        throw new CreateClienteError("duplicate_rg", "RG já cadastrado.");
    }

    if (isBlank(email))
      throw new CreateClienteError("invalid_email", "E-mail inválido.");
    if (this.records.some((other) => other.email === email))
      throw new CreateClienteError("duplicate_email", "E-mail já cadastrado.");

    if (!agenciaService.findByCodigo(cliente.codigoAgencia))
      throw new CreateClienteError("invalid_agencia", "Agência inválida.");

    if (!isValidAmount(cliente.rendaAnual))
      throw new CreateClienteError("invalid_renda_anual", "Renda inválida.");
    if (!isValidAmount(cliente.patrimonio))
      throw new CreateClienteError(
        "invalid_patrimonio",
        "Patrimônio inválido.",
      );
    if (!isValidBirthDate(cliente.dataNascimento))
      throw new CreateClienteError(
        "invalid_data_nascimento",
        "Data de nascimento inválida.",
      );

    // Unshift para que clientes recém adicionados apareçam no topo
    this.records.unshift({
      ...cliente,
      id: this.nextId(),
      nomeSocial,
      email,
      cpfCnpj,
      rg,
    });
  }

  private sortClientes(
    records: readonly Cliente[],
    { key, direction }: ClienteSort,
  ): Cliente[] {
    // Todos os comparadores (ou opções de ordenação) são funções pré-definidas,
    // escolhemos uma usando a chave de ordenação (key). Essa estratégia foi
    // emprestada de um código em Python, mas é bem simples de modificar.
    const compare = {
      nome: (a: Cliente, b: Cliente) =>
        collator.compare(a.nomeSocial ?? a.nome, b.nomeSocial ?? b.nome),
      rendaAnual: (a: Cliente, b: Cliente) => a.rendaAnual - b.rendaAnual,
      patrimonio: (a: Cliente, b: Cliente) => a.patrimonio - b.patrimonio,
      agencia: (a: Cliente, b: Cliente) => a.codigoAgencia - b.codigoAgencia,
      cpfCnpj: (a: Cliente, b: Cliente) =>
        collator.compare(a.cpfCnpj, b.cpfCnpj),
    }[key];
    return records.toSorted(
      direction === "asc" ? compare : (a, b) => compare(b, a),
    );
  }

  private nextId(): string {
    if (this.highestId === null) {
      this.highestId = 0;
      for (const { id } of this.records) {
        const sequence = Number(id.slice(4));
        if (sequence > this.highestId) this.highestId = sequence;
      }
    }

    const num = `${++this.highestId}`.padStart(3, "0");
    return `CLI-${num}`;
  }
}

export default new ClienteService();
