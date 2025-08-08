import { Column, Entity, Index } from "typeorm";

@Index("deposit_id_UNIQUE", ["depositId"], { unique: true })
@Index(
  "index_deposits_on_aasm_state_and_member_id_and_currency_id",
  ["aasmState", "memberId", "currencyId"],
  {}
)
@Index("index_deposits_on_currency_id", ["currencyId"], {})
@Entity("deposits-scanning", { schema: "gift_production" })
export class DepositsScanning {
  @Column("varchar", { primary: true, name: "id", length: 100 })
  id: string;

  @Column("bigint", { name: "deposit_id", unique: true })
  depositId: string;

  @Column("bigint", { name: "member_id" })
  memberId: string;

  @Column("varchar", { name: "currency_id", length: 10 })
  currencyId: string;

  @Column("decimal", { name: "amount", precision: 34, scale: 18 })
  amount: string;

  @Column("decimal", { name: "fee", precision: 34, scale: 18 })
  fee: string;

  @Column("varchar", { name: "aasm_state", length: 30 })
  aasmState: string;

  @Column("datetime", { name: "scan_at", default: () => "CURRENT_TIMESTAMP" })
  scanAt: Date;
}
