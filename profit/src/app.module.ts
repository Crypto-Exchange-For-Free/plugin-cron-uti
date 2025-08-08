import { Module } from "@nestjs/common";
import { ScheduleModule } from "@nestjs/schedule";
import { ConfigModule } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { MongooseModule } from "@nestjs/mongoose";
import { Accounts } from "./shared/database/peatio_production/entities/Accounts";
import { Currencies } from "./shared/database/peatio_production/entities/Currencies";
import { Members } from "./shared/database/peatio_production/entities/Members";
import { TasksModule } from "./tasks/tasks.module";
import { Users } from "./shared/database/barong_production/entities/Users";
import { Deposits } from "./shared/database/peatio_production/entities/Deposits";
import { Withdraws } from "./shared/database/peatio_production/entities/Withdraws";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ScheduleModule.forRoot(),
    TasksModule,
    TypeOrmModule.forRoot({
      type: "mysql",
      host: process.env.MYSQL_ENV_HOST,
      port: Number(process.env.MYSQL_ENV_PORT) || 3306,
      username: process.env.MYSQL_ENV_USER,
      password: process.env.MYSQL_ENV_PASSWORD,
      synchronize: false,
      database: "barong_production",
      name: "barongConnection",
      entities: [Users],
      autoLoadEntities: true,
    }),
    TypeOrmModule.forRoot({
      type: "mysql",
      host: process.env.MYSQL_ENV_HOST,
      port: Number(process.env.MYSQL_ENV_PORT) || 3306,
      username: process.env.MYSQL_ENV_USER,
      password: process.env.MYSQL_ENV_PASSWORD,
      synchronize: false,
      database: "peatio_production",
      name: "peatioConnection",
      entities: [Members, Accounts, Currencies, Deposits, Withdraws],
      autoLoadEntities: true,
    }),
    MongooseModule.forRoot(process.env.MONGO_URI),
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
