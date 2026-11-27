import Navbar from "./components/Shared/Navbar";
import ListingScreen from "./pages/ListingScreen";

function App({
  skipped,
  failed = false,
}: {
  skipped?: number;
  failed?: boolean;
}) {
  return (
    <>
      <Navbar />
      <main className="content-width page-content">
        {failed ? (
          <p role="alert">Não foi possível carregar os dados.</p>
        ) : skipped === undefined ? (
          <p role="status">Carregando dados…</p>
        ) : (
          <ListingScreen />
        )}
      </main>
    </>
  );
}

export default App;
