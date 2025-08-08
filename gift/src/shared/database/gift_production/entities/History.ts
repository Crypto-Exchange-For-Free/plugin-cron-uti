import { Column, Entity } from "typeorm";

@Entity("history", { schema: "gift_production" })
export class History {
  @Column("varchar", { primary: true, name: "id", length: 100 })
  id: string;

  @Column("bigint", { name: "member_id", unsigned: true })
  memberId: string;

  @Column("varchar", { name: "uid", nullable: true, length: 20 })
  uid: string | null;

  @Column("int", { name: "airdrop_id", unsigned: true })
  airdropId: number;

  @Column("decimal", { name: "amount", precision: 34, scale: 18 })
  amount: string;

  @Column("varchar", { name: "currency_id", length: 100 })
  currencyId: string;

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
}
