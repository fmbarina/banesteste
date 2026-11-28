import { Activity, useEffect, useRef, useState } from "react";

import Navbar from "./components/Shared/Navbar";
import ClienteDetails from "./pages/ClienteDetails";
import ListingScreen from "./pages/ListingScreen";

function App({
  skipped,
  failed = false,
}: {
  skipped?: number;
  failed?: boolean;
}) {
  const [hash, setHash] = useState(() => location.hash);
  const mainRef = useRef<HTMLElement>(null);
  const details = hash.startsWith("#/clientes/");
  useEffect(() => {
    function navigate() {
      setHash(location.hash);
      mainRef.current?.focus();
      window.scrollTo(0, 0);
    }
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);
  return (
    <>
      <Navbar />
      <main ref={mainRef} tabIndex={-1} className="content-width page-content">
        {failed ? (
          <p role="alert">Não foi possível carregar os dados.</p>
        ) : skipped === undefined ? (
          <p role="status">Carregando dados…</p>
        ) : (
          <>
            <Activity mode={details ? "hidden" : "visible"}>
              <ListingScreen />
            </Activity>
            {details && (
              <ClienteDetails encodedId={hash.slice("#/clientes/".length)} />
            )}
          </>
        )}
      </main>
    </>
  );
}

export default App;
