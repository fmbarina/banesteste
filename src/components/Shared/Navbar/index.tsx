import { Landmark, Moon, Sun } from "lucide-react";

import styles from "./styles.module.css";

function toggleTheme() {
  const root = document.documentElement;
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const current = root.dataset.theme ?? (prefersDark ? "dark" : "light");
  root.dataset.theme = current === "dark" ? "light" : "dark";
}

export default function Navbar() {
  return (
    <header className={styles.bar}>
      <div className={`content-width ${styles.row}`}>
        <a href="#/">
          <Landmark size={20} aria-hidden="true" />
          Banesteste
        </a>
        <button
          type="button"
          className={`icon-button ${styles.toggle}`}
          onClick={toggleTheme}
          aria-label="Alternar tema"
          title="Alternar tema"
        >
          <Sun className={styles.sun} size={20} aria-hidden="true" />
          <Moon className={styles.moon} size={20} aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
