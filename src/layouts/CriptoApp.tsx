import { CardsCrypto } from "../components/CardsCrypto";
import { CryptoPriceDisplay } from "../components/CryptoPriceDisplay";
import { FormCrypto } from "../components/FormCrypto";
import { LoadingCrypto } from "../components/LoadingCrypto";
import { useCryptoStore } from "../stores/store.cryto";
import { Footer } from "./Footer";
import { Header } from "./Header";

export const CriptoApp = () => {
  const { loading } = useCryptoStore();

  return (
    <div className="min-h-screen text-white flex flex-col">
      <Header />

      <main className="flex-1 px-4 py-12 md:px-8 lg:px-12">
        <section className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-yellow-400 drop-shadow-lg">
              Cotizador de Criptomonedas
            </h1>
            <p className="mt-3 text-gray-400 text-sm md:text-base">
              Consulta precios en tiempo real con datos del mercado global
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="bg-black/50 backdrop-blur-lg border border-yellow-500/20 rounded-3xl p-8 md:p-10 shadow-2xl">
              <FormCrypto />
            </div>

            <div className="min-h-[260px]">
              {loading && <LoadingCrypto />}
              {!loading && <CryptoPriceDisplay />}
            </div>
          </div>
        </section>

        <div className="my-20 h-px bg-gradient-to-r from-transparent via-yellow-500/20 to-transparent" />

        <section className="max-w-6xl mx-auto">
          <div className="mb-10 flex flex-col items-center text-center">
            <h2 className="text-2xl md:text-3xl font-semibold text-white">
              Criptomonedas en tendencia
            </h2>
            <p className="mt-2 text-sm text-gray-400 max-w-md">
              Las 10 criptomonedas más activas del mercado en este momento
            </p>
          </div>

          <CardsCrypto />
        </section>
      </main>

      <Footer />
    </div>
  );
};
