import { Column, Entity } from "typeorm";

@Entity("bots_wallet", { schema: "bots_liquid" })
export class BotsWallet {
  @Column("bigint", { primary: true, name: "bots_id" })
  botsId: string;

  @Column("varchar", { primary: true, name: "currency_id", length: 45 })
  currencyId: string;

  @Column("decimal", {
    name: "init_total",
    nullable: true,
    precision: 38,
    scale: 14,
  })
  initTotal: string | null;

  @Column("decimal", { name: "init_balance", precision: 38, scale: 14 })
  initBalance: string;

  @Column("decimal", { name: "init_locked", precision: 38, scale: 14 })
  initLocked: string;

  @Column("datetime", {
    name: "created_at",
    nullable: true,
    default: () => "CURRENT_TIMESTAMP",
  })
  createdAt: Date | null;

  @Column("datetime", {
    name: "updated_at",
    nullable: true,
    default: () => "CURRENT_TIMESTAMP",
  })
  updatedAt: Date | null;

  @Column("tinyint", { name: "active", default: () => "'1'" })
  active: number;
}
