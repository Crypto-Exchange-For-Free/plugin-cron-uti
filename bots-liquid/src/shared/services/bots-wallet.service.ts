import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BotsWallet } from '../database/bots_liquid/entities/BotsWallet';

@Injectable()
export class BotsWalletService {
  constructor(
    @InjectRepository(BotsWallet, 'botsLiquidConnection') // Sử dụng 'walletConnection' ở đây
    private readonly botsWalletRepository: Repository<BotsWallet>,
  ) {}

  async findAllBotsWallet(isActive = true): Promise<BotsWallet[]> {
    return this.botsWalletRepository.find({
      where: { active: isActive ? 1 : 0 },
    });
  }
}
