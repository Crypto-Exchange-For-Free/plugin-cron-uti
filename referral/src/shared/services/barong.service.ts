import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsSelect, Repository } from 'typeorm';
import { Users } from '../database/barong_production/entities/Users';
import { toString } from 'lodash';
@Injectable()
export class BarongService {
  constructor(
    @InjectRepository(Users, 'barongConnection')
    private readonly userRepository: Repository<Users>,
  ) {}

  async getAllUsers() {
    return await this.userRepository.find();
  }

  async getUserById(id: number) {
    return await this.userRepository.findOne({ where: { id: toString(id) } });
  }

  async getUserByUID(uid: string) {
    return await this.userRepository.findOne({ where: { uid: uid } });
  }

  getReferralUsers(select?: FindOptionsSelect<Users>) {
    return this.userRepository
      .createQueryBuilder('users')
      .where('users.referral_id IS NOT NULL')
      .select(['users.id', 'users.uid', 'users.email', 'users.referralId', 'users.createdAt'])
      .getMany();
  }
}
