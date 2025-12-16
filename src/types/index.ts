import z from "zod";
import {
  CurrencySchema,
  CryptoCurrencyResponseSchema,
  PairSchema,
  CrytoPriceSchema,
  CryptoInfoSchema,
} from "../schema/cryto-schema";

export type Currency = z.infer<typeof CurrencySchema>;
export type Crytocurrency = z.infer<typeof CryptoCurrencyResponseSchema>;
export type Pair = z.infer<typeof PairSchema>;
export type CrytoPrice = z.infer<typeof CrytoPriceSchema>;
export type CryptoInfo = z.infer<typeof CryptoInfoSchema>;
