import { BaseEntity, Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';

@Index('index_withdraw_limits_on_group', ['group'], {})
@Index('index_withdraw_limits_on_group_and_kyc_level', ['group', 'kycLevel'], {
  unique: true,
})
@Index('index_withdraw_limits_on_kyc_level', ['kycLevel'], {})
@Entity('withdraw_limits', { schema: 'peatio_production' })
export class WithdrawLimits extends BaseEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', name: 'id' })
  id: string;

  @Column('varchar', { name: 'group', length: 32, default: () => "'any'" })
  group: string;

  @Column('varchar', { name: 'kyc_level', length: 32, default: () => "'any'" })
  kycLevel: string;

  @Column('decimal', {
    name: 'limit_24_hour',
    precision: 32,
    scale: 16,
    default: () => "'0.0000000000000000'",
  })
  limit_24Hour: string;

  @Column('decimal', {
    name: 'limit_1_month',
    precision: 32,
    scale: 16,
    default: () => "'0.0000000000000000'",
  })
  limit_1Month: string;

  @Column('datetime', { name: 'created_at' })
  createdAt: Date;

  @Column('datetime', { name: 'updated_at' })
  updatedAt: Date;
}
