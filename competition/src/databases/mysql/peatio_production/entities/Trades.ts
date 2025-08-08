import { BaseEntity, Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';

@Index('index_trades_on_created_at', ['createdAt'], {})
@Index('index_trades_on_maker_id', ['makerId'], {})
@Index('index_trades_on_maker_order_id', ['makerOrderId'], {})
@Index('index_trades_on_market_id_and_created_at', ['marketId', 'createdAt'], {})
@Index('index_trades_on_taker_id', ['takerId'], {})
@Index('index_trades_on_taker_order_id', ['takerOrderId'], {})
@Index('index_trades_on_taker_type', ['takerType'], {})
@Entity('trades', { schema: 'peatio_production' })
export class Trades extends BaseEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', name: 'id' })
  id: string;

  @Column('decimal', { name: 'price', precision: 32, scale: 16 })
  price: string;

  @Column('decimal', { name: 'amount', precision: 32, scale: 16 })
  amount: string;

  @Column('decimal', {
    name: 'total',
    precision: 32,
    scale: 16,
    default: () => "'0.0000000000000000'",
  })
  total: string;

  @Column('bigint', { name: 'maker_order_id' })
  makerOrderId: string;

  @Column('bigint', { name: 'taker_order_id' })
  takerOrderId: string;

  @Column('varchar', { name: 'market_id', length: 20 })
  marketId: string;

  @Column('bigint', { name: 'maker_id' })
  makerId: string;

  @Column('bigint', { name: 'taker_id' })
  takerId: string;

  @Column('varchar', { name: 'taker_type', length: 20 })
  takerType: string;

  @Column('datetime', { name: 'created_at' })
  createdAt: Date;

  @Column('datetime', { name: 'updated_at' })
  updatedAt: Date;
}
