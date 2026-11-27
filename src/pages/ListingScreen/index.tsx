import { ArrowDown, ArrowUp, ArrowUpDown, ChevronRight } from "lucide-react";
import { useState } from "react";

import ClienteIdentity from "../../components/ListingScreen/ClienteIdentity";
import PaginationControls from "../../components/Shared/PaginationControls";
import SearchField from "../../components/Shared/SearchField";
import agenciaService from "../../services/AgenciaService";
import clienteService, { pageSize } from "../../services/ClienteService";
import type { ClienteSort, ClienteSortKey } from "../../types/ClienteTypes";
import { formatCurrency, formatDocument } from "../../utils/StringUtils";
import styles from "./styles.module.css";

export default function ListingScreen() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState<ClienteSort>();
  const { items, totalItems, totalPages } = clienteService.list({
    page,
    sort,
    filter: { search },
  });
  const offset = (page - 1) * pageSize;
  const rows = items.map((cliente) => ({
    cliente,
    document: formatDocument(cliente.cpfCnpj),
    agencia: `${cliente.codigoAgencia} · ${agenciaService.findByCodigo(cliente.codigoAgencia)?.nome ?? "Agência não encontrada"}`,
  }));

  function sortHeader(key: ClienteSortKey, label: string, className?: string) {
    const direction = sort?.key === key ? sort.direction : undefined;
    let Icon = ArrowUpDown;
    if (direction) {
      Icon = direction === "asc" ? ArrowUp : ArrowDown;
    }
    return (
      <th
        scope="col"
        className={className}
        aria-sort={
          direction && (direction === "asc" ? "ascending" : "descending")
        }
      >
        <button
          type="button"
          onClick={() => {
            setSort({ key, direction: direction === "asc" ? "desc" : "asc" });
            setPage(1);
          }}
        >
          {label} <Icon size={14} aria-hidden="true" />
        </button>
      </th>
    );
  }

  return (
    <>
      <h1 className={styles.title}>Clientes</h1>
      <div className={styles.toolbar}>
        <SearchField
          label="Buscar por nome ou CPF / CNPJ"
          value={search}
          onChange={(value) => {
            setSearch(value);
            setPage(1);
          }}
        />
      </div>
      <div className={rows.length ? styles.collection : undefined}>
        {rows.length > 0 && (
          <>
            <table className={styles.table} aria-label="Clientes">
              <thead>
                <tr>
                  {sortHeader("nome", "Cliente")}
                  {sortHeader("cpfCnpj", "CPF / CNPJ", styles.document)}
                  {sortHeader("agencia", "Agência")}
                  {sortHeader("rendaAnual", "Renda anual", styles.amount)}
                  {sortHeader("patrimonio", "Patrimônio", styles.amount)}
                  {/* Essa coluna final é só pra seta ter seu espaço reservado  */}
                  <td className={styles.chevron} aria-hidden="true" />
                </tr>
              </thead>
              <tbody>
                {rows.map(({ cliente, document, agencia }) => (
                  <tr key={cliente.id}>
                    <td>
                      <ClienteIdentity cliente={cliente} />
                    </td>
                    <td className="numeric">{document}</td>
                    <td className="truncate">{agencia}</td>
                    <td className={`numeric ${styles.amount}`}>
                      {formatCurrency(cliente.rendaAnual)}
                    </td>
                    <td className={`numeric ${styles.amount}`}>
                      {formatCurrency(cliente.patrimonio)}
                    </td>
                    <td className={styles.chevron} aria-hidden="true">
                      <ChevronRight size={16} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <ul className={styles.cards}>
              {rows.map(({ cliente, document, agencia }) => (
                <li key={cliente.id}>
                  <ClienteIdentity cliente={cliente} />
                  <div className={styles.cardDetails}>
                    <span className="numeric">{document}</span>
                    <span className="truncate">{agencia}</span>
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
        <div className={rows.length ? styles.footer : undefined}>
          <p
            role="status"
            className={rows.length ? `numeric ${styles.range}` : styles.empty}
          >
            {rows.length ? (
              <>
                Exibindo{" "}
                <strong>
                  {offset + 1}–{offset + rows.length}
                </strong>{" "}
                de <strong>{totalItems}</strong>
              </>
            ) : search.trim() ? (
              "Nenhum cliente encontrado."
            ) : (
              "Nenhum cliente cadastrado."
            )}
          </p>
          {totalPages > 0 && (
            <PaginationControls
              page={page}
              totalPages={totalPages}
              onChange={setPage}
            />
          )}
        </div>
      </div>
    </>
  );
}
