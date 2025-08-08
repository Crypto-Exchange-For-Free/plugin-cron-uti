import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Gift } from 'src/shared/database/gift_production/entities/Gift';
import { Repository } from 'typeorm';

@Injectable()
export class GiftService {
  constructor(
    @InjectRepository(Gift, 'giftConnection')
    private readonly giftRepository: Repository<Gift>,
  ) {}

  async getAllGifts() {
    return await this.giftRepository
      .createQueryBuilder('gift')
      .leftJoinAndSelect('gift.airdrop', 'airdrop')
      .leftJoinAndSelect('gift.task', 'task')
      .getMany();
  }
}
