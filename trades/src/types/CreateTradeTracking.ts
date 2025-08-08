export interface CreateTradeTracking {
  tradeId: string;
  memberId: string;
  type: string;
  orderId: string;
  currencyId: string;
  value: number;
  fee: number;
  cash: string;
}
