import { Currency, Market, MarketTicker } from '@/common/types/gainer';

export const DEFAULT_MARKET = {
  id: '',
  marketID: '',
  last_price: '',
  price_change_percent: '',
  volume: 0,
  baseCurrency: '',
  quoteCurrency: '',
  high: '+0.00',
  low: '+00.00%',
  isDecreasing: false,
  amount_precision: 0,
};
export const DEFAULT_TICKER = {
  amount: '0.0',
  last: '0.0',
  high: '0.0',
  open: '0.0',
  low: '0.0',
  price_change_percent: '+0.00%',
  volume: '0.0',
  avg_price: '0',
};
export const QUOTE_CURRENCIES = ['usdt', 'tusd', 'usdc', 'busd'];

/**
 * Retrieves all markets for a given base currency and processes them with market ticker data.
 *
 * @param {string} currency - The base currency to filter markets by.
 * @param {Market[]} markets - An array of market data objects.
 * @param {MarketTicker[]} marketTickers - An array of market ticker data to enrich the markets.
 *
 * @returns An array of processed market information for the specified base currency.
 */
const getAllMarketByBaseCurrency = (
  currency = '',
  markets: Market[],
  marketTickers: MarketTicker[],
) => {
  return markets
    .filter(
      (market) =>
        market.base_unit.toLowerCase().includes(currency.toLowerCase()) &&
        !QUOTE_CURRENCIES.includes(currency.toLowerCase()),
    )
    .map((market) => {
      const market_id = market ? (market.name + '').toUpperCase() : '';
      const id = market.id;
      const { last, open, high, low, volume } = (marketTickers[market.id] || DEFAULT_TICKER).ticker;
      const change = +last - +open;
      const baseCurrency = market_id.split('/')[0];
      const quoteCurrency = market_id.split('/')[1];
      const baseVolume = Number(volume) / Number(marketTickers[market.id]?.last) || 0;
      const price_change_percent = market
        ? (marketTickers[market.id] || DEFAULT_TICKER).ticker.price_change_percent
        : '0.00%';
      return {
        id,
        marketID: market_id,
        last_price: last,
        price_change_percent,
        baseVolume: baseVolume,
        baseCurrency,
        quoteCurrency,
        high,
        low,
        isDecreasing: +(change || 0) < 0,
        amount_precision: market.amount_precision,
      };
    });
};
/**
 *
 *
 * @param {string} currency_id - The ID of the currency for which the data is being retrieved.
 * @param {Currency[]} currenciesRender - An array of currency data used to fetch detailed info.
 * @param {Market[]} markets - An array of market data to filter by base currency.
 * @param {MarketTicker[]} marketTickers - An array of market ticker data to enrich the markets.
 *
 * @returns an object Currency Info
 */
export const getInfoCurrency = (
  currency_id: string,
  currenciesRender: Currency[],
  markets: Market[],
  marketTickers: MarketTicker[],
) => {
  const allBaseMarket = getAllMarketByBaseCurrency(currency_id, markets, marketTickers);

  if (allBaseMarket.length === 0) {
    return {
      ...DEFAULT_MARKET,
      priceUSD: 0,
      totalVolume: 0,
      position: 0,
    };
  }
  const info = currenciesRender.find(
    (currency) => currency.id === (currency_id + '').toLowerCase(),
  );
  const { price_change_percent, isDecreasing } =
    allBaseMarket.find((market) => market.id.includes('usdt')) || DEFAULT_MARKET;

  const totalVolume = allBaseMarket.reduce((volume, curr) => {
    return +volume + curr.baseVolume;
  }, 0);

  return {
    ...allBaseMarket[0],
    priceUSD: info?.price || 0,
    position: Number(info?.position),
    totalVolume,
    price_change_percent,
    isDecreasing,
    currencyName: info?.name || 'name',
  };
};
