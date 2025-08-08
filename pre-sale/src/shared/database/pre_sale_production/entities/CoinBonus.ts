import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Projects } from "./Projects";
import { Transactions } from "./Transactions";

@Index("project_id", ["projectId"], {})
@Entity("coin_bonus", { schema: "pre_sale_production" })
export class CoinBonus {
  @PrimaryGeneratedColumn({ type: "int", name: "bonus_id" })
  bonusId: number;

  @Column("int", { name: "project_id" })
  projectId: number;

  @Column("decimal", {
    name: "min_amount",
    comment: "Minimum purchase amount for the bonus to apply",
    precision: 34,
    scale: 18,
  })
  minAmount: string;

  @Column("decimal", {
    name: "max_amount",
    nullable: true,
    comment:
      "Maximum purchase amount for the bonus to apply, NULL means no upper limit",
    precision: 34,
    scale: 18,
  })
  maxAmount: string | null;

  @Column("decimal", {
    name: "bonus_percentage",
    nullable: true,
    comment: "Bonus percentage for the purchase amount",
    precision: 5,
    scale: 2,
  })
  bonusPercentage: string | null;

  @Column("decimal", {
    name: "fixed_bonus",
    nullable: true,
    comment: "Fixed bonus amount, overrides percentage if set",
    precision: 34,
    scale: 18,
  })
  fixedBonus: string | null;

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

  @ManyToOne(() => Projects, (projects) => projects.coinBonuses, {
    onDelete: "CASCADE",
    onUpdate: "NO ACTION",
  })
  @JoinColumn([{ name: "project_id", referencedColumnName: "projectId" }])
  project: Projects;

  @OneToMany(() => Transactions, (transactions) => transactions.bonus)
  transactions: Transactions[];
}
