import "./index.css";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App.tsx";
import agenciaService from "./services/AgenciaService";
import clienteService from "./services/ClienteService";
import contaService from "./services/ContaService";

const root = createRoot(document.getElementById("root")!);

async function start() {
  root.render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
  try {
    const skipped = await Promise.all([
      clienteService.load(),
      contaService.load(),
      agenciaService.load(),
    ]);
    root.render(
      <StrictMode>
        <App skipped={skipped.reduce((sum, count) => sum + count, 0)} />
      </StrictMode>,
    );
  } catch (error) {
    console.error("Could not load spreadsheet data", error);
    root.render(
      <StrictMode>
        <App failed />
      </StrictMode>,
    );
  }
}

void start();
