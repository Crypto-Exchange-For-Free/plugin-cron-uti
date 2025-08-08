import { BaseEntity, Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("withdraw_history", { schema: "profit_production" })
export class WithdrawHistory extends BaseEntity {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id" })
  id: string;

  @Column("varchar", { name: "type", nullable: true, length: 100 })
  type: string | null;

  @Column("bigint", { name: "member_id" })
  memberId: string;

  @Column("varchar", { name: "currency_id", length: 50 })
  currencyId: string;

  @Column("decimal", { name: "amount", precision: 38, scale: 14 })
  amount: string;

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
