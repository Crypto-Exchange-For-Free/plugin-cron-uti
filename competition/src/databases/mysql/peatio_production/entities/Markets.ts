import { BaseEntity, Column, Entity, Index } from 'typeorm';

@Index('index_markets_on_base_unit', ['baseUnit'], {})
@Index('index_markets_on_base_unit_and_quote_unit', ['baseUnit', 'quoteUnit'], {
  unique: true,
})
@Index('index_markets_on_engine_id', ['engineId'], {})
@Index('index_markets_on_position', ['position'], {})
@Index('index_markets_on_quote_unit', ['quoteUnit'], {})
@Entity('markets', { schema: 'peatio_production' })
export class Markets extends BaseEntity {
  @Column('varchar', { primary: true, name: 'id', length: 20 })
  id: string;

  @Column('varchar', { name: 'base_unit', length: 10 })
  baseUnit: string;

  @Column('varchar', { name: 'quote_unit', length: 10 })
  quoteUnit: string;

  @Column('bigint', { name: 'engine_id' })
  engineId: string;

  @Column('tinyint', { name: 'amount_precision', default: () => "'4'" })
  amountPrecision: number;

  @Column('tinyint', { name: 'price_precision', default: () => "'4'" })
  pricePrecision: number;

  @Column('decimal', {
    name: 'min_price',
    precision: 32,
    scale: 16,
    default: () => "'0.0000000000000000'",
  })
  minPrice: string;

  @Column('decimal', {
    name: 'max_price',
    precision: 32,
    scale: 16,
    default: () => "'0.0000000000000000'",
  })
  maxPrice: string;

  @Column('decimal', {
    name: 'min_amount',
    precision: 32,
    scale: 16,
    default: () => "'0.0000000000000000'",
  })
  minAmount: string;

  @Column('int', { name: 'position' })
  position: number;

  @Column('json', { name: 'data', nullable: true })
  data: object | null;

  @Column('varchar', { name: 'state', length: 32, default: () => "'enabled'" })
  state: string;

  @Column('datetime', { name: 'created_at' })
  createdAt: Date;

  @Column('datetime', { name: 'updated_at' })
  updatedAt: Date;
}
