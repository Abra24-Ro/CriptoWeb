import { useEffect } from "react";
import { CriptoApp } from "./layouts/CriptoApp";
import { useCryptoStore } from "./stores/store.cryto";
import { Toaster } from "sonner";

function App() {
  const fetchCryptos = useCryptoStore((state) => state.fetchCryptos);

  useEffect(() => {
    fetchCryptos();
  }, []);

  return (
    <>
      <CriptoApp />
      <Toaster position="top-center" /> 
    </>
  );
}

export default App;
