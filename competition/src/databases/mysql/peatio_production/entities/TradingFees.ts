import { BaseEntity, Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';

@Index('index_trading_fees_on_group', ['group'], {})
@Index('index_trading_fees_on_market_id', ['marketId'], {})
@Index('index_trading_fees_on_market_id_and_group', ['marketId', 'group'], {
  unique: true,
})
@Entity('trading_fees', { schema: 'peatio_production' })
export class TradingFees extends BaseEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', name: 'id' })
  id: string;

  @Column('varchar', { name: 'market_id', length: 20, default: () => "'any'" })
  marketId: string;

  @Column('varchar', { name: 'group', length: 32, default: () => "'any'" })
  group: string;

  @Column('decimal', {
    name: 'maker',
    precision: 7,
    scale: 6,
    default: () => "'0.000000'",
  })
  maker: string;

  @Column('decimal', {
    name: 'taker',
    precision: 7,
    scale: 6,
    default: () => "'0.000000'",
  })
  taker: string;

  @Column('datetime', { name: 'created_at' })
  createdAt: Date;

  @Column('datetime', { name: 'updated_at' })
  updatedAt: Date;
}
