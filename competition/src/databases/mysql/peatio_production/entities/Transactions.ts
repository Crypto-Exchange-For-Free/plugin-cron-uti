import { BaseEntity, Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';

@Index('index_transactions_on_currency_id', ['currencyId'], {})
@Index('index_transactions_on_currency_id_and_txid', ['currencyId', 'txid'], {
  unique: true,
})
@Index(
  'index_transactions_on_reference_type_and_reference_id',
  ['referenceType', 'referenceId'],
  {},
)
@Index('index_transactions_on_txid', ['txid'], {})
@Entity('transactions', { schema: 'peatio_production' })
export class Transactions extends BaseEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', name: 'id' })
  id: string;

  @Column('varchar', { name: 'currency_id', length: 255 })
  currencyId: string;

  @Column('varchar', { name: 'reference_type', nullable: true, length: 255 })
  referenceType: string | null;

  @Column('bigint', { name: 'reference_id', nullable: true })
  referenceId: string | null;

  @Column('varchar', { name: 'txid', nullable: true, length: 255 })
  txid: string | null;

  @Column('varchar', { name: 'from_address', nullable: true, length: 255 })
  fromAddress: string | null;

  @Column('varchar', { name: 'to_address', nullable: true, length: 255 })
  toAddress: string | null;

  @Column('decimal', {
    name: 'amount',
    precision: 32,
    scale: 16,
    default: () => "'0.0000000000000000'",
  })
  amount: string;

  @Column('int', { name: 'block_number', nullable: true })
  blockNumber: number | null;

  @Column('int', { name: 'txout', nullable: true })
  txout: number | null;

  @Column('varchar', { name: 'status', nullable: true, length: 255 })
  status: string | null;

  @Column('json', { name: 'options', nullable: true })
  options: object | null;

  @Column('datetime', { name: 'created_at' })
  createdAt: Date;

  @Column('datetime', { name: 'updated_at' })
  updatedAt: Date;
}
