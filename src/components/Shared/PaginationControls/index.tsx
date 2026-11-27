import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

import styles from "./styles.module.css";

interface PaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

export default function PaginationControls({
  page,
  totalPages,
  onChange,
}: PaginationProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const formId = useId();

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    inputRef.current?.select();

    function dismissOutside(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !rootRef.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") dismiss();
    }

    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  function dismiss() {
    setOpen(false);
    triggerRef.current?.focus();
  }

  function navigate(next: number) {
    setOpen(false);
    onChange(next);
  }

  return (
    <nav
      ref={rootRef}
      aria-label="Paginação"
      className={`numeric ${styles.controls}`}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => navigate(page - 1)}
      >
        <ChevronLeft aria-hidden="true" /> Anterior
      </button>
      <button
        type="button"
        ref={triggerRef}
        aria-expanded={open}
        aria-controls={open ? formId : undefined}
        aria-label={`Página ${page} de ${totalPages}. Ir para página`}
        disabled={totalPages <= 1}
        onClick={() => setOpen(!open)}
      >
        {page} / {totalPages} <ChevronDown aria-hidden="true" />
      </button>
      <button
        type="button"
        disabled={page >= totalPages}
        onClick={() => navigate(page + 1)}
      >
        Próxima <ChevronRight aria-hidden="true" />
      </button>
      {open && (
        <form
          id={formId}
          className={styles.jump}
          onSubmit={(event) => {
            event.preventDefault();
            if (inputRef.current) onChange(inputRef.current.valueAsNumber);
            dismiss();
          }}
        >
          <input
            ref={inputRef}
            aria-label={`Ir para página, de 1 a ${totalPages}`}
            type="number"
            inputMode="numeric"
            min={1}
            max={totalPages}
            step={1}
            required
            defaultValue={page}
          />
          <button type="submit">Ir</button>
        </form>
      )}
    </nav>
  );
}
