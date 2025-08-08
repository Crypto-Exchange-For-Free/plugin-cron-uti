import { BaseEntity, Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';

@Index('index_revenues_on_currency_id', ['currencyId'], {})
@Index('index_revenues_on_reference_type_and_reference_id', ['referenceType', 'referenceId'], {})
@Entity('revenues', { schema: 'peatio_production' })
export class Revenues extends BaseEntity {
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
    precision: 32,
    scale: 16,
    default: () => "'0.0000000000000000'",
  })
  debit: string;

  @Column('decimal', {
    name: 'credit',
    precision: 32,
    scale: 16,
    default: () => "'0.0000000000000000'",
  })
  credit: string;

  @Column('datetime', { name: 'created_at' })
  createdAt: Date;

  @Column('datetime', { name: 'updated_at' })
  updatedAt: Date;
}
