import { BaseEntity, Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('jobs', { schema: 'peatio_production' })
export class Jobs extends BaseEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', name: 'id' })
  id: string;

  @Column('varchar', { name: 'name', length: 255 })
  name: string;

  @Column('int', { name: 'pointer', nullable: true, unsigned: true })
  pointer: number | null;

  @Column('int', { name: 'counter', nullable: true })
  counter: number | null;

  @Column('json', { name: 'data', nullable: true })
  data: object | null;

  @Column('tinyint', {
    name: 'error_code',
    unsigned: true,
    default: () => "'255'",
  })
  errorCode: number;

  @Column('varchar', { name: 'error_message', nullable: true, length: 255 })
  errorMessage: string | null;

  @Column('datetime', { name: 'started_at', nullable: true })
  startedAt: Date | null;

  @Column('datetime', { name: 'finished_at', nullable: true })
  finishedAt: Date | null;
}
