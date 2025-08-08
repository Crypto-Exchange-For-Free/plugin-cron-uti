import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Users } from "src/shared/database/barong_production/entities/Users";
import { Accounts } from "src/shared/database/peatio_production/entities/Accounts";
import { Currencies } from "src/shared/database/peatio_production/entities/Currencies";
import { Members } from "src/shared/database/peatio_production/entities/Members";
import { Orders } from "src/shared/database/peatio_production/entities/Orders";
import { BarongService } from "src/shared/services/barong.service";
import { PeatioService } from "src/shared/services/peatio.service";
import { TasksService } from "./tasks.service";
import { MongooseModule } from "@nestjs/mongoose";
import {
  AccountSnapshot,
  AccountSnapshotSchema,
} from "src/shared/database/mongodb/account-snapshot.schema";
import { AccountSnapshotsService } from "src/shared/services/account-snapshot.service";
import {
  MemberSnapshot,
  MemberSnapshotSchema,
} from "src/shared/database/mongodb/member-snapshot.schema";
import { Deposits } from "../shared/database/peatio_production/entities/Deposits";
import { DepositsService } from "../shared/services/deposits.service";
import { DepositSnapshotsService } from "../shared/services/deposit-snapshot.service";
import {
  DepositSnapshot,
  DepositSnapshotSchema,
} from "../shared/database/mongodb/deposit-snapshot.schema";
import { Withdraws } from "src/shared/database/peatio_production/entities/Withdraws";
import { WithdrawsService } from "src/shared/services/withdraws.service";
import {
  WithdrawSnapshot,
  WithdrawSnapshotSchema,
} from "src/shared/database/mongodb/withdraw-snapshot.schema";
import { WithdrawSnapshotsService } from "src/shared/services/withdraw-snapshot.service";
import {
  CrawlLogSnapshot,
  CrawlLogSnapshotSchema,
} from "src/shared/database/mongodb/crawl-log-snapshot.schema";
import { CrawLogSnapshotService } from "src/shared/services/crawl-log.service";

@Module({
  imports: [
    TypeOrmModule.forFeature([Users], "barongConnection"),
    TypeOrmModule.forFeature(
      [Members, Currencies, Orders, Currencies, Accounts, Deposits, Withdraws],
      "peatioConnection",
    ),
    MongooseModule.forFeature([
      { name: CrawlLogSnapshot.name, schema: CrawlLogSnapshotSchema },
      { name: AccountSnapshot.name, schema: AccountSnapshotSchema },
      { name: MemberSnapshot.name, schema: MemberSnapshotSchema },
      { name: DepositSnapshot.name, schema: DepositSnapshotSchema },
      { name: WithdrawSnapshot.name, schema: WithdrawSnapshotSchema },
    ]),
  ],
  providers: [
    TasksService,
    PeatioService,
    BarongService,
    AccountSnapshotsService,
    DepositsService,
    DepositSnapshotsService,
    WithdrawsService,
    WithdrawSnapshotsService,
    CrawLogSnapshotService,
  ],
})
export class TasksModule {}
