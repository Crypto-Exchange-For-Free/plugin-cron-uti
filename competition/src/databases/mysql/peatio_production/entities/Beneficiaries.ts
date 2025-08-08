import { BaseEntity, Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';

@Index('index_beneficiaries_on_currency_id', ['currencyId'], {})
@Index('index_beneficiaries_on_member_id', ['memberId'], {})
@Entity('beneficiaries', { schema: 'peatio_production' })
export class Beneficiaries extends BaseEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', name: 'id' })
  id: string;

  @Column('bigint', { name: 'member_id' })
  memberId: string;

  @Column('varchar', { name: 'currency_id', length: 10 })
  currencyId: string;

  @Column('varchar', { name: 'name', length: 64 })
  name: string;

  @Column('varchar', { name: 'description', nullable: true, length: 255 })
  description: string | null;

  @Column('varchar', { name: 'data_encrypted', nullable: true, length: 1024 })
  dataEncrypted: string | null;

  @Column('mediumint', { name: 'pin', unsigned: true })
  pin: number;

  @Column('datetime', { name: 'sent_at', nullable: true })
  sentAt: Date | null;

  @Column('tinyint', { name: 'state', unsigned: true, default: () => "'0'" })
  state: number;

  @Column('datetime', { name: 'created_at' })
  createdAt: Date;

  @Column('datetime', { name: 'updated_at' })
  updatedAt: Date;
}
