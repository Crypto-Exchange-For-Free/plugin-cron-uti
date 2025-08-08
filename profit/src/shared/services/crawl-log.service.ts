import { Injectable, Logger } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import {
  CrawlLogSnapshot,
  CrawlLogDocument,
} from "../database/mongodb/crawl-log-snapshot.schema";

@Injectable()
export class CrawLogSnapshotService {
  private readonly logger = new Logger(CrawLogSnapshotService.name);

  constructor(
    @InjectModel(CrawlLogSnapshot.name)
    private readonly crawlLogSnapshotModel: Model<CrawlLogDocument>,
  ) {}

  async upsert(crawlLog: CrawlLogSnapshot) {
    await this.crawlLogSnapshotModel.updateOne(
      { jobType: crawlLog.jobType },
      crawlLog,
      { upsert: true },
    );
  }
}
