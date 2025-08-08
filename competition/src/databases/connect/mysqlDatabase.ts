import path from 'node:path';
import { DataSource, DataSourceOptions } from 'typeorm';

import { Schema } from '@/common/enum/Schema';
import logger from '@/common/logger/logger';
import { CompetitionSubscriber } from '@/modules/competition/CompetitionSubscriber';

import config from '../../common/config/config';
import {
  BarongEntities,
  CompetitionEntities,
  PeatioEntities,
  ProfitEntities,
} from '../mysql/entities';

class MysqlDatabase {
  connections: Array<{ nameSchema: string; dataSource: DataSource }> = [];

  initConnection(
    database: string,
    entities: any[],
    subscribers?: any[],
    options?: Partial<DataSourceOptions>,
  ) {
    logger.info(`Initializing connection to ${database}`);
    try {
      return {
        nameSchema: database,
        dataSource: new DataSource({
          ...config.mysqlConfig,
          database,
          entities,
          subscribers,
          ...options,
        } as DataSourceOptions),
      };
    } catch (error) {
      logger.error(`Failed to initialize connection to ${database}: ${error}`);
      throw error;
    }
  }

  competitionConnection = this.initConnection(
    'competition_production',
    CompetitionEntities,
    [CompetitionSubscriber],
    {
      logging: process.env.NODE_ENV === 'development',
    },
  );

  peatioConnection = this.initConnection(Schema.PEATIO_PRODUCTION, PeatioEntities);
  barongConnection = this.initConnection(Schema.BARONG_PRODUCTION, BarongEntities);
  profitConnection = this.initConnection(Schema.PROFIT_PRODUCTION, ProfitEntities);

  get competitionDataSource() {
    return this.competitionConnection.dataSource;
  }

  get peatioDataSource() {
    return this.peatioConnection.dataSource;
  }

  get barongDataSource() {
    return this.barongConnection.dataSource;
  }

  get profitDataSource() {
    return this.profitConnection.dataSource;
  }

  constructor() {
    this.connections = [
      this.competitionConnection,
      this.peatioConnection,
      this.barongConnection,
      this.profitConnection,
    ];
  }

  async _initialDatabase(dataSource: DataSource, nameSchema: string) {
    try {
      await dataSource.initialize();
      logger.info(`Connect to ${nameSchema} Successfully!`);
    } catch (error) {
      logger.error(`Can't connect to  ${nameSchema} Error: ${error}`);
      throw error;
    }
  }

  async _disconnect(dataSource: DataSource, nameSchema: string) {
    try {
      await dataSource.destroy();
      logger.info(`Destroy to ${nameSchema} Successfully!`);
    } catch (error) {
      logger.error(`Can't Destroy to  ${nameSchema} Error: ${error}`);
      process.exit(1);
    }
  }

  async connect(): Promise<void> {
    logger.info('========= Starting connect to databases =========');
    await Promise.all(
      this.connections.map(({ dataSource, nameSchema }) =>
        this._initialDatabase(dataSource, nameSchema),
      ),
    );
    logger.info('========= End connect to databases =========');
  }

  async disconnectAll(): Promise<void> {
    await Promise.all(
      this.connections.map(({ dataSource, nameSchema }) =>
        this._disconnect(dataSource, nameSchema),
      ),
    );
  }
}

const mysqlDatabase = new MysqlDatabase();

export default mysqlDatabase;
