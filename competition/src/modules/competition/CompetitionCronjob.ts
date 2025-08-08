import { splitToBatch } from '@/common/helpers/splitToBatch';
import throttleManager from '@/common/helpers/ThrottleManager';
import logger from '@/common/logger/logger';
import { Competitions } from '@/databases/mysql/competition_production/entities/Competitions';
import competitionService from '@/services/CompetitionService';

import { BaseWorker } from './workers/BaseWorker';
import { DepositWorker } from './workers/DepositWorker';
import { TradeWorker } from './workers/TradeWorker';
import { CronJob } from 'cron';

// Configuration constants
const CRON_TIME = '*/30 * * * *'; // Every 30 minutes
const BATCH_SIZE = 3;
// TIME_WAIT constant removed in favor of dynamic throttling
const RETRY_DELAY = 5000;
const MAX_RETRIES = 3;

export class CompetitionCronjob {
  private readonly workers: Record<string, BaseWorker>;
  private batches: Competitions[][];
  private readonly activeCompetitionProcesses: Map<string, string> = new Map();

  private readonly cronJob: CronJob<null, null>;
  constructor() {
    this.workers = {
      deposit: new DepositWorker(),
      trade: new TradeWorker(),
    };
    this.cronJob = new CronJob(CRON_TIME, this.run.bind(this));
  }

  async run() {
    try {
      logger.info('========= Starting cronjob =========');
      await this.initCompetitionActives();
      await this.createProcess();
      logger.info('========= End cronjob, Waiting  30 minutes =========');
    } catch (error) {
      logger.error(`Failed to run cronjob: ${error}`);
    }
  }
  public async startCronjobs(): Promise<void> {
    try {
      await this.run();
      this.cronJob.start();
    } catch (error) {
      logger.error(
        `Failed to start cronjobs: ${error instanceof Error ? error.message : String(error)}`,
      );
      throw error;
    }
  }

  private async initCompetitionActives(): Promise<void> {
    const competitions = await competitionService.getActiveCompetitions();
    logger.info(`Initialized with ${competitions.length} competitions`);

    const competitionsWithoutRunning = competitions.filter(
      (competition) => !this.activeCompetitionProcesses.has(competition.id),
    );

    const batches = splitToBatch(competitionsWithoutRunning, BATCH_SIZE);

    if (batches.length > 0) {
      logger.info(
        `Batches Competitions: ${batches.length}, with ${batches[0].length} competitions`,
      );
      this.batches = batches;
    } else {
      logger.info('No active competitions to process');
      this.batches = [];
    }
  }

  private async createProcess(): Promise<void> {
    for (let i = 0; i < this.batches.length; i++) {
      const batch = this.batches[i];

      // Sử dụng ThrottleManager để tính toán thời gian chờ
      if (i > 0) {
        const waitTime = throttleManager.calculateWaitTime(batch.length);
        logger.info(`Dynamic throttling: waiting ${waitTime}ms before processing next batch`);
        await new Promise((resolve) => setTimeout(resolve, waitTime));
      }

      const competitionIds = batch.map((process) => process.id).join(',');
      const batchId = `batch-${i}-${Date.now()}`;

      logger.info(
        `Competition ${competitionIds} is starting (batch ${i + 1}/${this.batches.length})`,
      );
      throttleManager.startTracking(batchId);

      if (this.batches[i + 1]) {
        logger.info(
          `Competition ${this.batches[i + 1]
            .map((process) => process.id)
            .join(',')} is waiting (batch ${i + 2}/${this.batches.length})`,
        );
      }

      await this.processBatch(batch);

      throttleManager.endTracking(batchId);
      logger.info(
        `Competition ${competitionIds} is finished (batch ${i + 1}/${this.batches.length})`,
      );

      // Hiển thị thống kê ThrottleManager sau mỗi batch
      const stats = throttleManager.getStats();
      logger.info(`Throttling stats: avg processing time: ${stats.avgProcessingTime}ms`);
    }
  }

  private async processBatch(competitions: Competitions[]): Promise<void> {
    const competitionProcesses = competitions.map((competition) => {
      const worker = this.getWorkerForType(competition.type);
      if (!worker) {
        logger.warn(`No suitable worker found for competition type: ${competition.type}`);
        return;
      }

      return this.processWithRetry(competition, worker);
    });

    await Promise.allSettled(competitionProcesses);
  }

  private getWorkerForType(type: string): BaseWorker | null {
    return this.workers[type] || null;
  }

  private async processWithRetry(
    competition: Competitions,
    worker: BaseWorker,
    retryCount = 0,
  ): Promise<void> {
    try {
      if (this.activeCompetitionProcesses.has(competition.id)) {
        logger.warn(`Competition ${competition.id} already running, skipping`);
        return;
      }

      const processId = `competition-${competition.id}`;
      this.activeCompetitionProcesses.set(competition.id, processId);

      logger.info(`Competition ${competition.id} is starting`);
      throttleManager.startTracking(processId);

      const usersRank = await worker.processCompetition(competition);

      const { endDate } = competition;
      const now = new Date();
      if (endDate.getTime() < now.getTime()) {
        logger.info(`Update is finished for competition ${competition.id} `);
        await worker.afterProccess(usersRank, competition);
      }

      this.activeCompetitionProcesses.delete(competition.id);
      throttleManager.endTracking(processId);
    } catch (error) {
      logger.error(
        `Failed to process competition ${competition.id}: ${
          error instanceof Error ? error.message : String(error)
        }`,
      );

      if (retryCount < MAX_RETRIES) {
        logger.info(
          `Retrying processing for competition ${competition.id} in ${
            RETRY_DELAY / 1000
          } seconds...`,
        );
        await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY));
        return this.processWithRetry(competition, worker, retryCount + 1);
      }

      throw error;
    }
  }
}
