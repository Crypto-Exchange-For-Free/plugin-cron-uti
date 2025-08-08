import { BaseEntity, Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('internal_transfers', { schema: 'peatio_production' })
export class InternalTransfers extends BaseEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', name: 'id' })
  id: string;

  @Column('varchar', { name: 'currency_id', length: 255 })
  currencyId: string;

  @Column('decimal', { name: 'amount', precision: 32, scale: 16 })
  amount: string;

  @Column('bigint', { name: 'sender_id' })
  senderId: string;

  @Column('bigint', { name: 'receiver_id' })
  receiverId: string;

  @Column('int', { name: 'state', default: () => "'1'" })
  state: number;

  @Column('datetime', { name: 'created_at' })
  createdAt: Date;

  @Column('datetime', { name: 'updated_at' })
  updatedAt: Date;
}
