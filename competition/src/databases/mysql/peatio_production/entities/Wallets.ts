import { BaseEntity, Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';

@Index('index_wallets_on_kind', ['kind'], {})
@Index('index_wallets_on_kind_and_currency_id_and_status', ['kind', 'status'], {})
@Index('index_wallets_on_status', ['status'], {})
@Entity('wallets', { schema: 'peatio_production' })
export class Wallets extends BaseEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', name: 'id' })
  id: string;

  @Column('varchar', { name: 'blockchain_key', nullable: true, length: 32 })
  blockchainKey: string | null;

  @Column('varchar', { name: 'name', nullable: true, length: 64 })
  name: string | null;

  @Column('varchar', { name: 'address', length: 255 })
  address: string;

  @Column('int', { name: 'kind' })
  kind: number;

  @Column('varchar', { name: 'gateway', length: 20 })
  gateway: string;

  @Column('varchar', {
    name: 'settings_encrypted',
    nullable: true,
    length: 1024,
  })
  settingsEncrypted: string | null;

  @Column('json', { name: 'balance', nullable: true })
  balance: object | null;

  @Column('decimal', {
    name: 'max_balance',
    precision: 34,
    scale: 18,
    default: () => "'0.000000000000000000'",
  })
  maxBalance: string;

  @Column('varchar', { name: 'status', nullable: true, length: 32 })
  status: string | null;

  @Column('datetime', { name: 'created_at' })
  createdAt: Date;

  @Column('datetime', { name: 'updated_at' })
  updatedAt: Date;
}
