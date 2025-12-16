import { useMemo } from "react";
import { useCryptoStore } from "../stores/store.cryto";
import { DollarSignIcon } from "lucide-react";

export const CryptoPriceDisplay = () => {
  const { result } = useCryptoStore();

  const hasResult = useMemo(
    () => !Object.values(result).includes(""),
    [result]
  );

  const isPositive = !result.CHANGEPCT24HOUR;

  return (
    <>
      {hasResult && (
        <section className="mt-8 w-full max-w-4xl mx-auto px-4">
          <div className="border border-gray-800 rounded-xl px-6 py-5 bg-black/40 backdrop-blur-sm">
            {/* HEADER */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                {result.IMAGEURL ? (
                  <img
                    src={`https://www.cryptocompare.com${result.IMAGEURL}`}
                    alt="Crypto"
                    className="w-8 h-8"
                  />
                ) : (
                  <DollarSignIcon className="w-8 h-8 text-yellow-400" />
                )}
                <div>
                  <h2 className="text-sm font-medium text-gray-300">
                    Cotización actual
                  </h2>
                  <p className="text-xs text-gray-500">{result.LASTUPDATE}</p>
                </div>
              </div>

              <span
                className={`text-xs font-medium px-3 py-1 rounded-full ${
                  isPositive
                    ? "text-green-400 bg-green-400/10"
                    : "text-red-400 bg-red-400/10"
                }`}
              >
                {result.CHANGEPCT24HOUR}% 24h
              </span>
            </div>

            {/* PRECIO */}
            <div className="mt-6">
              <p className="text-4xl sm:text-5xl font-semibold text-white tracking-tight">
                {result.PRICE}
              </p>
            </div>

            {/* STATS – responsive real */}
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-y-4 gap-x-6 text-sm">
              <div>
                <p className="text-gray-500">Máx. día</p>
                <p className="text-white font-medium">{result.HIGHDAY}</p>
              </div>

              <div>
                <p className="text-gray-500">Mín. día</p>
                <p className="text-white font-medium">{result.LOWDAY}</p>
              </div>

              <div>
                <p className="text-gray-500">Market Cap</p>
                <p className="text-white font-medium">{result.MKTCAP}</p>
              </div>

              <div>
                <p className="text-gray-500">Volumen 24h</p>
                <p className="text-white font-medium">
                  {result.VOLUME24HOURTO}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
};
