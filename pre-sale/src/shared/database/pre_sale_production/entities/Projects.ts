import {
  Column,
  Entity,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { BotAutoBuyConfig } from "./BotAutoBuyConfig";
import { CoinBonus } from "./CoinBonus";
import { Transactions } from "./Transactions";
import { UserProjectTotals } from "./UserProjectTotals";
import { PaymentMethods } from "./PaymentMethods";
import { ProjectStatistics } from "./ProjectStatistics";
import { ProjectUpdateHistory } from "./ProjectUpdateHistory";

@Entity("projects", { schema: "pre_sale_production" })
export class Projects {
  @PrimaryGeneratedColumn({ type: "int", name: "project_id" })
  projectId: number;

  @Column("varchar", { name: "project_name", length: 255 })
  projectName: string;

  @Column("varchar", { name: "token_id", length: 50 })
  tokenId: string;

  @Column("text", { name: "token_icon" })
  tokenIcon: string;

  @Column("text", { name: "description" })
  description: string;

  @Column("bigint", { name: "start_time", nullable: true })
  startTime: string | null;

  @Column("bigint", { name: "end_time", nullable: true })
  endTime: string | null;

  @Column("decimal", { name: "total_supply", precision: 34, scale: 18 })
  totalSupply: string;

  @Column("tinyint", {
    name: "is_sold_out",
    nullable: true,
    default: () => "'0'",
  })
  isSoldOut: number | null;

  @Column("decimal", { name: "price_per_token", precision: 34, scale: 18 })
  pricePerToken: string;

  @Column("decimal", {
    name: "min_buy",
    nullable: true,
    precision: 34,
    scale: 18,
  })
  minBuy: string | null;

  @Column("decimal", {
    name: "max_buy",
    nullable: true,
    precision: 34,
    scale: 18,
  })
  maxBuy: string | null;

  @Column("json", { name: "social_meta_json", nullable: true })
  socialMetaJson: object | null;

  @Column("enum", { name: "status", enum: ["upcoming", "active", "completed"] })
  status: "upcoming" | "active" | "completed";

  @Column("timestamp", {
    name: "created_at",
    nullable: true,
    default: () => "CURRENT_TIMESTAMP",
  })
  createdAt: Date | null;

  @Column("timestamp", {
    name: "updated_at",
    nullable: true,
    default: () => "CURRENT_TIMESTAMP",
  })
  updatedAt: Date | null;

  @OneToOne(
    () => BotAutoBuyConfig,
    (botAutoBuyConfig) => botAutoBuyConfig.project
  )
  botAutoBuyConfig: BotAutoBuyConfig;

  @OneToMany(() => CoinBonus, (coinBonus) => coinBonus.project)
  coinBonuses: CoinBonus[];

  @OneToMany(() => Transactions, (transactions) => transactions.project)
  transactions: Transactions[];

  @OneToMany(
    () => UserProjectTotals,
    (userProjectTotals) => userProjectTotals.project
  )
  userProjectTotals: UserProjectTotals[];

  @OneToMany(() => PaymentMethods, (paymentMethods) => paymentMethods.project)
  paymentMethods: PaymentMethods[];

  @OneToOne(
    () => ProjectStatistics,
    (projectStatistics) => projectStatistics.project
  )
  projectStatistics: ProjectStatistics;

  @OneToMany(
    () => ProjectUpdateHistory,
    (projectUpdateHistory) => projectUpdateHistory.project
  )
  projectUpdateHistories: ProjectUpdateHistory[];
}
