import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { toNumber, toString } from 'lodash';
import NP, { minus, plus } from 'number-precision';
import { TelegramService } from 'src/services/telegram.service';
import { BarongService } from 'src/shared/services/barong.service';
import { BotsWalletService } from 'src/shared/services/bots-wallet.service';
import { HostTransferService } from 'src/shared/services/host-transfer.service';
import { PeatioService } from 'src/shared/services/peatio.service';

NP.enableBoundaryChecking(false);

@Injectable()
export class TasksService {
  private readonly logger = new Logger(TasksService.name);

  constructor(
    private readonly barongService: BarongService,
    private readonly peatioService: PeatioService,
    private readonly botsWalletService: BotsWalletService,
    private readonly hostTransferService: HostTransferService,
    private readonly telegramService: TelegramService,
  ) {}

  private getFormattedDate(): string {
    const date = new Date();

    const day = date.getDate();
    const month = date.getMonth() + 1;
    const year = date.getFullYear();

    return `${day}/${month}/${year}`;
  }

  private async generateReportMessage(botsWallets): Promise<string> {
    // Construct the report message using the provided template
    const reportMessage = `
[-- This is an automated message --]
${
  process.env.ENV === 'dev' &&
  '🚨 [-- Phuoc Huynh is testing with data from local environment, no production! --]'
}
[-- Database Host: ${process.env.MYSQL_ENV_HOST || ''} --]
🤖 *Bots Liquid Tracking Report*

Date and Time: ${this.getFormattedDate()}

*Scan Result:*
- Called scan bots liquid tracking
- Host UID: ${process.env.BOTS_LIQUID_HOST_UID || ''}

*Bots Wallets Information:*
${botsWallets
  .map((wallet) => {
    const { currencyId, liquid, action, transferDetails } = wallet;
    return `- *${currencyId?.toUpperCase()}*\n  - Liquid: ${liquid}\n  - Action: ${action}\n`;
  })
  .join('\n')}

🏁 *Completed to bots liquid tracking*

⭐⭐⭐⭐ *${this.getFormattedDate()}* ⭐⭐⭐⭐
`;

    return reportMessage;
  }

  // “At 00:00.”
  // 0 0 * * *
  @Cron('0 0 * * *')
  async handleScanTradesTracking() {
    this.logger.debug('🤖 Called scan bots liquid tracking');
    const host_uid = process.env.BOTS_LIQUID_HOST_UID || '';

    if (!host_uid) {
      this.logger.debug('❌ Host uid is not found');
      return;
    }

    // get host member
    const hostMemberId = await this.peatioService.getMemberIdByUid(host_uid);

    // get all bots wallets is active
    const botsWallets = await this.botsWalletService.findAllBotsWallet(true);

    const botsWalletsReport = [];

    for (let i = 0; i < botsWallets.length; i++) {
      const { botsId, currencyId, initTotal } = botsWallets[i];
      const botAccount = await this.peatioService.getAccount(
        botsId,
        currencyId,
      );

      if (!botAccount) {
        this.logger.error(
          `❌ botAccount ${botsId} - ${currencyId} is not found, skipped. 
          MYSQL ⭐ SELECT * FROM peatio_production.accounts WHERE member_id = ${botsId} AND currency_id = ${currencyId}
          `,
        );
        continue;
      }

      const { balance: currentBalance, locked: currentLocked } = botAccount;

      if (!toNumber(currentBalance)) {
        this.logger.error(
          `❌ currentBalance ${botsId} - ${currencyId} is not found, skipped. 
          MYSQL ⭐ SELECT * FROM peatio_production.accounts WHERE member_id = ${botsId} AND currency_id = ${currencyId}
          `,
        );
        continue;
      }

      const liquid =
        toNumber(
          minus(plus(currentBalance, currentLocked), toNumber(initTotal)),
        ) || 0;

      this.logger.debug(`✅ currencyId: ${currencyId} - liquid: ${liquid}`);

      if (toNumber(liquid.toFixed(5)) === 0) {
        this.logger.debug(`✅ Skipped: ${currencyId} Liquid is ${liquid}`);
        continue;
      }

      try {
        if (liquid > 0) {
          // increase host balance balance
          await this.peatioService.decreaseBalance(
            toNumber(botsId),
            currencyId,
            liquid,
          );
          await this.peatioService.increaseBalance(
            hostMemberId,
            currencyId,
            liquid,
          );
          await this.hostTransferService.create({
            hostId: hostMemberId,
            botId: botsId,
            amount: liquid,
            currency_id: currencyId,
            action: 'receive',
          });
        } else if (liquid < 0) {
          const hostAccount = await this.peatioService.getBalance(
            hostMemberId,
            currencyId,
          );
          const absLiquid = Math.abs(liquid);
  
          if (!hostAccount) {
            this.logger.error(
              `❌ hostAccount balance is ${hostAccount} ${currencyId}, generated new host account.`,
            );
            this.logger.verbose(
              `MYSQL ⭐ SELECT * FROM peatio_production.accounts WHERE member_id = ${hostMemberId} AND currency_id = ${currencyId}`,
            );
          }
  
          await this.peatioService.decreaseBalance(
            hostMemberId,
            currencyId,
            absLiquid,
            true,
          );
          await this.peatioService.increaseBalance(
            toNumber(botsId),
            currencyId,
            absLiquid,
          );
          await this.hostTransferService.create({
            hostId: hostMemberId,
            botId: botsId,
            amount: absLiquid,
            currency_id: currencyId,
            action: 'send',
          });
        } else {
          this.logger.debug(`✅ ${currencyId} Liquid is 0`);
        }
  
        if (liquid !== 0) {
          botsWalletsReport.push({
            currencyId,
            liquid,
            action:
              liquid > 0
                ? '[Increased] Host Balance' + ` (+${liquid} ${currencyId?.toUpperCase()})`
                : '[Decreased] Host Balance' + ` (-${liquid} ${currencyId?.toUpperCase()})`,
          });
        }
      } catch (error) {
        botsWalletsReport.push({
          currencyId,
          liquid,
          action: '❌ Error: ' + toString(error)?.substring(0, 100),
        });
      }
    }

    const reportMessage = await this.generateReportMessage(botsWalletsReport);

    await this.telegramService.sendMessage(reportMessage, 'Markdown');

    this.logger.debug('🏁 Completed to bots liquid tracking');
    this.logger.debug(`⭐⭐⭐⭐ ${new Date().toLocaleDateString()} ⭐⭐⭐⭐`);
  }
}
