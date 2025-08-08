import { BaseEntity, Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('engines', { schema: 'peatio_production' })
export class Engines extends BaseEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', name: 'id' })
  id: string;

  @Column('varchar', { name: 'name', length: 255 })
  name: string;

  @Column('varchar', { name: 'driver', length: 255 })
  driver: string;

  @Column('varchar', { name: 'uid', nullable: true, length: 255 })
  uid: string | null;

  @Column('varchar', { name: 'url', nullable: true, length: 255 })
  url: string | null;

  @Column('varchar', { name: 'key_encrypted', nullable: true, length: 255 })
  keyEncrypted: string | null;

  @Column('varchar', { name: 'secret_encrypted', nullable: true, length: 255 })
  secretEncrypted: string | null;

  @Column('varchar', { name: 'data_encrypted', nullable: true, length: 1024 })
  dataEncrypted: string | null;

  @Column('int', { name: 'state', default: () => "'1'" })
  state: number;
}
