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

@Index("uniq_competition_member", ["competitionId", "memberId"], {
  unique: true,
})
@Entity("ranks", { schema: "competition_production" })
export class Ranks extends BaseEntity {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id", unsigned: true })
  id: string;

  @Column("bigint", { name: "competition_id", unsigned: true })
  competitionId: string;

  @Column("int", { name: "member_id" })
  memberId: number;

  @Column("int", { name: "rank" })
  rank: number;

  @Column("decimal", { name: "volume", precision: 32, scale: 16 })
  volume: string;

  @Column("int", { name: "previous_rank", nullable: true })
  previousRank: number | null;

  @Column("decimal", {
    name: "previous_volume",
    nullable: true,
    precision: 32,
    scale: 16,
  })
  previousVolume: string | null;

  @Column("datetime", {
    name: "created_at",
    default: () => "CURRENT_TIMESTAMP",
  })
  createdAt: Date;

  @Column("datetime", {
    name: "updated_at",
    default: () => "CURRENT_TIMESTAMP",
  })
  updatedAt: Date;

  @ManyToOne(() => Competitions, (competitions) => competitions.ranks, {
    onDelete: "NO ACTION",
    onUpdate: "NO ACTION",
  })
  @JoinColumn([{ name: "competition_id", referencedColumnName: "id" }])
  competition: Competitions;
}
