import { Injectable, Logger } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import {
  DepositSnapshot,
  DepositSnapshotDocument,
} from "../database/mongodb/deposit-snapshot.schema";
import { Deposits } from "../database/peatio_production/entities/Deposits";
import { toNumber } from "lodash";

@Injectable()
export class DepositSnapshotsService {
  private readonly logger = new Logger(DepositSnapshotsService.name);

  constructor(
    @InjectModel(DepositSnapshot.name)
    private readonly depositSnapshotModel: Model<DepositSnapshotDocument>,
  ) {}

  async insertMany(deposits: Deposits[]) {
    const depositSnapshots = deposits.map((deposit) => {
      return {
        depositId: toNumber(deposit.id),
        memberId: toNumber(deposit.memberId),
        currencyId: deposit.currencyId,
        amount: toNumber(deposit.amount),
        fee: toNumber(deposit.fee),
        txid: deposit.txid,
        aasmState: deposit.aasmState,
        createdAt: deposit.createdAt,
        updatedAt: deposit.updatedAt,
        snapshotAt: new Date(),
      };
    });

    await this.depositSnapshotModel.insertMany(depositSnapshots);
  }

  async save(deposit: Deposits) {
    const depositSnapshot = new this.depositSnapshotModel({
      memberId: deposit.memberId,
      currencyId: deposit.currencyId,
      amount: deposit.amount,
      fee: deposit.fee,
      txid: deposit.txid,
      createdAt: deposit.createdAt,
      updatedAt: deposit.updatedAt,
    });

    await depositSnapshot.save();
  }

  async getLatestDepositSnapshot() {
    return this.depositSnapshotModel.find().sort({ depositId: -1 }).limit(1);
  }

  async countDepositSnapshots() {
    return this.depositSnapshotModel.countDocuments();
  }
}
