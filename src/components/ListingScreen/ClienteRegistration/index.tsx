import { zodResolver } from "@hookform/resolvers/zod";
import { X } from "lucide-react";
import {
  type ComponentPropsWithoutRef,
  type ReactNode,
  useId,
  useLayoutEffect,
  useRef,
} from "react";
import { useForm } from "react-hook-form";

import agenciaService from "../../../services/AgenciaService";
import clienteService from "../../../services/ClienteService";
import layout from "../../../styles/dialog.module.css";
import {
  CreateClienteError,
  type CreateClienteErrorCode,
  estadosCivis,
} from "../../../types/ClienteTypes";
import { todayUTC } from "../../../utils/DateUtils";
import Button from "../../Shared/Button";
import { clienteRegistrationSchema, type RegistrationField } from "./schema";
import styles from "./styles.module.css";

const errorFields = {
  invalid_cpf_cnpj: "cpfCnpj",
  duplicate_cpf_cnpj: "cpfCnpj",
  invalid_rg: "rg",
  duplicate_rg: "rg",
  invalid_email: "email",
  duplicate_email: "email",
  invalid_agencia: "codigoAgencia",
  invalid_renda_anual: "rendaAnual",
  invalid_patrimonio: "patrimonio",
  invalid_data_nascimento: "dataNascimento",
} satisfies Record<CreateClienteErrorCode, RegistrationField>;

export default function ClienteRegistration({
  onClose,
}: {
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(clienteRegistrationSchema),
  });
  const formId = useId();

  function field(
    name: RegistrationField,
    label: string,
    {
      options,
      required = true,
      ...input
    }: ComponentPropsWithoutRef<"input"> & {
      options?: ReactNode;
    } = {},
  ) {
    const message = errors[name]?.message;
    const errorId = `${formId}-${name}-error`;
    const control = {
      ...register(name),
      required,
      "aria-invalid": message ? (true as const) : undefined,
      "aria-describedby": message ? errorId : undefined,
    };

    return (
      <label>
        <span>
          {label}{" "}
          {!required && <small className={styles.optional}>Opcional</small>}
        </span>
        {options ? (
          <select {...control} defaultValue="">
            <option value="" disabled>
              Selecione
            </option>
            {options}
          </select>
        ) : (
          <input {...input} {...control} />
        )}
        {message && (
          <small id={errorId} className={styles.error}>
            {message}
          </small>
        )}
      </label>
    );
  }

  useLayoutEffect(() => {
    const dialog = dialogRef.current!;
    dialog.setAttribute("closedby", "any");
    dialog.showModal();
    return () => dialog.close();
  }, []);

  function dismiss() {
    const form = dialogRef.current!.querySelector("form")!;
    const dirty = Array.from(new FormData(form).values()).some(Boolean);
    if (!dirty || window.confirm("Descartar as alterações?")) onClose();
  }

  const submit = handleSubmit((cliente) => {
    try {
      clienteService.create(cliente);
    } catch (cause) {
      if (cause instanceof CreateClienteError) {
        setError(
          errorFields[cause.code],
          { message: cause.message },
          { shouldFocus: true },
        );
      } else {
        setError("root.server", {
          message: "Não foi possível cadastrar o usuário.",
        });
      }
      return;
    }
    onClose();
  });
  return (
    <dialog
      ref={dialogRef}
      className={`${layout.panel} ${styles.modal}`}
      aria-labelledby="registration-title"
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
    >
      <header>
        <h2 id="registration-title">Novo Cliente</h2>
        <button
          type="button"
          className="icon-button"
          aria-label="Fechar"
          onClick={dismiss}
        >
          <X size={18} aria-hidden="true" />
        </button>
      </header>
      <form noValidate onSubmit={(event) => void submit(event)}>
        <div className={`${layout.fields} ${styles.fields}`}>
          {field("nome", "Nome completo", { autoComplete: "name" })}
          {field("nomeSocial", "Nome social", { required: false })}
          {field("cpfCnpj", "CPF / CNPJ")}
          {field("rg", "RG", { required: false })}
          {field("dataNascimento", "Data de nascimento", {
            type: "date",
            max: todayUTC().toISOString().slice(0, 10),
          })}
          {field("estadoCivil", "Estado civil", {
            options: estadosCivis.map((value) => (
              <option key={value}>{value}</option>
            )),
          })}
          {field("email", "E-mail", { type: "email", autoComplete: "email" })}
          {field("codigoAgencia", "Agência", {
            options: agenciaService.list().map(({ codigo, nome }) => (
              <option key={codigo} value={codigo}>
                {codigo} · {nome}
              </option>
            )),
          })}
          {field("endereco", "Endereço", { autoComplete: "street-address" })}
          {field("rendaAnual", "Renda anual (R$)", {
            type: "number",
            min: 0,
            step: "0.01",
          })}
          {field("patrimonio", "Patrimônio (R$)", {
            type: "number",
            min: 0,
            step: "0.01",
          })}
        </div>
        {errors.root?.server && (
          <p role="alert">{errors.root.server.message}</p>
        )}
        <footer>
          <Button onClick={onClose}>Cancelar</Button>
          <Button type="submit" primary>
            Cadastrar
          </Button>
        </footer>
      </form>
    </dialog>
  );
}
