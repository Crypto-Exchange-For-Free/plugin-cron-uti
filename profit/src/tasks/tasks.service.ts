import { Injectable, Logger } from "@nestjs/common";
import { DepositsService } from "../shared/services/deposits.service";
import { DepositSnapshotsService } from "../shared/services/deposit-snapshot.service";
import { toNumber } from "lodash";
import { sleep } from "../shared/helpers/utils";
import { WithdrawsService } from "src/shared/services/withdraws.service";
import { WithdrawSnapshotsService } from "src/shared/services/withdraw-snapshot.service";
import { CrawLogSnapshotService } from "src/shared/services/crawl-log.service";

@Injectable()
export class TasksService {
  private readonly logger = new Logger(TasksService.name);

  constructor(
    private readonly crawlLogService: CrawLogSnapshotService,
    private readonly depositsService: DepositsService,
    private readonly depositSnapshotsService: DepositSnapshotsService,
    private readonly withdrawsService: WithdrawsService,
    private readonly withdrawSnapshotsService: WithdrawSnapshotsService,
  ) {
    this.scanDeposits();
    this.scanWithdrawals();
  }

  async scanDeposits() {
    await this.crawlLogService.upsert({
      jobType: "deposit",
      lastUpdatedTime: new Date(),
      status: "running",
    });

    const latestDepositSnapshot =
      await this.depositSnapshotsService.getLatestDepositSnapshot();

    const latestDepositId =
      latestDepositSnapshot.length > 0
        ? toNumber(latestDepositSnapshot[0].depositId)
        : 0;
    const deposits = await this.depositsService.getDepositsFromId(
      latestDepositId.toString(),
      500,
    );

    this.logger.log(`Fetched ${deposits.length} deposits`);

    await this.depositSnapshotsService.insertMany(deposits);

    await sleep(deposits.length > 0 ? 1000 : 10000);

    return this.scanDeposits();
  }

  async scanWithdrawals() {
    await this.crawlLogService.upsert({
      jobType: "withdraw",
      lastUpdatedTime: new Date(),
      status: "running",
    });

    const latestWithdrawSnapshot =
      await this.withdrawSnapshotsService.getLatestWithdrawSnapshot();

    const latestWithdrawId =
      latestWithdrawSnapshot.length > 0
        ? toNumber(latestWithdrawSnapshot[0].withdrawId)
        : 0;
    const withdraws = await this.withdrawsService.getWithdrawsFromId(
      latestWithdrawId.toString(),
      50,
    );

    this.logger.log(`Fetched ${withdraws.length} withdraws`);

    await this.withdrawSnapshotsService.insertMany(withdraws);

    await sleep(withdraws.length > 0 ? 1000 : 10000);

    return this.scanWithdrawals();
  }
}
