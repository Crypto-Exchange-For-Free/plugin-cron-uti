import { Column, Entity, Index, JoinColumn, OneToOne } from "typeorm";
import { Projects } from "./Projects";

@Index("project_id", ["projectId"], {})
@Index("user_id", ["numberBots"], {})
@Entity("bot_auto_buy_config", { schema: "pre_sale_production" })
export class BotAutoBuyConfig {
  @Column("int", {
    primary: true,
    name: "project_id",
    comment: "ID of the project the bot is configured for",
  })
  projectId: number;

  @Column("int", {
    name: "number_bots",
    comment: "User ID associated with the bot",
  })
  numberBots: number;

  @Column("enum", {
    name: "status",
    comment: "Status of the bot configuration",
    enum: ["active", "paused", "stopped"],
    default: () => "'active'",
  })
  status: "active" | "paused" | "stopped";

  @Column("int", { name: "max_usdt", nullable: true })
  maxUsdt: number | null;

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

  @OneToOne(() => Projects, (projects) => projects.botAutoBuyConfig, {
    onDelete: "CASCADE",
    onUpdate: "NO ACTION",
  })
  @JoinColumn([{ name: "project_id", referencedColumnName: "projectId" }])
  project: Projects;
}
