import { BaseEntity, Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';

@Index('index_adjustments_on_currency_id', ['currencyId'], {})
@Index('index_adjustments_on_currency_id_and_state', ['currencyId', 'state'], {})
@Entity('adjustments', { schema: 'peatio_production' })
export class Adjustments extends BaseEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', name: 'id' })
  id: string;

  @Column('varchar', { name: 'reason', length: 255 })
  reason: string;

  @Column('text', { name: 'description' })
  description: string;

  @Column('bigint', { name: 'creator_id' })
  creatorId: string;

  @Column('bigint', { name: 'validator_id', nullable: true })
  validatorId: string | null;

  @Column('decimal', { name: 'amount', precision: 32, scale: 16 })
  amount: string;

  @Column('smallint', { name: 'asset_account_code', unsigned: true })
  assetAccountCode: number;

  @Column('varchar', { name: 'receiving_account_number', length: 64 })
  receivingAccountNumber: string;

  @Column('varchar', { name: 'currency_id', length: 255 })
  currencyId: string;

  @Column('tinyint', { name: 'category' })
  category: number;

  @Column('tinyint', { name: 'state' })
  state: number;

  @Column('datetime', { name: 'created_at' })
  createdAt: Date;

  @Column('datetime', { name: 'updated_at' })
  updatedAt: Date;
}
