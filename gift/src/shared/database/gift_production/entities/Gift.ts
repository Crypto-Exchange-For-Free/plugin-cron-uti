import { Column, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { Airdrop } from "./Airdrop";
import { Task } from "./Task";

@Index("airdrop_id", ["airdropId"], {})
@Index("task_id", ["taskId"], {})
@Entity("gift", { schema: "gift_production" })
export class Gift {
  @Column("varchar", { primary: true, name: "id", length: 100 })
  id: string;

  @Column("varchar", { name: "airdrop_id", length: 100 })
  airdropId: string;

  @Column("varchar", { name: "task_id", length: 100 })
  taskId: string;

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

  @ManyToOne(() => Airdrop, (airdrop) => airdrop.gifts, {
    onDelete: "NO ACTION",
    onUpdate: "NO ACTION",
  })
  @JoinColumn([{ name: "airdrop_id", referencedColumnName: "airdropId" }])
  airdrop: Airdrop;

  @ManyToOne(() => Task, (task) => task.gifts, {
    onDelete: "NO ACTION",
    onUpdate: "NO ACTION",
  })
  @JoinColumn([{ name: "task_id", referencedColumnName: "taskId" }])
  task: Task;
}
