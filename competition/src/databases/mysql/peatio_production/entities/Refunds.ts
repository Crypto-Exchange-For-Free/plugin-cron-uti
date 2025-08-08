import { BaseEntity, Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';

@Index('index_refunds_on_deposit_id', ['depositId'], {})
@Index('index_refunds_on_state', ['state'], {})
@Entity('refunds', { schema: 'peatio_production' })
export class Refunds extends BaseEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', name: 'id' })
  id: string;

  @Column('bigint', { name: 'deposit_id' })
  depositId: string;

  @Column('varchar', { name: 'state', length: 30 })
  state: string;

  @Column('varchar', { name: 'address', length: 255 })
  address: string;

  @Column('datetime', { name: 'created_at' })
  createdAt: Date;

  @Column('datetime', { name: 'updated_at' })
  updatedAt: Date;
}
