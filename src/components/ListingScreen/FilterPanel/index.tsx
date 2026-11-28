import { X } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";

import agenciaService from "../../../services/AgenciaService";
import layout from "../../../styles/dialog.module.css";
import type { ClienteSortKey } from "../../../types/ClienteTypes";
import Button from "../../Shared/Button";
import { type Options, sortLabels } from "./options";
import styles from "./styles.module.css";

export default function FilterPanel({
  options,
  onApply,
  onDismiss,
}: {
  options: Options;
  onApply: (options: Options) => void;
  onDismiss: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [key, setKey] = useState<ClienteSortKey | "">(options.sort?.key ?? "");
  const { filter, sort } = options;

  useLayoutEffect(() => {
    const panel = dialogRef.current!;
    const tablet = window.matchMedia("(min-width: 48rem)");
    function present() {
      const focused = panel.contains(document.activeElement)
        ? document.activeElement
        : null;
      panel.close();
      if (tablet.matches) panel.show();
      else panel.showModal();
      if (focused instanceof HTMLElement && focused.getClientRects().length)
        focused.focus();
    }
    present();
    tablet.addEventListener("change", present);
    return () => {
      tablet.removeEventListener("change", present);
      panel.close();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      id="filter-panel"
      aria-labelledby="filter-title"
      className={`${layout.panel} ${styles.panel}`}
      onCancel={(event) => {
        event.preventDefault();
        onDismiss();
      }}
    >
      <header>
        <h2 id="filter-title">Filtrar e Ordernar</h2>
        <button
          className="icon-button"
          type="button"
          aria-label="Fechar"
          onClick={onDismiss}
        >
          <X size={18} aria-hidden="true" />
        </button>
      </header>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          const number = (name: string) =>
            data.get(name) ? Number(data.get(name)) : undefined;
          const kind = data.get("documentKind");
          onApply({
            filter: {
              agencia: number("agencia"),
              documentKind:
                kind === "cpf" || kind === "cnpj" ? kind : undefined,
              minRenda: number("minRenda"),
              minPatrimonio: number("minPatrimonio"),
            },
            sort: key
              ? {
                  key,
                  direction: data.get("direction") === "desc" ? "desc" : "asc",
                }
              : undefined,
          });
        }}
      >
        <div className={`${layout.fields} ${styles.fields}`}>
          <label>
            Agência
            <select name="agencia" defaultValue={filter?.agencia ?? ""}>
              <option value="">Todas</option>
              {agenciaService.list().map(({ codigo, nome }) => (
                <option key={codigo} value={codigo}>
                  {codigo} · {nome}
                </option>
              ))}
            </select>
          </label>
          <label>
            Tipo de documento
            <select
              name="documentKind"
              defaultValue={filter?.documentKind ?? ""}
            >
              <option value="">Todos</option>
              <option value="cpf">CPF</option>
              <option value="cnpj">CNPJ</option>
            </select>
          </label>
          <label>
            Renda anual mínima (R$)
            <input
              type="number"
              name="minRenda"
              min="0"
              step="0.01"
              defaultValue={filter?.minRenda}
            />
          </label>
          <label>
            Patrimônio mínimo (R$)
            <input
              type="number"
              name="minPatrimonio"
              min="0"
              step="0.01"
              defaultValue={filter?.minPatrimonio}
            />
          </label>
          <label>
            Ordenar por
            <select
              value={key}
              onChange={(event) => setKey(event.target.value as typeof key)}
            >
              <option value="">Ordem original</option>
              {Object.entries(sortLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label>
            Direção
            <select
              name="direction"
              defaultValue={sort?.direction ?? "asc"}
              disabled={!key}
            >
              <option value="asc">Crescente</option>
              <option value="desc">Decrescente</option>
            </select>
          </label>
        </div>
        <footer>
          <Button className={styles.clear} onClick={() => onApply({})}>
            Limpar
          </Button>
          <Button onClick={onDismiss}>Cancelar</Button>
          <Button type="submit" primary>
            Aplicar
          </Button>
        </footer>
      </form>
    </dialog>
  );
}
