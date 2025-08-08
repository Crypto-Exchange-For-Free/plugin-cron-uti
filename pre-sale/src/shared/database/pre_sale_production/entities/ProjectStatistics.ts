import { Column, Entity, Index, JoinColumn, OneToOne } from "typeorm";
import { Projects } from "./Projects";

@Index("project_id", ["projectId"], {})
@Entity("project_statistics", { schema: "pre_sale_production" })
export class ProjectStatistics {
  @Column("int", { primary: true, name: "project_id" })
  projectId: number;

  @Column("int", { name: "total_participants", default: () => "'0'" })
  totalParticipants: number;

  @Column("decimal", {
    name: "total_invested",
    precision: 34,
    scale: 18,
    default: () => "'0.000000000000000000'",
  })
  totalInvested: string;

  @Column("decimal", { name: "remaining_tokens", precision: 34, scale: 18 })
  remainingTokens: string;

  @OneToOne(() => Projects, (projects) => projects.projectStatistics, {
    onDelete: "CASCADE",
    onUpdate: "NO ACTION",
  })
  @JoinColumn([{ name: "project_id", referencedColumnName: "projectId" }])
  project: Projects;
}
