import { BaseEntity, Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';

@Index(
  'index_whitelisted_smart_contracts_on_address_and_blockchain_key',
  ['address', 'blockchainKey'],
  { unique: true },
)
@Entity('whitelisted_smart_contracts', { schema: 'peatio_production' })
export class WhitelistedSmartContracts extends BaseEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', name: 'id' })
  id: string;

  @Column('varchar', { name: 'description', nullable: true, length: 255 })
  description: string | null;

  @Column('varchar', { name: 'address', length: 255 })
  address: string;

  @Column('varchar', { name: 'state', length: 30 })
  state: string;

  @Column('varchar', { name: 'blockchain_key', length: 32 })
  blockchainKey: string;

  @Column('datetime', { name: 'created_at' })
  createdAt: Date;

  @Column('datetime', { name: 'updated_at' })
  updatedAt: Date;
}
