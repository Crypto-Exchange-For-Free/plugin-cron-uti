import { CACHE_MANAGER, Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { validate } from 'class-validator';
import { toLower, toNumber, toString, get, toUpper, keyBy } from 'lodash';
import { Accounts } from 'src/shared/database/peatio_production/entities/Accounts';
import { Currencies } from 'src/shared/database/peatio_production/entities/Currencies';
import { Members } from 'src/shared/database/peatio_production/entities/Members';
import { FindOptionsSelect, In, Repository } from 'typeorm';
import { Orders } from '../database/peatio_production/entities/Orders';
import { Trades } from '../database/peatio_production/entities/Trades';
import { Deposits } from '../database/peatio_production/entities/Deposits';
import { Markets } from '../database/peatio_production/entities/Markets';
import { UTCDate } from '@date-fns/utc';
import { Cache } from 'cache-manager';
import { getCacheTTL } from '../utils/getCacheTTL';

@Injectable()
export class PeatioService {
  constructor(
    @Inject(CACHE_MANAGER)
    private cacheManager: Cache,
    @InjectRepository(Members, 'peatioConnection')
    private readonly membersRepository: Repository<Members>,
    @InjectRepository(Accounts, 'peatioConnection')
    private readonly accountsRepository: Repository<Accounts>,
    @InjectRepository(Currencies, 'peatioConnection')
    private readonly currenciesRepository: Repository<Currencies>,
    @InjectRepository(Orders, 'peatioConnection')
    private readonly ordersRepository: Repository<Orders>,
    @InjectRepository(Trades, 'peatioConnection')
    private readonly tradesRepository: Repository<Trades>,
    @InjectRepository(Deposits, 'peatioConnection')
    private readonly depositsRepository: Repository<Deposits>,
    @InjectRepository(Markets, 'peatioConnection')
    private readonly marketsRepository: Repository<Markets>,
  ) {}

  async getMemberIdByUid(uid: string): Promise<number> {
    if (!uid) {
      throw new Error('uid is invalid');
    }

    const member = await this.membersRepository.findOne({
      where: { uid: uid },
    });

    if (!member || toNumber(member.id) <= 0) {
      throw new Error(`uid: ${uid} - member is invalid`);
    }

    return toNumber(member.id);
  }

  async getMember(memberId: number) {
    if (!memberId) {
      throw new Error(`memberId: ${memberId} - is invalid`);
    }

    const member = await this.membersRepository.findOne({
      where: {
        id: toString(memberId),
      },
    });

    if (!member || toNumber(member.id) <= 0) {
      throw new Error(`member: ${JSON.stringify(member)} - member is invalid`);
    }

    return member;
  }

  async getAllMembers(select?: FindOptionsSelect<Members>) {
    return await this.membersRepository.find({
      select: select ?? ['id', 'uid', 'email'],
    });
  }

  async getBalance(memberId: number, currencyId: string) {
    if (!memberId) {
      throw new Error(`member_id: ${memberId} is invalid`);
    }

    const wallet = await this.accountsRepository.findOne({
      where: {
        memberId: toString(memberId),
        currencyId: toLower(currencyId),
      },
    });

    if (!wallet) {
      await this.generateWallet(memberId, currencyId);
      return 0;
    }

    return toNumber(wallet.balance);
  }

  async generateWallet(memberId: number, currencyId: string) {
    await this.getMember(memberId);
    await this.getCurrency(currencyId);

    const newWallet = new Accounts();
    newWallet.memberId = toString(memberId);
    newWallet.currencyId = currencyId;
    newWallet.balance = '0';
    newWallet.locked = '0';
    newWallet.createdAt = new UTCDate();
    newWallet.updatedAt = new UTCDate();

    const errors = await validate(newWallet);
    if (errors.length > 0) {
      throw new Error('generate_wallet is failed');
    }

    return await this.accountsRepository.save({ ...newWallet });
  }

  async getCurrency(currencyId: string) {
    if (!currencyId) {
      throw new Error(`${toUpper(currencyId)} is not-found`);
    }

    const currency = await this.currenciesRepository.findOne({
      where: { id: toLower(currencyId) },
    });

    if (!currency) {
      throw new Error(`${toUpper(currencyId)} is not-found`);
    }

    return currency;
  }

  async plusBalance(memberId: number, currencyId: string, amount: number) {
    if (!amount) {
      throw new Error('amount is invalid');
    }

    await this.getMember(memberId);
    await this.getCurrency(currencyId);
    await this.getBalance(memberId, currencyId);
    await this.accountsRepository.increment(
      { memberId: toString(memberId), currencyId: toLower(currencyId) },
      'balance',
      amount,
    );
    await this.accountsRepository.update(
      {
        memberId: toString(memberId),
        currencyId: toLower(currencyId),
      },
      { updatedAt: new UTCDate() },
    );
  }

  async getOrderById(id: string) {
    if (!id) {
      throw new Error('id is invalid');
    }

    return await this.ordersRepository.findOne({
      where: { id: id },
    });
  }

  async getOrders(props: { type?: string; fromDate?: Date; status?: number }) {
    const type: string | false = get(props, 'type', false);
    const fromDate: Date | false = get(props, 'fromDate', false);
    const status: number | false = get(props, 'status', false);

    if (type && fromDate && status) {
      return await this.ordersRepository.find({
        where: {
          type: type,
          state: status,
          updatedAt: fromDate,
        },
      });
    }

    return await this.ordersRepository.find();
  }

  async getOrdersByIds(ids: string[]) {
    return await this.ordersRepository
      .createQueryBuilder('orders')
      .where('orders.id IN (:...ids)', { ids })
      .getMany();
  }

  async getTrades(fromId: number, endId: number, limit: number) {
    return await this.tradesRepository
      .createQueryBuilder('trades')
      .where('trades.id >= :fromId AND trades.id <= :endId', { fromId, endId })
      .limit(limit)
      .select()
      .getMany();
  }

  async getLatestTrade() {
    return await this.tradesRepository.findOne({
      where: {},
      order: {
        id: 'DESC',
      },
      select: ['id'],
    });
  }

  // async getTotalAmountDeposits(
  //   memberId: string,
  //   currencyId: string,
  //   fromDate: Date,
  // ) {
  //   return await this.depositsRepository
  //     .createQueryBuilder('deposits')
  //     .where(
  //       'deposits.memberId = :memberId AND deposits.currencyId = :currencyId AND deposits.createdAt >= :fromDate AND deposits.aasmState IN (:aasmStates)',
  //       {
  //         memberId,
  //         currencyId: toLower(currencyId),
  //         fromDate: new UTCDate(fromDate),
  //         aasmStates: ['collected', 'skipped'],
  //       },
  //     )
  //     .select('SUM(deposits.amount)', 'total')
  //     .getRawOne();
  // }

  async getMarkets() {
    const cacheKey = 'GET_ALL_MARKETS_CACHE_KEY';
    let cached: Markets[] = await this.cacheManager.get(cacheKey);

    if (!cached) {
      cached = await this.marketsRepository.find();

      await this.cacheManager.set(cacheKey, cached, getCacheTTL(6));
    }

    return cached;
  }

  async getTradesFromDate(fromDate: Date) {
    const trades = await this.tradesRepository
      .createQueryBuilder('trades')
      .where('trades.createdAt >= :fromDate', {
        fromDate: new UTCDate(fromDate).toISOString(),
      })
      .orderBy('trades.id', 'DESC')
      .getMany();
    return trades;
  }

  async getDepositFromDate(fromDate: Date) {
    const deposits = await this.depositsRepository
      .createQueryBuilder('deposits')
      .where('deposits.createdAt >= :fromDate', {
        fromDate: new UTCDate(fromDate).toISOString(),
      })
      .orderBy('deposits.id', 'DESC')
      .getMany();
    return deposits;
  }
}
