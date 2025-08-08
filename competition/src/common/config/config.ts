import dotenv from 'dotenv';
import { DataSourceOptions } from 'typeorm';

import { ENV } from './env.type';

dotenv.config();
class ConfigService {
  getEnv(key: keyof ENV): string {
    if (!process.env[key]) {
      throw new Error(key + ' environment variable does not set');
    }
    return process.env[key]!;
  }
  get siteName(): string | undefined {
    return process.env.SITE_NAME;
  }
  get siteUrl(): string | undefined {
    return process.env.SITE_URL;
  }

  get teleBotToken(): string | undefined {
    return process.env.TELE_BOT_TOKEN;
  }
  get teleGroupId(): string | undefined {
    return process.env.TELE_GROUP_ID;
  }
  get discordBotToken(): string | undefined {
    return process.env.DISCORD_BOT_TOKEN;
  }

  get discordGuildId(): string | undefined {
    return process.env.DISCORD_GUILD_ID;
  }

  get currentBalance(): string | undefined {
    return process.env.CURRENT_BALANCE;
  }

  get tokenName(): string | undefined {
    return process.env.TOKEN_NAME;
  }

  get dailyGainer(): string | undefined {
    return process.env.DAILY_GAINER;
  }

  get xUsername(): string | undefined {
    return process.env.X_USER_NAME;
  }

  get ownerId(): string | undefined {
    return process.env.OWNER_ID;
  }
  get xAppKey(): string | undefined {
    return process.env.APP_KEY;
  }
  get xAppSecret(): string | undefined {
    return process.env.APP_SECRET;
  }

  get xAccessToken(): string | undefined {
    return process.env.ACCESS_TOKEN;
  }
  get xAccessSecret(): string | undefined {
    return process.env.ACCESS_SECRET;
  }

  get apiURL(): string | undefined {
    return process.env.API_URL;
  }
  get channelID(): string | undefined {
    return process.env.DISCORD_CHANNEL_ID;
  }
  get messageThreadID(): string | undefined {
    return process.env.MESSAGE_THREAD_ID;
  }
  get nodeEnv(): string | undefined {
    return process.env.NODE_ENV;
  }
  get portServer(): string | undefined {
    return process.env.PORT;
  }
  get hostServer(): string | undefined {
    return process.env.HOST;
  }
  get contextPath(): string | undefined {
    return process.env.CONTEXT_PATH;
  }

  get discordDailyChannelId(): string | undefined {
    return process.env.DISCORD_CHANNEL_DAILY_ID;
  }

  get discordNewListingChannelId(): string | undefined {
    return process.env.DISCORD_CHANNEL_NEWLISTING_ID;
  }

  get teleThreadAnnouncementId(): string | undefined {
    return process.env.TELE_THREAD_ANNOUNCEMENT_ID;
  }

  get teleThreadDailyId(): string | undefined {
    return process.env.TELE_THREAD_DAILY_ID;
  }

  get mysqlConfig(): DataSourceOptions {
    return {
      host: this.getEnv('MYSQL_ENV_HOST'),
      port: Number.parseInt(this.getEnv('MYSQL_ENV_PORT')),
      username: this.getEnv('MYSQL_ENV_USER'),
      password: this.getEnv('MYSQL_ENV_PASSWORD'),
      type: 'mysql',
      logging: false,
    };
  }
}
const config = new ConfigService();
export default config;
