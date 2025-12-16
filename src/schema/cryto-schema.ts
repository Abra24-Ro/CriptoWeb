import { z } from "zod";

export const CurrencySchema = z.object({
  code: z.string(),
  name: z.string(),
});

export const CryptoCurrencyResponseSchema = z.object({
  CoinInfo: z.object({
    FullName: z.string(),
    Name: z.string(),
  }),
});

export const CryptoCurrenciesResponseSchema = z.array(
  CryptoCurrencyResponseSchema
);

export const PairSchema = z.object({
  currency: z.string(),
  criptocurrency: z.string(),
});

export const CrytoPriceSchema = z.object({
  IMAGEURL: z.string(),
  PRICE: z.string(),
  HIGHDAY: z.string(),
  LOWDAY: z.string(),
  CHANGEPCT24HOUR: z.string(),
  VOLUME24HOURTO: z.string(),
  MKTCAP: z.string(),
  LASTUPDATE: z.string(),
});

export const CryptoInfoSchema = z.object({
  CoinInfo: z.object({
    Name: z.string(),
    FullName: z.string(),
    ImageUrl: z.string(),
  }),
  RAW: z.object({
    USD: z.object({
      PRICE: z.number(),
      CHANGEPCT24HOUR: z.number(),
      MKTCAP: z.number().optional(),
    }),
  }),
});
export const CryptoTopListSchema = z.array(CryptoInfoSchema);

// CoinInfo
// : 
// Algorithm
// : 
// "SHA-256"
// AssetLaunchDate
// : 
// "2009-01-03"
// BlockNumber
// : 
// 928072
// BlockReward
// : 
// 3.125
// BlockTime
// : 
// 438
// DocumentType
// : 
// "Webpagecoinp"
// FullName
// : 
// "Bitcoin"
// Id
// : 
// "1182"
// ImageUrl
// : 
// "/media/37746251/btc.png"
// Internal
// : 
// "BTC"
// MaxSupply
// : 
// 20999999.9769
// Name
// : 
// "BTC"
// NetHashesPerSecond
// : 
// 1.0608233257339177e+21
// ProofType
// : 
// "PoW"
// Rating
// : 
// {Weiss: {…}}
// Type
// : 
// 1
// Url
// : 
// "/coins/btc/overview"
