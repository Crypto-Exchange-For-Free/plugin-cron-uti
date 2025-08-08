import { Column, Entity } from "typeorm";

@Entity("reward_config", { schema: "referral_production" })
export class RewardConfig {
  @Column("int", { primary: true, name: "id" })
  id: number;

  @Column("float", { name: "reward_amount", precision: 12 })
  rewardAmount: number;

  @Column("varchar", { name: "currency_id", length: 100 })
  currencyId: string;
}
