import { BaseEntity, Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';

@Index('index_triggers_on_order_id', ['orderId'], {})
@Index('index_triggers_on_order_type', ['orderType'], {})
@Index('index_triggers_on_state', ['state'], {})
@Entity('triggers', { schema: 'peatio_production' })
export class Triggers extends BaseEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', name: 'id' })
  id: string;

  @Column('bigint', { name: 'order_id' })
  orderId: string;

  @Column('tinyint', { name: 'order_type', unsigned: true })
  orderType: number;

  @Column('varbinary', { name: 'value', length: 128 })
  value: Buffer;

  @Column('tinyint', { name: 'state', unsigned: true, default: () => "'0'" })
  state: number;

  @Column('datetime', { name: 'created_at' })
  createdAt: Date;

  @Column('datetime', { name: 'updated_at' })
  updatedAt: Date;
}
