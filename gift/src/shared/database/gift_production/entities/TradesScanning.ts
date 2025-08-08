import { Column, Entity, Index } from "typeorm";

@Index("index_trades_on_created_at", ["scanAt"], {})
@Index("index_trades_on_maker_id", ["makerId"], {})
@Index("index_trades_on_maker_order_id", ["makerOrderId"], {})
@Index("index_trades_on_market_id_and_created_at", ["marketId", "scanAt"], {})
@Index("index_trades_on_taker_id", ["takerId"], {})
@Index("index_trades_on_taker_order_id", ["takerOrderId"], {})
@Index("index_trades_on_taker_type", ["takerType"], {})
@Index("trade_id_UNIQUE", ["tradeId"], { unique: true })
@Entity("trades-scanning", { schema: "gift_production" })
export class TradesScanning {
  @Column("varchar", { primary: true, name: "id", length: 100 })
  id: string;

  @Column("bigint", { name: "trade_id", unique: true })
  tradeId: string;

  @Column("decimal", { name: "price", precision: 32, scale: 16 })
  price: string;

  @Column("decimal", { name: "amount", precision: 32, scale: 16 })
  amount: string;

  @Column("decimal", {
    name: "total",
    precision: 32,
    scale: 16,
    default: () => "'0.0000000000000000'",
  })
  total: string;

  @Column("bigint", { name: "maker_order_id" })
  makerOrderId: string;

  @Column("bigint", { name: "taker_order_id" })
  takerOrderId: string;

  @Column("varchar", { name: "market_id", length: 20 })
  marketId: string;

  @Column("varchar", { name: "market_base_unit", nullable: true, length: 20 })
  marketBaseUnit: string | null;

  @Column("varchar", { name: "market_quote_unit", nullable: true, length: 20 })
  marketQuoteUnit: string | null;

  @Column("bigint", { name: "maker_id" })
  makerId: string;

  @Column("bigint", { name: "taker_id" })
  takerId: string;

  @Column("varchar", { name: "taker_type", length: 20 })
  takerType: string;

  @Column("datetime", { name: "scan_at", default: () => "CURRENT_TIMESTAMP" })
  scanAt: Date;
}
