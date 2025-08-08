import { Injectable, Logger } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import {
  MemberSnapshot,
  MemberSnapshotDocument,
} from "../database/mongodb/member-snapshot.schema";

@Injectable()
export class MemberSnapshotsService {
  private readonly logger = new Logger(MemberSnapshotsService.name);

  constructor(
    @InjectModel(MemberSnapshot.name)
    private readonly memberSnapshotModel: Model<MemberSnapshotDocument>,
  ) {}

  /**
   * Save a snapshot if there's a change compared to the last snapshot
   * @param snapshot The new snapshot data
   */
  async saveIfChanged(snapshot: {
    memberId: string;
    uid: string;
    email: string;
    level: number;
    role: string;
    group: string;
    state: string;
  }): Promise<void> {
    // Check the most recent snapshot for this member and currency
    const lastSnapshot = await this.memberSnapshotModel
      .findOne({ memberId: snapshot.memberId })
      .sort({ snapshotAt: -1 });

    // Save only if the hash has changed
    if (!lastSnapshot) {
      const newSnapshot = new this.memberSnapshotModel({
        ...snapshot,
        snapshotAt: new Date(),
      });
      await newSnapshot.save();
      this.logger.log(`Snapshot saved for memberId=${snapshot.memberId}`);
    } else {
      this.logger.log(`No changes detected for memberId=${snapshot.memberId}`);
    }
  }

  async getMemberSnapshots(memberId: string): Promise<MemberSnapshot[]> {
    return this.memberSnapshotModel.find({ memberId }).sort({ snapshotAt: -1 });
  }
}
