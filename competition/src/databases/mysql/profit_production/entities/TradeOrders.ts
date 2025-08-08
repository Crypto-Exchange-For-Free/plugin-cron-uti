import { BaseEntity, Column, Entity, Index } from "typeorm";

@Index("idx_trade_created_at", ["tradeCreatedAt"], {})
@Index("idx_trade_maker_id", ["makerId"], {})
@Index("idx_trade_maker_order_id", ["makerOrderId"], {})
@Index("idx_trade_maker_uid", ["makerUid"], {})
@Index("idx_trade_maker_uid_created", ["makerUid", "tradeCreatedAt"], {})
@Index("idx_trade_market_created", ["tradeMarketId", "tradeCreatedAt"], {})
@Index("idx_trade_taker_id", ["takerId"], {})
@Index("idx_trade_taker_order_id", ["takerOrderId"], {})
@Index("idx_trade_taker_type", ["takerType"], {})
@Index("idx_trade_taker_uid", ["takerUid"], {})
@Index("idx_trade_taker_uid_created", ["takerUid", "tradeCreatedAt"], {})
@Index("idx_trade_updated_at", ["tradeUpdatedAt"], {})
@Entity("trade_orders", { schema: "profit_production" })
export class TradeOrders extends BaseEntity {
  @Column("bigint", { primary: true, name: "trade_id" })
  tradeId: string;

  @Column("decimal", { name: "trade_price", precision: 32, scale: 16 })
  tradePrice: string;

  @Column("decimal", { name: "trade_amount", precision: 32, scale: 16 })
  tradeAmount: string;

  @Column("decimal", {
    name: "trade_total",
    precision: 32,
    scale: 16,
    default: () => "'0.0000000000000000'",
  })
  tradeTotal: string;

  @Column("bigint", { name: "maker_order_id" })
  makerOrderId: string;

  @Column("bigint", { name: "taker_order_id" })
  takerOrderId: string;

  @Column("varchar", { name: "trade_market_id", length: 20 })
  tradeMarketId: string;

  @Column("bigint", { name: "maker_id" })
  makerId: string;

  @Column("bigint", { name: "taker_id" })
  takerId: string;

  @Column("varchar", { name: "maker_uid", nullable: true, length: 32 })
  makerUid: string | null;

  @Column("varchar", { name: "taker_uid", nullable: true, length: 32 })
  takerUid: string | null;

  @Column("varchar", { name: "taker_type", length: 20 })
  takerType: string;

  @Column("datetime", { name: "trade_created_at" })
  tradeCreatedAt: Date;

  @Column("datetime", { name: "trade_updated_at" })
  tradeUpdatedAt: Date;

  @Column("json", { name: "maker_order_snapshot" })
  makerOrderSnapshot: object;

  @Column("json", { name: "taker_order_snapshot" })
  takerOrderSnapshot: object;

  @Column("datetime", {
    name: "created_at",
    nullable: true,
    default: () => "CURRENT_TIMESTAMP",
  })
  createdAt: Date | null;
}
