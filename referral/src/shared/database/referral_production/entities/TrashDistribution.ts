import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Connections } from "./Connections";

@Index("trash_distribution_connection_id_idx", ["connectionId"], {})
@Entity("trash_distribution", { schema: "referral_production" })
export class TrashDistribution {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id" })
  id: string;

  @Column("varchar", { name: "connection_id", length: 100 })
  connectionId: string;

  @Column("bigint", { name: "referral_id" })
  referralId: string;

  @Column("bigint", { name: "main_id" })
  mainId: string;

  @Column("bigint", { name: "trade_id" })
  tradeId: string;

  @Column("decimal", { name: "trade_value", precision: 34, scale: 18 })
  tradeValue: string;

  @Column("decimal", {
    name: "trade_fee",
    precision: 34,
    scale: 18,
    default: () => "'0.000000000000000000'",
  })
  tradeFee: string;

  @Column("varchar", { name: "trade_currency", length: 45 })
  tradeCurrency: string;

  @Column("decimal", { name: "currency_price", precision: 32, scale: 18 })
  currencyPrice: string;

  @Column("float", { name: "commission_rate", precision: 12 })
  commissionRate: number;

  @Column("enum", {
    name: "status",
    enum: ["waiting", "finished"],
    default: () => "'waiting'",
  })
  status: "waiting" | "finished";

  @Column("datetime", {
    name: "created_at",
    default: () => "CURRENT_TIMESTAMP",
  })
  createdAt: Date;

  @Column("datetime", {
    name: "updated_at",
    default: () => "CURRENT_TIMESTAMP",
  })
  updatedAt: Date;

  @Column("float", {
    name: "referral_rate",
    nullable: true,
    precision: 12,
    default: () => "'0.5'",
  })
  referralRate: number | null;

  @ManyToOne(
    () => Connections,
    (connections) => connections.trashDistributions,
    { onDelete: "NO ACTION", onUpdate: "NO ACTION" }
  )
  @JoinColumn([{ name: "connection_id", referencedColumnName: "connectionId" }])
  connection: Connections;
}
