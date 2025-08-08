import { Column, Entity, OneToMany } from "typeorm";
import { Gift } from "./Gift";

@Entity("airdrop", { schema: "gift_production" })
export class Airdrop {
  @Column("varchar", { primary: true, name: "airdrop_id", length: 100 })
  airdropId: string;

  @Column("varchar", { name: "airdrop_title", length: 500 })
  airdropTitle: string;

  @Column("int", { name: "amount", nullable: true, default: () => "'0'" })
  amount: number | null;

  @Column("varchar", { name: "currency_id", nullable: true, length: 100 })
  currencyId: string | null;

  @Column("int", { name: "max_claim", default: () => "'0'" })
  maxClaim: number;

  @Column("tinyint", { name: "active", nullable: true, width: 1 })
  active: boolean | null;

  @Column("datetime", { name: "started_at" })
  startedAt: Date;

  @Column("datetime", { name: "ended_at" })
  endedAt: Date;

  @Column("datetime", { name: "distribution_at" })
  distributionAt: Date;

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

  @OneToMany(() => Gift, (gift) => gift.airdrop)
  gifts: Gift[];
}
