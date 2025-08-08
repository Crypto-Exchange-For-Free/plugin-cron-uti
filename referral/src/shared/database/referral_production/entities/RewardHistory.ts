import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("reward_history", { schema: "referral_production" })
export class RewardHistory {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id" })
  id: string;

  @Column("varchar", { name: "season", length: 45 })
  season: string;

  @Column("int", { name: "top" })
  top: number;

  @Column("varchar", { name: "uid", length: 45 })
  uid: string;

  @Column("bigint", { name: "member_id" })
  memberId: string;

  @Column("decimal", { name: "reward_amount", precision: 38, scale: 14 })
  rewardAmount: string;

  @Column("varchar", { name: "reward_currency_id", length: 20 })
  rewardCurrencyId: string;

  @Column("decimal", { name: "total_earning", precision: 38, scale: 14 })
  totalEarning: string;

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
}
