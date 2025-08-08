import { BaseEntity, Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';

@Index('index_payment_addresses_on_address', ['address'], {})
@Index('index_payment_addresses_on_member_id', ['memberId'], {})
@Index('index_payment_addresses_on_wallet_id', ['walletId'], {})
@Entity('payment_addresses', { schema: 'peatio_production' })
export class PaymentAddresses extends BaseEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', name: 'id' })
  id: string;

  @Column('bigint', { name: 'member_id', nullable: true })
  memberId: string | null;

  @Column('bigint', { name: 'wallet_id', nullable: true })
  walletId: string | null;

  @Column('varchar', { name: 'address', nullable: true, length: 512 })
  address: string | null;

  @Column('tinyint', { name: 'remote', width: 1, default: () => "'0'" })
  remote: boolean;

  @Column('varchar', { name: 'secret_encrypted', nullable: true, length: 255 })
  secretEncrypted: string | null;

  @Column('varchar', {
    name: 'details_encrypted',
    nullable: true,
    length: 1024,
  })
  detailsEncrypted: string | null;

  @Column('datetime', { name: 'created_at' })
  createdAt: Date;

  @Column('datetime', { name: 'updated_at' })
  updatedAt: Date;
}
