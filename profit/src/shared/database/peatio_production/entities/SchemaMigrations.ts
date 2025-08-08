import { Column, Entity } from "typeorm";

@Entity("schema_migrations", { schema: "peatio_production" })
export class SchemaMigrations {
  @Column("varchar", { primary: true, name: "version", length: 255 })
  version: string;
}
