import agenciaService from "../../services/AgenciaService";
import clienteService from "../../services/ClienteService";
import contaService from "../../services/ContaService";
import { formatCurrency, formatDocument } from "../../utils/StringUtils";
import styles from "./styles.module.css";

function Fields({
  values,
}: {
  values: Record<string, string | number | undefined>;
}) {
  return (
    <dl>
      {Object.entries(values).map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value ?? "Não informado"}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function ClienteDetails({ encodedId }: { encodedId: string }) {
  let id: string;
  try {
    id = decodeURIComponent(encodedId);
  } catch {
    id = "";
  }
  const cliente = clienteService.findById(id);
  const title = (
    <h1 className={styles.title}>
      <a href="#/">Clientes</a> /{" "}
      {cliente?.nomeSocial ?? cliente?.nome ?? "Cliente não encontrado"}
    </h1>
  );
  if (!cliente)
    return (
      <>
        {title}
        <p>Este cadastro não está disponível.</p>
      </>
    );

  const agencia = agenciaService.findByCodigo(cliente.codigoAgencia);
  const contas = contaService.listByCpfCnpj(cliente.cpfCnpj);
  return (
    <>
      {title}
      <article className={styles.details}>
        <section>
          <h2>Perfil</h2>
          <Fields
            values={{
              "Nome completo": cliente.nome,
              ...(cliente.nomeSocial && { "Nome social": cliente.nomeSocial }),
              "CPF / CNPJ": formatDocument(cliente.cpfCnpj),
              RG: cliente.rg,
              "Data de nascimento": cliente.dataNascimento.toLocaleDateString(
                "pt-BR",
                {
                  day: "2-digit",
                  month: "2-digit",
                  year: "numeric",
                  timeZone: "UTC",
                },
              ),
              "Estado civil": cliente.estadoCivil,
              "E-mail": cliente.email,
              Endereço: cliente.endereco,
            }}
          />
        </section>
        <section>
          <h2>Finanças</h2>
          <Fields
            values={{
              "Renda anual": formatCurrency(cliente.rendaAnual),
              Patrimônio: formatCurrency(cliente.patrimonio),
            }}
          />
        </section>
        <section>
          <h2>Agência</h2>
          {agencia ? (
            <Fields
              values={{
                Código: agencia.codigo,
                Nome: agencia.nome,
                Identificador: agencia.id,
                Endereço: agencia.endereco,
              }}
            />
          ) : (
            <p>Agência não encontrada (código {cliente.codigoAgencia}).</p>
          )}
        </section>
        <section>
          <h2>Contas</h2>
          {contas.length ? (
            contas.map((conta) => (
              <div key={conta.id} className={styles.conta}>
                <h3>Conta {conta.id}</h3>
                <Fields
                  values={{
                    Tipo: conta.tipo === "corrente" ? "Corrente" : "Poupança",
                    "CPF / CNPJ do titular": formatDocument(
                      conta.cpfCnpjCliente,
                    ),
                    Saldo: formatCurrency(conta.saldo),
                    "Limite de crédito": formatCurrency(conta.limiteCredito),
                    "Crédito disponível": formatCurrency(
                      conta.creditoDisponivel,
                    ),
                  }}
                />
              </div>
            ))
          ) : (
            <p>Nenhuma conta encontrada.</p>
          )}
        </section>
      </article>
    </>
  );
}
