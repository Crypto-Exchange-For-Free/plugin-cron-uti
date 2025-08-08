import axios from 'axios';

import api from '@/axios/api';
import { ChildCurrency, Currency, Market, MarketTicker } from '@/common/types/gainer';

export class BaseService {
  private api = api;

  public async getChildCurrencies() {
    return await api.get<ChildCurrency[]>(
      'wallet/public/wallet/relation-currency/fetch-all-child-currencies',
    );
  }

  public async getCurrencies() {
    return await api.get<Currency[]>('trade/public/currencies');
  }

  public async getTickers() {
    return await api.get<MarketTicker[]>('trade/public/markets/tickers');
  }

  public async getMarket() {
    return await api.get<Market[]>('trade/public/markets');
  }

  public async getImageFromUrl(imageUrl: string) {
    return await axios.get(imageUrl, {
      responseType: 'arraybuffer',
    });
  }
}
