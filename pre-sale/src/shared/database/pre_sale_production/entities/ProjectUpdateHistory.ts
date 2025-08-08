import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Projects } from "./Projects";

@Index("project_id_fk", ["projectId"], {})
@Entity("project_update_history", { schema: "pre_sale_production" })
export class ProjectUpdateHistory {
  @PrimaryGeneratedColumn({ type: "int", name: "history_id" })
  historyId: number;

  @Column("int", { name: "project_id" })
  projectId: number;

  @Column("varchar", { name: "updated_by", length: 255 })
  updatedBy: string;

  @Column("timestamp", {
    name: "updated_at",
    default: () => "CURRENT_TIMESTAMP",
  })
  updatedAt: Date;

  @Column("json", { name: "previous_data" })
  previousData: object;

  @Column("json", { name: "updated_data" })
  updatedData: object;

  @Column("varchar", { name: "action", nullable: true, length: 45 })
  action: string | null;

  @ManyToOne(() => Projects, (projects) => projects.projectUpdateHistories, {
    onDelete: "CASCADE",
    onUpdate: "NO ACTION",
  })
  @JoinColumn([{ name: "project_id", referencedColumnName: "projectId" }])
  project: Projects;
}
