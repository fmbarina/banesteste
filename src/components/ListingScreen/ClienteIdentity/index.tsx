import type { Cliente } from "../../../types/ClienteTypes";
import styles from "./styles.module.css";

export default function ClienteIdentity({ cliente }: { cliente: Cliente }) {
  const name = cliente.nomeSocial ?? cliente.nome;
  const words = name.trim().split(/\s+/);

  // Montamos um pseudo-avatar usando as iniciais do primeiro e último nome,
  // maiúsculas. Em um sistema real, isso poderia ser substituído por
  // thumbnails de fotos de perfil.
  let initials = words[0].charAt(0);
  if (words.length > 1) initials += words[words.length - 1].charAt(0);
  initials = initials.toLocaleUpperCase("pt-BR");

  return (
    <div className={styles.identity}>
      <span className={styles.tile} aria-hidden="true">
        {initials}
      </span>
      <div>
        <strong className="truncate">
          <a href={`#/clientes/${encodeURIComponent(cliente.id)}`}>{name}</a>
        </strong>
        <span className={`truncate ${styles.email}`}>{cliente.email}</span>
      </div>
    </div>
  );
}
