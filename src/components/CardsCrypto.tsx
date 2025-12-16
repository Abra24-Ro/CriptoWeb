import { useEffect } from "react";
import { useCryptoStore } from "../stores/store.cryto";
import { LoadingCrypto } from "./LoadingCrypto";
import { currentFormatter } from "../utils/currentFormatter";

export const CardsCrypto = () => {
  const fetchTopCryptos = useCryptoStore((state) => state.fetchTopCryptos);
  const topCryptos = useCryptoStore((state) => state.topCryptos);
  const loading = useCryptoStore((state) => state.loading);

  useEffect(() => {
    fetchTopCryptos();
  }, [fetchTopCryptos]);

  if (loading) {
    return (
      <section className="mt-20 flex justify-center">
        <LoadingCrypto />
      </section>
    );
  }

  if (!topCryptos.length) return null;

  return (
    <section className="mt-24">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-xl font-semibold text-white">Top criptomonedas</h2>
        <span className="text-sm text-gray-400">Últimas 24h</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {topCryptos.map((crypto) => {
          const data = crypto.RAW?.USD;
          const isPositive = data?.CHANGEPCT24HOUR >= 0;

          return (
            <div
              key={crypto.CoinInfo.Name}
              className="rounded-2xl bg-black/50 border border-gray-800 p-5 transition-all hover:-translate-y-1 hover:border-yellow-400/40 hover:shadow-lg"
            >
              <div className="flex items-center gap-3">
                <img
                  src={`https://www.cryptocompare.com${crypto.CoinInfo.ImageUrl}`}
                  alt={crypto.CoinInfo.FullName}
                  className="w-9 h-9"
                />
                <div>
                  <p className="text-sm font-medium leading-tight">
                    {crypto.CoinInfo.FullName}
                  </p>
                  <p className="text-xs text-gray-400">
                    {crypto.CoinInfo.Name}
                  </p>
                </div>
              </div>

              <p className="mt-6 text-2xl font-semibold tracking-tight">
                {currentFormatter(data?.PRICE * 3.4)}
              </p>

              <div className="mt-2 flex items-center justify-between">
                <span
                  className={`text-sm font-medium ${
                    isPositive ? "text-green-400" : "text-red-400"
                  }`}
                >
                  {data?.CHANGEPCT24HOUR.toFixed(2)}%
                </span>

                {data?.MKTCAP && (
                  <span className="text-xs text-gray-400">
                    MCap{" "}
                    {currentFormatter(Math.round((data.MKTCAP / 1e9) * 3.4))}B
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
