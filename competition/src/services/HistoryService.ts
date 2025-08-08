import logger from '@/common/logger/logger';
import { History } from '@/databases/mysql/competition_production/entities/History';

class HistoryService {
  async save(competition: History[]) {
    try {
      return await History.save(competition);
    } catch (error) {
      logger.error(`Failed to save earn competitions: ${error}`);
      throw error;
    }
  }
}

const historyService = new HistoryService();
export default historyService;
