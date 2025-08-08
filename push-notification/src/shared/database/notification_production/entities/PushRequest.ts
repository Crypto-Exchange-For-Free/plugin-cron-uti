import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("push_request", { schema: "notification_production" })
export class PushRequest {
  @PrimaryGeneratedColumn({ type: "int", name: "id" })
  id: number;

  @Column("varchar", { name: "title", nullable: true, length: 255 })
  title: string | null;

  @Column("varchar", { name: "screen_type", length: 100 })
  screenType: string;

  @Column("varchar", { name: "detail_id", nullable: true, length: 255 })
  detailId: string | null;

  @Column("varchar", { name: "creator_uid", nullable: true, length: 200 })
  creatorUid: string | null;

  @Column("varchar", { name: "creator_email", nullable: true, length: 200 })
  creatorEmail: string | null;

  @Column("enum", {
    name: "status",
    nullable: true,
    enum: ["pending", "sending", "finished", "error", "canceled"],
    default: () => "'pending'",
  })
  status: "pending" | "sending" | "finished" | "error" | "canceled" | null;

  @Column("int", {
    name: "success_tokens",
    nullable: true,
    default: () => "'0'",
  })
  successTokens: number | null;

  @Column("int", {
    name: "failed_tokens",
    nullable: true,
    default: () => "'0'",
  })
  failedTokens: number | null;

  @Column("datetime", {
    name: "created_at",
    nullable: true,
    default: () => "CURRENT_TIMESTAMP",
  })
  createdAt: Date | null;

  @Column("datetime", {
    name: "updated_at",
    nullable: true,
    default: () => "CURRENT_TIMESTAMP",
  })
  updatedAt: Date | null;
}
