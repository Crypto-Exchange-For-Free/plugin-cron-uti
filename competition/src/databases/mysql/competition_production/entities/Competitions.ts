import {
  BaseEntity,
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Awards } from "./Awards";
import { History } from "./History";
import { Ranks } from "./Ranks";

@Entity("competitions", { schema: "competition_production" })
export class Competitions extends BaseEntity {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("varchar", { name: "currency_id", length: 10 })
  currencyId: string;

  @Column("enum", { name: "type", enum: ["stake", "deposit", "trade"] })
  type: "stake" | "deposit" | "trade";

  @Column("varchar", { name: "banner_url", nullable: true, length: 255 })
  bannerUrl: string | null;

  @Column("varchar", { name: "market_ids", nullable: true, length: 255 })
  marketIds: string | null;

  @Column("datetime", { name: "start_date" })
  startDate: Date;

  @Column("datetime", { name: "end_date" })
  endDate: Date;

  @Column("int", {
    name: "limit_display",
    nullable: true,
    unsigned: true,
    default: () => "'10'",
  })
  limitDisplay: number | null;

  @Column("decimal", { name: "min_value", precision: 32, scale: 16 })
  minValue: string;

  @Column("varchar", { name: "title", length: 255 })
  title: string;

  @Column("text", { name: "description", nullable: true })
  description: string | null;

  @Column("varchar", { name: "reward_currency_id", length: 10 })
  rewardCurrencyId: string;

  @Column("datetime", { name: "created_at" })
  createdAt: Date;

  @Column("datetime", { name: "updated_at" })
  updatedAt: Date;

  @Column("datetime", { name: "start_updated_at", nullable: true })
  startUpdatedAt: Date | null;

  @Column("datetime", { name: "end_updated_at", nullable: true })
  endUpdatedAt: Date | null;

  @Column("tinyint", {
    name: "is_updating",
    nullable: true,
    default: () => "'0'",
  })
  isUpdating: number | null;

  @Column("tinyint", {
    name: "is_finished",
    nullable: true,
    default: () => "'0'",
  })
  isFinished: number | null;

  @OneToMany(() => Awards, (awards) => awards.competition)
  awards: Awards[];

  @OneToMany(() => History, (history) => history.competition)
  histories: History[];

  @OneToMany(() => Ranks, (ranks) => ranks.competition)
  ranks: Ranks[];
}
