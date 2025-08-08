import { Column, Entity, Index, OneToMany } from "typeorm";
import { Distribution } from "./Distribution";
import { TrashDistribution } from "./TrashDistribution";

@Index("idx_connection_id", ["connectionId"], {})
@Entity("connections", { schema: "referral_production" })
export class Connections {
  @Column("varchar", { primary: true, name: "connection_id", length: 100 })
  connectionId: string;

  @Column("bigint", { primary: true, name: "referral_id" })
  referralId: string;

  @Column("varchar", { name: "referral_uid", length: 100 })
  referralUid: string;

  @Column("varchar", { name: "referral_email", nullable: true, length: 100 })
  referralEmail: string | null;

  @Column("bigint", { primary: true, name: "main_id" })
  mainId: string;

  @Column("varchar", { name: "main_uid", length: 32 })
  mainUid: string;

  @Column("datetime", { name: "referral_date", nullable: true })
  referralDate: Date | null;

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

  @OneToMany(() => Distribution, (distribution) => distribution.connection)
  distributions: Distribution[];

  @OneToMany(
    () => TrashDistribution,
    (trashDistribution) => trashDistribution.connection
  )
  trashDistributions: TrashDistribution[];
}
