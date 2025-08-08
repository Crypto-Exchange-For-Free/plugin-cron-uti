import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Transactions } from "./Transactions";
import { Projects } from "./Projects";

@Index("project_id", ["projectId"], {})
@Entity("payment_methods", { schema: "pre_sale_production" })
export class PaymentMethods {
  @PrimaryGeneratedColumn({ type: "int", name: "method_id" })
  methodId: number;

  @Column("int", { name: "project_id" })
  projectId: number;

  @Column("varchar", { name: "payment_token", length: 50 })
  paymentToken: string;

  @Column("text", { name: "payment_icon", nullable: true })
  paymentIcon: string | null;

  @Column("tinyint", { name: "disabled", nullable: true, default: () => "'0'" })
  disabled: number | null;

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

  @OneToMany(() => Transactions, (transactions) => transactions.method)
  transactions: Transactions[];

  @ManyToOne(() => Projects, (projects) => projects.paymentMethods, {
    onDelete: "CASCADE",
    onUpdate: "NO ACTION",
  })
  @JoinColumn([{ name: "project_id", referencedColumnName: "projectId" }])
  project: Projects;
}
