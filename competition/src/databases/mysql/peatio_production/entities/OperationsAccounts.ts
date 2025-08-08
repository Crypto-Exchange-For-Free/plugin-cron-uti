import { BaseEntity, Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';

@Index('index_operations_accounts_on_code', ['code'], { unique: true })
@Index('index_operations_accounts_on_currency_type', ['currencyType'], {})
@Index('index_operations_accounts_on_scope', ['scope'], {})
@Index('index_operations_accounts_on_type', ['type'], {})
@Index(
  'index_operations_accounts_on_type_and_kind_and_currency_type',
  ['type', 'kind', 'currencyType'],
  { unique: true },
)
@Entity('operations_accounts', { schema: 'peatio_production' })
export class OperationsAccounts extends BaseEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', name: 'id' })
  id: string;

  @Column('mediumint', { name: 'code', unique: true })
  code: number;

  @Column('varchar', { name: 'type', length: 10 })
  type: string;

  @Column('varchar', { name: 'kind', length: 30 })
  kind: string;

  @Column('varchar', { name: 'currency_type', length: 10 })
  currencyType: string;

  @Column('varchar', { name: 'description', nullable: true, length: 100 })
  description: string | null;

  @Column('varchar', { name: 'scope', length: 10 })
  scope: string;

  @Column('datetime', { name: 'created_at' })
  createdAt: Date;

  @Column('datetime', { name: 'updated_at' })
  updatedAt: Date;
}
