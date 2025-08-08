import { BaseEntity, Column, Entity } from 'typeorm';

@Entity('schema_migrations', { schema: 'peatio_production' })
export class SchemaMigrations extends BaseEntity {
  @Column('varchar', { primary: true, name: 'version', length: 255 })
  version: string;
}
