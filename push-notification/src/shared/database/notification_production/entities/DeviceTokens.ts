import { Column, Entity } from "typeorm";

@Entity("device_tokens", { schema: "notification_production" })
export class DeviceTokens {
  @Column("varchar", { primary: true, name: "device_token", length: 255 })
  deviceToken: string;

  @Column("varchar", { name: "uid", nullable: true, length: 50 })
  uid: string | null;

  @Column("enum", { name: "device_type", enum: ["ios", "android"] })
  deviceType: "ios" | "android";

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
