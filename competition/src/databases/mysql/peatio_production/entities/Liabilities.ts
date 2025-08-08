import { BaseEntity, Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';

@Index('index_liabilities_on_currency_id', ['currencyId'], {})
@Index('index_liabilities_on_member_id', ['memberId'], {})
@Index('index_liabilities_on_reference_type_and_reference_id', ['referenceType', 'referenceId'], {})
@Entity('liabilities', { schema: 'peatio_production' })
export class Liabilities extends BaseEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', name: 'id' })
  id: string;

  @Column('int', { name: 'code' })
  code: number;

  @Column('varchar', { name: 'currency_id', length: 255 })
  currencyId: string;

  @Column('bigint', { name: 'member_id', nullable: true })
  memberId: string | null;

  @Column('varchar', { name: 'reference_type', nullable: true, length: 255 })
  referenceType: string | null;

  @Column('bigint', { name: 'reference_id', nullable: true })
  referenceId: string | null;

  @Column('decimal', {
    name: 'debit',
    precision: 34,
    scale: 18,
    default: () => "'0.000000000000000000'",
  })
  debit: string;

  @Column('decimal', {
    name: 'credit',
    precision: 34,
    scale: 18,
    default: () => "'0.000000000000000000'",
  })
  credit: string;

  @Column('datetime', { name: 'created_at' })
  createdAt: Date;

  @Column('datetime', { name: 'updated_at' })
  updatedAt: Date;
}
