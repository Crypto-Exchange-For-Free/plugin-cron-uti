import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Index("uid_UNIQUE", ["uid"], { unique: true })
@Entity("bots_info", { schema: "bots_liquid" })
export class BotsInfo {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id" })
  id: string;

  @Column("bigint", { name: "bots_id" })
  botsId: string;

  @Column("varchar", { name: "uid", unique: true, length: 32 })
  uid: string;

  @Column("varchar", { name: "state", length: 16 })
  state: string;

  @Column("datetime", { name: "created_at" })
  createdAt: Date;

  @Column("datetime", { name: "updated_at" })
  updatedAt: Date;
}
