import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Projects } from "./Projects";

@Index("uniq_user_project", ["memberId", "userId", "projectId"], {
  unique: true,
})
@Index("idx_project_id", ["projectId"], {})
@Index("idx_member_id", ["memberId"], {})
@Index("idx_user_id", ["userId"], {})
@Entity("user_project_totals", { schema: "pre_sale_production" })
export class UserProjectTotals {
  @PrimaryGeneratedColumn({
    type: "int",
    name: "id",
    comment: "Unique ID for each record",
  })
  id: number;

  @Column("bigint", { name: "member_id", comment: "ID of the member" })
  memberId: string;

  @Column("varchar", { name: "user_id", comment: "ID of the user", length: 50 })
  userId: string;

  @Column("int", { name: "project_id", comment: "ID of the project" })
  projectId: number;

  @Column("decimal", {
    name: "total_tokens_received",
    comment: "Total tokens received across all transactions for this project",
    precision: 34,
    scale: 18,
    default: () => "'0.000000000000000000'",
  })
  totalTokensReceived: string;

  @Column("datetime", {
    name: "last_updated",
    nullable: true,
    comment: "Timestamp of the last update",
    default: () => "CURRENT_TIMESTAMP",
  })
  lastUpdated: Date | null;

  @ManyToOne(() => Projects, (projects) => projects.userProjectTotals, {
    onDelete: "CASCADE",
    onUpdate: "NO ACTION",
  })
  @JoinColumn([{ name: "project_id", referencedColumnName: "projectId" }])
  project: Projects;
}
