import { ChevronDown, Loader2 } from "lucide-react";
import { currencies } from "../data";
import { useCryptoStore } from "../stores/store.cryto";
import { useState, type ChangeEvent } from "react";
import type { Pair } from "../types";
import { toast } from "sonner";

export const FormCrypto = () => {
  const cryptoCurrencies = useCryptoStore((state) => state.cryptoCurrencies);
  const fetchData = useCryptoStore((state) => state.fetchData);
  const { loading } = useCryptoStore();
  const [pair, setPair] = useState<Pair>({
    currency: "",
    criptocurrency: "",
  });

  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setPair({
      ...pair,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (Object.values(pair).includes("")) {
      toast.error("Por favor, completa todos los campos.");
      return;
    }

    fetchData(pair);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-7">
      {/* Title */}
      <div>
        <h2 className="text-lg font-semibold text-yellow-400">
          Conversor de mercado
        </h2>
        <p className="text-sm text-gray-400 mt-1">
          Selecciona una moneda y una criptomoneda
        </p>
      </div>

      {/* Currency */}
      <div className="space-y-2">
        <label htmlFor="currency" className="block text-sm text-gray-300">
          Moneda
        </label>

        <div className="relative">
          <select
            name="currency"
            id="currency"
            value={pair.currency}
            onChange={handleChange}
            className="
              w-full appearance-none
              bg-[#0B0F1A]
              border border-yellow-500/20
              rounded-xl
              px-4 py-3 pr-10
              text-white
              focus:outline-none
              focus:ring-2 focus:ring-yellow-500/40
              transition
              hover:border-yellow-500/40
              cursor-pointer
            "
          >
            <option value="">Selecciona una moneda</option>
            {currencies.map((currency) => (
              <option key={currency.code} value={currency.code}>
                {currency.name}
              </option>
            ))}
          </select>

          <ChevronDown
            className="absolute right-4 top-1/2 -translate-y-1/2 text-yellow-400 pointer-events-none"
            size={18}
          />
        </div>
      </div>

      {/* Crypto */}
      <div className="space-y-2">
        <label htmlFor="criptocurrency" className="block text-sm text-gray-300">
          Criptomoneda
        </label>

        <div className="relative">
          <select
            name="criptocurrency"
            id="criptocurrency"
            value={pair.criptocurrency}
            onChange={handleChange}
            className="
              w-full appearance-none
              bg-[#0B0F1A]
              border border-yellow-500/20
              rounded-xl
              px-4 py-3 pr-10
              text-white
              focus:outline-none
              focus:ring-2 focus:ring-yellow-500/40
              transition
              hover:border-yellow-500/40
              cursor-pointer
            "
          >
            <option value="">Selecciona una criptomoneda</option>

            {cryptoCurrencies.length === 0 && (
              <option value="" className="text-gray-400">
                Cargando criptomonedas…
              </option>
            )}

            {cryptoCurrencies.map((crytoInfo) => (
              <option
                key={crytoInfo.CoinInfo.FullName}
                value={crytoInfo.CoinInfo.Name}
              >
                {crytoInfo.CoinInfo.FullName}
              </option>
            ))}
          </select>

          <ChevronDown
            className="absolute right-4 top-1/2 -translate-y-1/2 text-yellow-400 pointer-events-none"
            size={18}
          />
        </div>
      </div>

      {/* Button */}
      <button
        type="submit"
        className="
        cursor-pointer
          w-full
          mt-4
          bg-yellow-400
          text-black
          font-semibold
          py-3
          rounded-xl
          hover:bg-yellow-300
          transition
          flex items-center justify-center
          gap-2
          active:scale-[0.98]
        "
      >
        {loading && <Loader2 className="animate-spin" size={18} />}
        {loading ? "Calculando…" : "Calcular"}
      </button>
    </form>
  );
};
