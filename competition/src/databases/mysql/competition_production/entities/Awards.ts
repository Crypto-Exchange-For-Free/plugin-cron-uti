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

@Index("awards_competition_id_foreign", ["competitionId"], {})
@Entity("awards", { schema: "competition_production" })
export class Awards extends BaseEntity {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "competition_id", unsigned: true })
  competitionId: string;

  @Column("int", { name: "rank" })
  rank: number;

  @Column("decimal", { name: "prize", precision: 32, scale: 16 })
  prize: string;

  @ManyToOne(() => Competitions, (competitions) => competitions.awards, {
    onDelete: "NO ACTION",
    onUpdate: "NO ACTION",
  })
  @JoinColumn([{ name: "competition_id", referencedColumnName: "id" }])
  competition: Competitions;
}
