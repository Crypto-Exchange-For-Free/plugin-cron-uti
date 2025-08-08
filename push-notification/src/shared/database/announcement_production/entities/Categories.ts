import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Announcements } from "./Announcements";

@Entity("categories", { schema: "announcement_production" })
export class Categories {
  @PrimaryGeneratedColumn({ type: "int", name: "id" })
  id: number;

  @Column("varchar", { name: "name", nullable: true, length: 45 })
  name: string | null;

  @OneToMany(() => Announcements, (announcements) => announcements.category)
  announcements: Announcements[];
}
