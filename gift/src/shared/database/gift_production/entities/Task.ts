import { Column, Entity, OneToMany } from "typeorm";
import { Gift } from "./Gift";

@Entity("task", { schema: "gift_production" })
export class Task {
  @Column("varchar", { primary: true, name: "task_id", length: 100 })
  taskId: string;

  @Column("varchar", { name: "task_name", length: 100 })
  taskName: string;

  @Column("varchar", { name: "task_type", length: 100 })
  taskType: string;

  @Column("varchar", { name: "currency_id", length: 255 })
  currencyId: string;

  @Column("varchar", { name: "market_ids", nullable: true, length: 500 })
  marketIds: string | null;

  @Column("int", { name: "amount" })
  amount: number;

  @Column("datetime", {
    name: "created_at",
    nullable: true,
    default: () => "CURRENT_TIMESTAMP",
  })
  createdAt: Date | null;

  @Column("datetime", {
    name: "started_at",
    nullable: true,
    default: () => "CURRENT_TIMESTAMP",
  })
  startedAt: Date | null;

  @OneToMany(() => Gift, (gift) => gift.task)
  gifts: Gift[];
}
