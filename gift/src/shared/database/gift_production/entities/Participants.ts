import { Column, Entity } from "typeorm";

@Entity("participants", { schema: "gift_production" })
export class Participants {
  @Column("bigint", { primary: true, name: "member_id" })
  memberId: string;

  @Column("varchar", { primary: true, name: "airdrop_id", length: 100 })
  airdropId: string;

  @Column("varchar", { name: "uid", nullable: true, length: 100 })
  uid: string | null;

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
}
