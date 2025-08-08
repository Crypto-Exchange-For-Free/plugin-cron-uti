import { BaseEntity, Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';

@Index('index_currency_ids_and_last_id', ['pnlCurrencyId', 'currencyId', 'lastId'], {})
@Index('index_currency_ids_and_type', ['pnlCurrencyId', 'currencyId', 'referenceType'], {
  unique: true,
})
@Entity('stats_member_pnl_idx', { schema: 'peatio_production' })
export class StatsMemberPnlIdx extends BaseEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', name: 'id' })
  id: string;

  @Column('varchar', { name: 'pnl_currency_id', length: 10 })
  pnlCurrencyId: string;

  @Column('varchar', { name: 'currency_id', length: 10 })
  currencyId: string;

  @Column('varchar', { name: 'reference_type', length: 255 })
  referenceType: string;

  @Column('bigint', { name: 'last_id', nullable: true })
  lastId: string | null;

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
