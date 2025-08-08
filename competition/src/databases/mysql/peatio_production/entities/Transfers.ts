import { BaseEntity, Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';

@Index('index_transfers_on_key', ['key'], { unique: true })
@Entity('transfers', { schema: 'peatio_production' })
export class Transfers extends BaseEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', name: 'id' })
  id: string;

  @Column('varchar', { name: 'key', unique: true, length: 30 })
  key: string;

  @Column('tinyint', { name: 'category' })
  category: number;

  @Column('varchar', { name: 'description', nullable: true, length: 255 })
  description: string | null;

  @Column('datetime', { name: 'created_at' })
  createdAt: Date;

  @Column('datetime', { name: 'updated_at' })
  updatedAt: Date;
}
