import { create } from "zustand";

import type { CryptoInfo, Crytocurrency, CrytoPrice, Pair } from "../types";
import { devtools } from "zustand/middleware";
import {
  getCryptos,
  fetchCurrencyCryptoPrice,
  getTopCryptos,
} from "../services/CryptoService";

type CryptoStore = {
  cryptoCurrencies: Crytocurrency[];
  result: CrytoPrice;
  topCryptos: CryptoInfo[];
  loading: boolean;

  fetchCryptos: () => Promise<void>;
  fetchData: (pair: Pair) => Promise<void>;
  fetchTopCryptos: () => Promise<void>;
};

export const useCryptoStore = create<CryptoStore>()(
  devtools((set) => ({
    cryptoCurrencies: [],
    result: {} as CrytoPrice,
    topCryptos: [],
    loading: false,

    fetchCryptos: async () => {
      set({ loading: true });
      const cryptocurrencies = await getCryptos();
      set({
        cryptoCurrencies: cryptocurrencies,
        loading: false,
      });
    },

    fetchData: async (pair) => {
      set({ loading: true });
      const result = await fetchCurrencyCryptoPrice(pair);
      set({
        result,
        loading: false,
      });
    },

    fetchTopCryptos: async () => {
      try {
        set({ loading: true });

        const topCryptos = await getTopCryptos();

        set({
          topCryptos: topCryptos ?? [],
          loading: false,
        });
      } catch (error) {
        console.error("Error fetching top cryptos", error);

        set({
          topCryptos: [],
          loading: false,
        });
      }
    },
  }))
);
