import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Articles } from "./Articles";
import { Categories } from "./Categories";

@Index("fk_announcement_article_idx", ["articleId"], {})
@Index("fk_announcement_category_idx", ["categoryId"], {})
@Entity("announcements", { schema: "announcement_production" })
export class Announcements {
  @PrimaryGeneratedColumn({ type: "int", name: "id" })
  id: number;

  @Column("int", { name: "category_id" })
  categoryId: number;

  @Column("int", { name: "article_id" })
  articleId: number;

  @ManyToOne(() => Articles, (articles) => articles.announcements, {
    onDelete: "NO ACTION",
    onUpdate: "NO ACTION",
  })
  @JoinColumn([{ name: "article_id", referencedColumnName: "id" }])
  article: Articles;

  @ManyToOne(() => Categories, (categories) => categories.announcements, {
    onDelete: "NO ACTION",
    onUpdate: "NO ACTION",
  })
  @JoinColumn([{ name: "category_id", referencedColumnName: "id" }])
  category: Categories;
}
