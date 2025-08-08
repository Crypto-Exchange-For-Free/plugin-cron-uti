import { Injectable, Logger } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import mongoose, { Model } from "mongoose";
import { generateSnapshotHash } from "../helpers/hash";
import {
  AccountSnapshot,
  AccountSnapshotDocument,
} from "../database/mongodb/account-snapshot.schema";

@Injectable()
export class AccountSnapshotsService {
  private readonly logger = new Logger(AccountSnapshotsService.name);

  constructor(
    @InjectModel(AccountSnapshot.name)
    private readonly accountSnapshotModel: Model<AccountSnapshotDocument>,
  ) {}

  /**
   * Save a snapshot if there's a change compared to the last snapshot
   * @param snapshot The new snapshot data
   */
  async saveIfChanged(snapshot: {
    memberId: string;
    currencyId: string;
    balance: mongoose.Types.Decimal128;
    locked: mongoose.Types.Decimal128;
  }): Promise<void> {
    const hash = generateSnapshotHash(snapshot);

    // Check the most recent snapshot for this member and currency
    const lastSnapshot = await this.accountSnapshotModel
      .findOne({ memberId: snapshot.memberId, currencyId: snapshot.currencyId })
      .sort({ snapshotAt: -1 });

    // Save only if the hash has changed
    if (!lastSnapshot || lastSnapshot.hash !== hash) {
      const newSnapshot = new this.accountSnapshotModel({
        ...snapshot,
        hash,
        snapshotAt: new Date(),
      });
      await newSnapshot.save();
      this.logger.log(
        `Snapshot saved for memberId=${snapshot.memberId}, currencyId=${snapshot.currencyId}`,
      );
    } else {
      this.logger.log(
        `No changes detected for memberId=${snapshot.memberId}, currencyId=${snapshot.currencyId}`,
      );
    }
  }
}
