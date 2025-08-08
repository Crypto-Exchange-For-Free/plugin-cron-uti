import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { BarongService } from 'src/shared/services/barong.service';
import { PeatioService } from 'src/shared/services/peatio.service';
import { PresaleService } from '../shared/services/presale.service';
import { randomStringGenerator } from '@nestjs/common/utils/random-string-generator.util';
import { divide, toNumber } from 'lodash';
import { minus, times, enableBoundaryChecking } from 'number-precision';

enableBoundaryChecking(false);
@Injectable()
export class TasksService {
  private readonly logger = new Logger(TasksService.name);

  constructor(
    private readonly barongService: BarongService,
    private readonly peatioService: PeatioService,
    private readonly preSaleService: PresaleService,
  ) {
    this.botsBuy();
    this.updateStats();
  }

  // Cron job every 5 minutes
  @Cron('*/5 * * * *')
  async botsBuy() {
    const botsConfig = await this.preSaleService.getActiveBotsConfig();
    const currenciesPrices = await this.peatioService.getCurrencyPrices();
    const projects = await this.preSaleService.getProjects();
    const activeProjects = projects.filter(
      (project) => project.status === 'active',
    );

    for (const activeProject of activeProjects) {
      const botConfig = botsConfig.find(
        (config) => config.projectId === activeProject.projectId,
      );

      if (!botConfig) {
        this.logger.error(
          `Bot config not found for project ${activeProject.projectId}`,
        );
        continue;
      }

      const { numberBots = 0, maxUsdt } = botConfig;

      // Fetch totalSold to check if project is sold out
      const { totalSold = 0 } =
        (await this.preSaleService.totalSold(activeProject.projectId)) || {};

      if (
        toNumber(totalSold) > 0 &&
        toNumber(activeProject.totalSupply) &&
        toNumber(totalSold) >= toNumber(activeProject.totalSupply)
      ) {
        this.logger.warn(`Project ${activeProject.projectId} is sold out.`);
        continue;
      }

      if (activeProject.paymentMethods.length === 0) {
        this.logger.error(
          `No payment methods found for project ${activeProject.projectId}`,
        );
        continue;
      }

      // Iterate based on numberBots
      for (let i = 0; i < numberBots; i++) {
        const randomUSDT = Math.floor(Math.random() * toNumber(maxUsdt)) + 1;
        const randomPaymentMethod =
          activeProject.paymentMethods[
            Math.floor(Math.random() * activeProject.paymentMethods.length)
          ];
        const currencyPrice =
          currenciesPrices[randomPaymentMethod.paymentToken]?.price || 0;

        if (!currencyPrice) {
          this.logger.error(
            `Currency price not found for token ${randomPaymentMethod.paymentToken}`,
          );
          continue;
        }

        const paymentAmount = times(randomUSDT, currencyPrice);
        const randomUID = `AA${randomStringGenerator().toUpperCase().slice(0, 8)}`;
        const tokenAmount = this.preSaleService.getReceivedTokens({
          amount: randomUSDT,
          pricePerToken: activeProject.pricePerToken,
          priceOfCurrency: currencyPrice,
        });

        const { bonus, totalReceived, bonusDetails } =
          await this.preSaleService.calculateBonusForAmount(
            activeProject.projectId,
            tokenAmount,
          );

        await this.preSaleService.saveTransaction({
          projectId: activeProject.projectId,
          methodId: randomPaymentMethod.methodId,
          memberId: '0',
          userId: randomUID,
          paymentDetails: randomPaymentMethod,
          bonusDetails: bonusDetails,
          amount: tokenAmount.toString(),
          bonusReceived: bonus.toString(),
          totalTokensReceived: totalReceived.toString(),
          purchaseAmount: paymentAmount.toString(),
          status: 'completed',
          isBot: 1,
        });

        this.logger.log(
          `Bot ${randomUID} bought ${totalReceived} tokens for project ${activeProject.projectId}`,
        );
      }
    }
  }

  @Cron('*/5 * * * *')
  async updateStats() {
    const projects = await this.preSaleService.getProjects();
    const activeProjects = projects.filter(
      (project) => project.status === 'active',
    );

    for (const project of activeProjects) {
      const countedParticipants =
        await this.preSaleService.getTotalParticipations(project.projectId);
      const totalSold = await this.preSaleService.totalSold(project.projectId);

      this.logger.log(
        `Counted ${countedParticipants} participants for project ${project.projectId}`,
      );
      this.logger.log(
        `Total sold for project ${project.projectId}: ${totalSold.totalSold}`,
      );

      await this.preSaleService.updateProjectStatistics(project.projectId, {
        totalParticipants: countedParticipants,
        totalInvested: totalSold?.totalSold ?? '0',
        remainingTokens: minus(
          project.totalSupply,
          totalSold?.totalSold || 0,
        ).toString(),
      });
    }

    this.logger.log('Participation counts updated');
  }
}
