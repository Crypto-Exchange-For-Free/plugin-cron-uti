import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("host_transfer", { schema: "bots_liquid" })
export class HostTransfer {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id" })
  id: string;

  @Column("bigint", { name: "host_id" })
  hostId: string;

  @Column("bigint", { name: "bot_id" })
  botId: string;

  @Column("varchar", { name: "currency_id", length: 45 })
  currencyId: string;

  @Column("varchar", { name: "action", length: 45 })
  action: string;

  @Column("decimal", { name: "amount", precision: 38, scale: 14 })
  amount: string;

  @Column("datetime", {
    name: "created_at",
    nullable: true,
    default: () => "CURRENT_TIMESTAMP",
  })
  createdAt: Date | null;
}
