import { AgenciaMapper } from "../mappers/AgenciaMapper";
import type { Agencia } from "../types/AgenciaTypes";
import { loadSheet } from "../utils/CsvUtils";

class AgenciaService {
  private records: Agencia[] = [];

  async load(): Promise<number> {
    const { records, skipped } = await loadSheet("agencias", AgenciaMapper);
    this.records = records;
    return skipped;
  }

  findByCodigo(codigo: number): Agencia | undefined {
    return this.records.find((agencia) => agencia.codigo === codigo);
  }

  list(): readonly Agencia[] {
    return this.records;
  }
}

export default new AgenciaService();
