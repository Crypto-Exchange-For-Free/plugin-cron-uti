import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Airdrop } from 'src/shared/database/gift_production/entities/Airdrop';
import { Repository } from 'typeorm';

@Injectable()
export class AirdropService {
  constructor(
    @InjectRepository(Airdrop, 'giftConnection')
    private readonly airdropRepository: Repository<Airdrop>,
  ) {}
}
