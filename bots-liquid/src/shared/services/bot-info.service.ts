import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Like, Repository } from 'typeorm';
import { BotsInfo } from '../database/bots_liquid/entities/BotsInfo';
import { PeatioService } from './peatio.service';

@Injectable()
export class BotsInfoService {
  constructor(
    @InjectRepository(BotsInfo, 'botsLiquidConnection') // Sử dụng 'walletConnection' ở đây
    private readonly botsInfoRepository: Repository<BotsInfo>,
    private readonly peatioService: PeatioService,
  ) {}

  async findAll(): Promise<BotsInfo[]> {
    return this.botsInfoRepository.find({
      order: {
        createdAt: 'DESC',
      },
    });
  }

  async findOne(id: number): Promise<BotsInfo | undefined> {
    return await this.botsInfoRepository.findOne({
      where: { botsId: String(id) },
    });
  }

  async findbyUid(uid: string): Promise<BotsInfo[] | undefined> {
    return await this.botsInfoRepository.find({
      where: {
        uid: Like(`%${uid}%`), // Use the correct syntax for the Like operator
      },
    });
  }

  async remove(id: number): Promise<void> {
    await this.botsInfoRepository.delete(id);
  }
}
