import { BaseEntity, Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';

@Index('index_currency_ids_and_member_id', ['pnlCurrencyId', 'currencyId', 'memberId'], {
  unique: true,
})
@Entity('stats_member_pnl', { schema: 'peatio_production' })
export class StatsMemberPnl extends BaseEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', name: 'id' })
  id: string;

  @Column('bigint', { name: 'member_id' })
  memberId: string;

  @Column('varchar', { name: 'pnl_currency_id', length: 10 })
  pnlCurrencyId: string;

  @Column('varchar', { name: 'currency_id', length: 10 })
  currencyId: string;

  @Column('decimal', {
    name: 'total_credit',
    nullable: true,
    precision: 48,
    scale: 16,
    default: () => "'0.0000000000000000'",
  })
  totalCredit: string | null;

  @Column('decimal', {
    name: 'total_credit_fees',
    nullable: true,
    precision: 48,
    scale: 16,
    default: () => "'0.0000000000000000'",
  })
  totalCreditFees: string | null;

  @Column('decimal', {
    name: 'total_debit_fees',
    nullable: true,
    precision: 48,
    scale: 16,
    default: () => "'0.0000000000000000'",
  })
  totalDebitFees: string | null;

  @Column('decimal', {
    name: 'total_debit',
    nullable: true,
    precision: 48,
    scale: 16,
    default: () => "'0.0000000000000000'",
  })
  totalDebit: string | null;

  @Column('decimal', {
    name: 'total_credit_value',
    nullable: true,
    precision: 48,
    scale: 16,
    default: () => "'0.0000000000000000'",
  })
  totalCreditValue: string | null;

  @Column('decimal', {
    name: 'total_debit_value',
    nullable: true,
    precision: 48,
    scale: 16,
    default: () => "'0.0000000000000000'",
  })
  totalDebitValue: string | null;

  @Column('decimal', {
    name: 'total_balance_value',
    nullable: true,
    precision: 48,
    scale: 16,
    default: () => "'0.0000000000000000'",
  })
  totalBalanceValue: string | null;

  @Column('decimal', {
    name: 'average_balance_price',
    nullable: true,
    precision: 48,
    scale: 16,
    default: () => "'0.0000000000000000'",
  })
  averageBalancePrice: string | null;

  @Column('datetime', {
    name: 'created_at',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt: Date;

  @Column('datetime', {
    name: 'updated_at',
    default: () => 'CURRENT_TIMESTAMP',
  })
  updatedAt: Date;
}
