import logger from '../logger/logger';

interface ProcessStats {
  startTime: number;
  endTime?: number;
  duration?: number;
}

/**
 * ThrottleManager quản lý việc điều tiết xử lý dựa trên tình trạng hệ thống
 * Theo dõi thời gian xử lý và điều chỉnh thời gian chờ giữa các batch
 */
export class ThrottleManager {
  private processingHistory: Map<string, ProcessStats> = new Map();
  private recentCompletions: number[] = []; // Lưu trữ thời gian xử lý gần đây
  private activeProcessesCount = 0;
  private readonly historyLimit = 20; // Giới hạn số lượng mục trong lịch sử

  private baseWaitTime: number;
  private minWaitTime: number;
  private maxWaitTime: number;

  /**
   * Khởi tạo ThrottleManager
   * @param baseWaitTime Thời gian chờ cơ bản (ms)
   * @param minWaitTime Thời gian chờ tối thiểu (ms)
   * @param maxWaitTime Thời gian chờ tối đa (ms)
   */
  constructor(baseWaitTime = 5000, minWaitTime = 1000, maxWaitTime = 15_000) {
    this.baseWaitTime = baseWaitTime;
    this.minWaitTime = minWaitTime;
    this.maxWaitTime = maxWaitTime;

    logger.info(
      `ThrottleManager initialized with base wait time: ${baseWaitTime}ms, ` +
        `min: ${minWaitTime}ms, max: ${maxWaitTime}ms`,
    );
  }

  /**
   * Bắt đầu theo dõi một tiến trình mới
   * @param id ID duy nhất của tiến trình
   */
  startTracking(id: string): void {
    this.activeProcessesCount++;
    this.processingHistory.set(id, {
      startTime: performance.now(),
    });

    logger.debug(`Started tracking process ${id}, active processes: ${this.activeProcessesCount}`);
  }

  /**
   * Kết thúc theo dõi một tiến trình
   * @param id ID của tiến trình
   */
  endTracking(id: string): void {
    const process = this.processingHistory.get(id);
    logger.debug(`Ending tracking process ${id}`);
    if (!process) {
      return;
    }

    this.activeProcessesCount = Math.max(0, this.activeProcessesCount - 1);

    const endTime = performance.now();
    const duration = endTime - process.startTime;

    process.endTime = endTime;
    process.duration = duration;

    // Lưu vào lịch sử thời gian xử lý gần đây
    this.recentCompletions.push(duration);
    if (this.recentCompletions.length > this.historyLimit) {
      this.recentCompletions.shift();
    }

    logger.debug(
      `Completed tracking process ${id}, duration: ${duration.toFixed(2)}ms, ` +
        `active processes: ${this.activeProcessesCount}`,
    );
  }

  /**
   * Tính toán thời gian chờ dựa trên tình trạng hệ thống hiện tại
   * @param batchSize Kích thước của batch tiếp theo
   * @returns Thời gian chờ được đề xuất (ms)
   */
  calculateWaitTime(batchSize: number): number {
    // Nếu không có dữ liệu, sử dụng thời gian cơ bản
    if (this.recentCompletions.length === 0) {
      return this.baseWaitTime;
    }

    // Tính toán thời gian xử lý trung bình
    const avgProcessingTime =
      this.recentCompletions.reduce((sum, time) => sum + time, 0) / this.recentCompletions.length;

    // Hệ số tải: tỷ lệ giữa số tiến trình đang chạy và thời gian xử lý trung bình
    const loadFactor = (this.activeProcessesCount + 1) * (avgProcessingTime / 1000);

    // Điều chỉnh thời gian chờ dựa trên hệ số tải và kích thước batch
    let waitTime = this.baseWaitTime * (1 + loadFactor * 0.2) * (batchSize / 5);

    // Đảm bảo trong giới hạn min/max
    waitTime = Math.max(this.minWaitTime, Math.min(this.maxWaitTime, waitTime));

    logger.debug(
      `Calculated wait time: ${waitTime.toFixed(2)}ms, ` +
        `avg processing: ${avgProcessingTime.toFixed(2)}ms, ` +
        `active processes: ${this.activeProcessesCount}, ` +
        `batch size: ${batchSize}`,
    );

    return Math.round(waitTime);
  }

  /**
   * Lấy số lượng tiến trình đang hoạt động
   */
  getActiveProcessCount(): number {
    return this.activeProcessesCount;
  }

  /**
   * Lấy thông tin thống kê hiện tại
   */
  getStats(): Record<string, any> {
    const avgProcessingTime =
      this.recentCompletions.length > 0
        ? this.recentCompletions.reduce((sum, time) => sum + time, 0) /
          this.recentCompletions.length
        : 0;

    return {
      activeProcesses: this.activeProcessesCount,
      historicalProcesses: this.recentCompletions.length,
      avgProcessingTime: avgProcessingTime.toFixed(2),
      baseWaitTime: this.baseWaitTime,
      minWaitTime: this.minWaitTime,
      maxWaitTime: this.maxWaitTime,
    };
  }
}

export default new ThrottleManager();
