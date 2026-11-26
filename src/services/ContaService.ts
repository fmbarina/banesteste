import { ContaMapper } from "../mappers/ContaMapper";
import type { Conta } from "../types/ContaTypes";
import { loadSheet } from "../utils/CsvUtils";

class ContaService {
  private records: Conta[] = [];

  async load(): Promise<number> {
    const { records, skipped } = await loadSheet("contas", ContaMapper);
    this.records = records;
    return skipped;
  }

  listByCpfCnpj(cpfCnpj: string): Conta[] {
    return this.records.filter((conta) => conta.cpfCnpjCliente === cpfCnpj);
  }
}

export default new ContaService();
