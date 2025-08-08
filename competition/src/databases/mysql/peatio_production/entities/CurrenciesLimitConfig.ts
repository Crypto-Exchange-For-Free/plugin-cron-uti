import { BaseEntity, Column, Entity } from 'typeorm';

@Entity('currencies_limit_config', { schema: 'peatio_production' })
export class CurrenciesLimitConfig extends BaseEntity {
  @Column('varchar', { primary: true, name: 'currency_id', length: 10 })
  currencyId: string;

  @Column('decimal', { name: 'dollars', precision: 32, scale: 16 })
  dollars: string;
}
