import { Injectable, Logger } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { toNumber } from "lodash";
import {
  WithdrawSnapshot,
  WithdrawSnapshotDocument,
} from "../database/mongodb/withdraw-snapshot.schema";
import { Withdraws } from "../database/peatio_production/entities/Withdraws";

@Injectable()
export class WithdrawSnapshotsService {
  private readonly logger = new Logger(WithdrawSnapshotsService.name);

  constructor(
    @InjectModel(WithdrawSnapshot.name)
    private readonly withdrawSnapshotModel: Model<WithdrawSnapshotDocument>,
  ) {}

  async insertMany(withdraws: Withdraws[]) {
    const withdrawSnapshots: WithdrawSnapshot[] = withdraws.map((withdraw) => {
      return {
        withdrawId: toNumber(withdraw.id),
        memberId: toNumber(withdraw.memberId),
        currencyId: withdraw.currencyId,
        amount: toNumber(withdraw.amount),
        fee: toNumber(withdraw.fee),
        txid: withdraw.txid,
        aasmState: withdraw.aasmState,
        createdAt: withdraw.createdAt,
        updatedAt: withdraw.updatedAt,
        sum: toNumber(withdraw.sum),
        tid: withdraw.tid,
        rid: withdraw.rid,
        type: withdraw.type,
        snapshotAt: new Date(),
      };
    });

    await this.withdrawSnapshotModel.insertMany(withdrawSnapshots);
  }

  async save(withdraw: Withdraws) {
    const withdrawSnapshot = new this.withdrawSnapshotModel({
      memberId: withdraw.memberId,
      currencyId: withdraw.currencyId,
      amount: withdraw.amount,
      fee: withdraw.fee,
      txid: withdraw.txid,
      createdAt: withdraw.createdAt,
      updatedAt: withdraw.updatedAt,
    });

    await withdrawSnapshot.save();
  }

  async getLatestWithdrawSnapshot() {
    return this.withdrawSnapshotModel.find().sort({ withdrawId: -1 }).limit(1);
  }

  async countWithdrawSnapshots() {
    return this.withdrawSnapshotModel.countDocuments();
  }
}
