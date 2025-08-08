import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { BotsWallet } from 'src/shared/database/bots_liquid/entities/BotsWallet';
import { Repository } from 'typeorm';

@Injectable()
export class BotsLiquidService {
  constructor(
    @InjectRepository(BotsWallet, 'botsLiquidConnection')
    private readonly botsWalletRepository: Repository<BotsWallet>,
  ) {}

  async run() {}
}
