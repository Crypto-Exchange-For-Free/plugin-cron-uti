import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { CoinBonus } from "./CoinBonus";
import { PaymentMethods } from "./PaymentMethods";
import { Projects } from "./Projects";

@Index("idx_project_id", ["projectId"], {})
@Index("idx_member_id", ["memberId"], {})
@Index("idx_user_id", ["userId"], {})
@Index("idx_method_id", ["methodId"], {})
@Index("idx_bonus_id", ["bonusId"], {})
@Entity("transactions", { schema: "pre_sale_production" })
export class Transactions {
  @PrimaryGeneratedColumn({
    type: "int",
    name: "transaction_id",
    comment: "Unique ID for each transaction",
  })
  transactionId: number;

  @Column("bigint", {
    name: "member_id",
    comment: "ID of the member making the transaction",
  })
  memberId: string;

  @Column("varchar", {
    name: "user_id",
    comment: "ID of the user making the transaction",
    length: 50,
  })
  userId: string;

  @Column("int", {
    name: "project_id",
    comment: "ID of the project involved in the transaction",
  })
  projectId: number;

  @Column("int", {
    name: "method_id",
    comment: "ID of the payment method used",
  })
  methodId: number;

  @Column("json", { name: "payment_details", nullable: true })
  paymentDetails: object | null;

  @Column("int", {
    name: "bonus_id",
    nullable: true,
    comment: "ID of the applied bonus (NULL if no bonus applied)",
  })
  bonusId: number | null;

  @Column("json", { name: "bonus_details", nullable: true })
  bonusDetails: object | null;

  @Column("decimal", {
    name: "amount",
    comment: "Amount paid in the payment token",
    precision: 34,
    scale: 18,
  })
  amount: string;

  @Column("decimal", {
    name: "bonus_received",
    nullable: true,
    comment: "Bonus tokens received for the transaction",
    precision: 34,
    scale: 18,
  })
  bonusReceived: string | null;

  @Column("decimal", {
    name: "total_tokens_received",
    nullable: true,
    comment: "Total tokens received (purchase + bonus)",
    precision: 34,
    scale: 18,
  })
  totalTokensReceived: string | null;

  @Column("decimal", {
    name: "purchase_amount",
    nullable: true,
    comment: "Purchase amount without bonuses applied",
    precision: 34,
    scale: 18,
  })
  purchaseAmount: string | null;

  @Column("enum", {
    name: "status",
    comment: "Status of the transaction",
    enum: ["pending", "completed", "failed", "cancelled"],
    default: () => "'pending'",
  })
  status: "pending" | "completed" | "failed" | "cancelled";

  @Column("text", { name: "error", nullable: true })
  error: string | null;

  @Column("tinyint", { name: "is_bot", nullable: true, default: () => "'0'" })
  isBot: number | null;

  @Column("datetime", {
    name: "transaction_time",
    nullable: true,
    comment: "Time when the transaction occurred",
    default: () => "CURRENT_TIMESTAMP",
  })
  transactionTime: Date | null;

  @ManyToOne(() => CoinBonus, (coinBonus) => coinBonus.transactions, {
    onDelete: "SET NULL",
    onUpdate: "NO ACTION",
  })
  @JoinColumn([{ name: "bonus_id", referencedColumnName: "bonusId" }])
  bonus: CoinBonus;

  @ManyToOne(
    () => PaymentMethods,
    (paymentMethods) => paymentMethods.transactions,
    { onDelete: "RESTRICT", onUpdate: "NO ACTION" }
  )
  @JoinColumn([{ name: "method_id", referencedColumnName: "methodId" }])
  method: PaymentMethods;

  @ManyToOne(() => Projects, (projects) => projects.transactions, {
    onDelete: "CASCADE",
    onUpdate: "NO ACTION",
  })
  @JoinColumn([{ name: "project_id", referencedColumnName: "projectId" }])
  project: Projects;
}
