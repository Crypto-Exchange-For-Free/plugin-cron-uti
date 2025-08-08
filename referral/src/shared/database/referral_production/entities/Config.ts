import { Column, Entity } from "typeorm";

@Entity("config", { schema: "referral_production" })
export class Config {
  @Column("varchar", { primary: true, name: "id", length: 50 })
  id: string;

  @Column("float", { name: "commission_rate", precision: 12 })
  commissionRate: number;

  @Column("varchar", { name: "desktop_image", nullable: true, length: 255 })
  desktopImage: string | null;

  @Column("varchar", { name: "mobile_image", nullable: true, length: 255 })
  mobileImage: string | null;
}
