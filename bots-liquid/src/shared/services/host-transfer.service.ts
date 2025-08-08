import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BotsWallet } from '../database/bots_liquid/entities/BotsWallet';
import { HostTransfer } from '../database/bots_liquid/entities/HostTransfer';
import { toString } from 'lodash';
import { validate } from 'class-validator';

interface ICreateHostTransfer {
  amount: number;
  currency_id: string;
  action: 'send' | 'receive';
  hostId: number;
  botId: string;
}

@Injectable()
export class HostTransferService {
  constructor(
    @InjectRepository(HostTransfer, 'botsLiquidConnection') // Sử dụng 'walletConnection' ở đây
    private readonly hostTransferRepository: Repository<HostTransfer>,
  ) {}

  async create(data: ICreateHostTransfer) {
    const hostTransfer = new HostTransfer();
    hostTransfer.action = data.action;
    hostTransfer.amount = toString(data.amount);
    hostTransfer.currencyId = data.currency_id;
    hostTransfer.hostId = toString(data.hostId);
    hostTransfer.botId = data.botId;

    const errors = await validate(hostTransfer);

    if (errors.length > 0) {
      throw new Error(`Failed save host transfer: ${errors?.toString()}`);
    }

    return await this.hostTransferRepository.save({ ...hostTransfer });
  }
}
