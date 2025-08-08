import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Announcements } from "./Announcements";

@Entity("articles", { schema: "announcement_production" })
export class Articles {
  @PrimaryGeneratedColumn({ type: "int", name: "id" })
  id: number;

  @Column("varchar", { name: "headline", nullable: true, length: 255 })
  headline: string | null;

  @Column("varchar", { name: "description", nullable: true, length: 255 })
  description: string | null;

  @Column("text", { name: "state", nullable: true })
  state: string | null;

  @Column("text", { name: "body", nullable: true })
  body: string | null;

  @Column("smallint", { name: "priority", nullable: true })
  priority: number | null;

  @Column("bit", {
    name: "show_banner",
    nullable: true,
    default: () => "'b'0''",
  })
  showBanner: boolean | null;

  @Column("varchar", { name: "photo_url", nullable: true, length: 255 })
  photoUrl: string | null;

  @Column("varchar", { name: "thumbnail_url", nullable: true, length: 255 })
  thumbnailUrl: string | null;

  @Column("varchar", { name: "tags", nullable: true, length: 255 })
  tags: string | null;

  @Column("datetime", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("datetime", { name: "updated_at", nullable: true })
  updatedAt: Date | null;

  @Column("datetime", { name: "published_at", nullable: true })
  publishedAt: Date | null;

  @OneToMany(() => Announcements, (announcements) => announcements.article)
  announcements: Announcements[];
}
