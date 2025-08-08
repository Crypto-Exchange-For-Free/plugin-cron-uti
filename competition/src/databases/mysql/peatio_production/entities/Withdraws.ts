import { BaseEntity, Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';

@Index('index_withdraws_on_aasm_state', ['aasmState'], {})
@Index('index_withdraws_on_currency_id', ['currencyId'], {})
@Index('index_withdraws_on_currency_id_and_txid', ['currencyId', 'txid'], {
  unique: true,
})
@Index('index_withdraws_on_member_id', ['memberId'], {})
@Index('index_withdraws_on_tid', ['tid'], {})
@Index('index_withdraws_on_type', ['type'], {})
@Entity('withdraws', { schema: 'peatio_production' })
export class Withdraws extends BaseEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', name: 'id' })
  id: string;

  @Column('bigint', { name: 'member_id' })
  memberId: string;

  @Column('bigint', { name: 'beneficiary_id', nullable: true })
  beneficiaryId: string | null;

  @Column('varchar', { name: 'currency_id', length: 10 })
  currencyId: string;

  @Column('decimal', { name: 'amount', precision: 34, scale: 18 })
  amount: string;

  @Column('decimal', { name: 'fee', precision: 34, scale: 18 })
  fee: string;

  @Column('varchar', { name: 'txid', nullable: true, length: 128 })
  txid: string | null;

  @Column('varchar', { name: 'aasm_state', length: 30 })
  aasmState: string;

  @Column('int', { name: 'block_number', nullable: true })
  blockNumber: number | null;

  @Column('decimal', { name: 'sum', precision: 34, scale: 18 })
  sum: string;

  @Column('varchar', { name: 'type', length: 30 })
  type: string;

  @Column('int', { name: 'transfer_type', nullable: true })
  transferType: number | null;

  @Column('varchar', { name: 'tid', length: 64 })
  tid: string;

  @Column('varchar', { name: 'rid', length: 512 })
  rid: string;

  @Column('varchar', { name: 'note', nullable: true, length: 256 })
  note: string | null;

  @Column('json', { name: 'metadata', nullable: true })
  metadata: object | null;

  @Column('json', { name: 'error', nullable: true })
  error: object | null;

  @Column('datetime', { name: 'created_at' })
  createdAt: Date;

  @Column('datetime', { name: 'updated_at' })
  updatedAt: Date;

  @Column('datetime', { name: 'completed_at', nullable: true })
  completedAt: Date | null;
}
