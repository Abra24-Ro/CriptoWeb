import axios from "axios";
import {
  CryptoCurrenciesResponseSchema,
  CryptoTopListSchema,
  CrytoPriceSchema,
} from "../schema/cryto-schema";
import type { Pair } from "../types";

export const getCryptos = async () => {
  const url =
    "https://min-api.cryptocompare.com/data/top/mktcapfull?limit=20&tsym=USD";
  const {
    data: { Data },
  } = await axios(url);
  const result = CryptoCurrenciesResponseSchema.safeParse(Data);

  if (result.success) {
    return result.data;
  }
};

export const fetchCurrencyCryptoPrice = async (pair: Pair) => {
  const url = `https://min-api.cryptocompare.com/data/pricemultifull?fsyms=${pair.criptocurrency}&tsyms=${pair.currency}`;
  const {
    data: { DISPLAY },
  } = await axios(url);

  const result = CrytoPriceSchema.safeParse(
    DISPLAY[pair.criptocurrency][pair.currency]
  );

  if (result.success) {
    return result.data;
  }
};

export const getTopCryptos = async () => {
  const url =
    "https://min-api.cryptocompare.com/data/top/mktcapfull?limit=10&tsym=USD";
  const {
    data: { Data },
  } = await axios(url);
  const result = CryptoTopListSchema.safeParse(Data);

  if (result.success) {
    return result.data;
  }
};
