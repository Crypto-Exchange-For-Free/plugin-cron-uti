import { BaseEntity, Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';

@Index(
  'index_deposits_on_aasm_state_and_member_id_and_currency_id',
  ['aasmState', 'memberId', 'currencyId'],
  {},
)
@Index('index_deposits_on_currency_id', ['currencyId'], {})
@Index('index_deposits_on_currency_id_and_txid_and_txout', ['currencyId', 'txid', 'txout'], {
  unique: true,
})
@Index('index_deposits_on_member_id_and_txid', ['memberId', 'txid'], {})
@Index('index_deposits_on_tid', ['tid'], {})
@Index('index_deposits_on_type', ['type'], {})
@Entity('deposits', { schema: 'peatio_production' })
export class Deposits extends BaseEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', name: 'id' })
  id: string;

  @Column('bigint', { name: 'member_id' })
  memberId: string;

  @Column('varchar', { name: 'currency_id', length: 10 })
  currencyId: string;

  @Column('decimal', { name: 'amount', precision: 34, scale: 18 })
  amount: string;

  @Column('decimal', { name: 'fee', precision: 34, scale: 18 })
  fee: string;

  @Column('varchar', { name: 'address', nullable: true, length: 512 })
  address: string | null;

  @Column('text', { name: 'from_addresses', nullable: true })
  fromAddresses: string | null;

  @Column('varchar', { name: 'txid', nullable: true, length: 128 })
  txid: string | null;

  @Column('int', { name: 'txout', nullable: true })
  txout: number | null;

  @Column('varchar', { name: 'aasm_state', length: 30 })
  aasmState: string;

  @Column('int', { name: 'block_number', nullable: true })
  blockNumber: number | null;

  @Column('varchar', { name: 'type', length: 30 })
  type: string;

  @Column('int', { name: 'transfer_type', nullable: true })
  transferType: number | null;

  @Column('varchar', { name: 'tid', length: 64 })
  tid: string;

  @Column('varchar', { name: 'spread', nullable: true, length: 1000 })
  spread: string | null;

  @Column('datetime', { name: 'created_at' })
  createdAt: Date;

  @Column('datetime', { name: 'updated_at' })
  updatedAt: Date;

  @Column('datetime', { name: 'completed_at', nullable: true })
  completedAt: Date | null;
}
