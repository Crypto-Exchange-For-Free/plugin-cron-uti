import { BaseEntity, Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';

@Index('index_blockchains_on_key', ['key'], { unique: true })
@Index('index_blockchains_on_status', ['status'], {})
@Entity('blockchains', { schema: 'peatio_production' })
export class Blockchains extends BaseEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', name: 'id' })
  id: string;

  @Column('varchar', { name: 'key', unique: true, length: 255 })
  key: string;

  @Column('varchar', { name: 'name', nullable: true, length: 255 })
  name: string | null;

  @Column('varchar', { name: 'client', length: 255 })
  client: string;

  @Column('varchar', { name: 'server', nullable: true, length: 255 })
  server: string | null;

  @Column('bigint', { name: 'height' })
  height: string;

  @Column('varchar', { name: 'explorer_address', nullable: true, length: 255 })
  explorerAddress: string | null;

  @Column('varchar', {
    name: 'explorer_transaction',
    nullable: true,
    length: 255,
  })
  explorerTransaction: string | null;

  @Column('int', { name: 'min_confirmations', default: () => "'6'" })
  minConfirmations: number;

  @Column('varchar', { name: 'status', length: 255 })
  status: string;

  @Column('datetime', { name: 'created_at' })
  createdAt: Date;

  @Column('datetime', { name: 'updated_at' })
  updatedAt: Date;
}
