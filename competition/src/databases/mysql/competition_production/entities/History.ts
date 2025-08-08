import {
  BaseEntity,
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Competitions } from "./Competitions";

@Index("FK_history_competition", ["competitionId"], {})
@Entity("history", { schema: "competition_production" })
export class History extends BaseEntity {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "member_id" })
  memberId: string;

  @Column("bigint", { name: "competition_id", nullable: true, unsigned: true })
  competitionId: string | null;

  @Column("bigint", { name: "prize" })
  prize: string;

  @Column("datetime", { name: "created_at" })
  createdAt: Date;

  @Column("tinyint", { name: "isSent", width: 1 })
  isSent: boolean;

  @Column("datetime", { name: "updated_at" })
  updatedAt: Date;

  @Column("int", { name: "rank" })
  rank: number;

  @ManyToOne(() => Competitions, (competitions) => competitions.histories, {
    onDelete: "NO ACTION",
    onUpdate: "NO ACTION",
  })
  @JoinColumn([{ name: "competition_id", referencedColumnName: "id" }])
  competition: Competitions;
}
