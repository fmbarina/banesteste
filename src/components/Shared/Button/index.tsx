import type { ComponentProps } from "react";

import styles from "./styles.module.css";

export default function Button({
  type = "button",
  className = "",
  primary = false,
  ...props
}: ComponentProps<"button"> & { primary?: boolean }) {
  return (
    <button
      type={type}
      className={`${styles.button} ${primary ? styles.primary : ""} ${className}`}
      {...props}
    />
  );
}
