export interface ChildCurrency {
  id: string;
  parent_id: string;
  name: string;
  description: any;
  homepage: any;
  price: string;
  blockchain_key: string;
  explorer_transaction: string;
  explorer_address: string;
  type: string;
  deposit_enabled: boolean;
  withdrawal_enabled: boolean;
  deposit_fee: string;
  min_deposit_amount: string;
  withdraw_fee: string;
  min_withdraw_amount: string;
  withdraw_limit_24h: string;
  withdraw_limit_72h: string;
  base_factor: number;
  precision: number;
  position: number;
  icon_url: string;
  min_confirmations: number;
  blockchain_name: string;
}
export interface Currency {
  price: number;
  id: string;
  name: string;
  symbol: string;
  explorer_transaction: string;
  explorer_address: string;
  type: string;
  deposit_fee: string;
  min_confirmations: number;
  min_deposit_amount: string;
  withdraw_fee: string;
  min_withdraw_amount: string;
  withdraw_limit_24h: string;
  withdraw_limit_72h: string;
  deposit_enabled: boolean;
  position: number;
  withdrawal_enabled: boolean;
  base_factor: number;
  precision: number;
  icon_url: string;
  blockchain_key?: string;
}

export interface Market {
  id: string;
  name: string;
  base_unit: string;
  quote_unit: string;
  min_price: string;
  max_price: string;
  min_amount: string;
  amount_precision: number;
  price_precision: number;
  state?: string;
}
export interface Ticker {
  amount: string;
  avg_price: string;
  high: string;
  last: string;
  low: string;
  open: number | string;
  price_change_percent: string;
  volume: string;
}

export interface MarketTicker {
  ticket: Ticker;
}

export interface ChildCurrencyResponse {
  data: ChildCurrency[];
}

export interface Gainer {
  id: string;
  marketID: string;
  last_price: string;
  price_change_percent: string;
  volume: number;
  baseCurrency: string;
  quoteCurrency: string;
  high: string;
  low: string;
  isDecreasing: boolean;
  amount_precision: number;
  priceUSD: number;
  totalVolume: number;
  position: number;

  currencyName: string;
}
