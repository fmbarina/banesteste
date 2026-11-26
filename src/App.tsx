import clienteService from "./services/ClienteService";

function App({ skipped }: { skipped: number }) {
  const { totalItems } = clienteService.list({ page: 1 });
  return (
    <main>
      <h1>Clientes</h1>
      <p>Total de clientes: {totalItems}</p>
      {skipped > 0 && <p role="status">Registros não carregados: {skipped}</p>}
    </main>
  );
}

export default App;
