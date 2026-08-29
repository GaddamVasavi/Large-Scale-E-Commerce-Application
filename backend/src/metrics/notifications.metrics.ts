import { logger } from '../config/logger';

/**
 * Prometheus Telemetry Collector for Notifications Domain
 */
export class NotificationsMetrics {
  private static counters: Map<string, number> = new Map();
  private static histograms: Map<string, number[]> = new Map();

  public static incrementCounter(metricName: string, value: number = 1): void {
    const key = `notifications_${metricName}`;
    const current = this.counters.get(key) || 0;
    this.counters.set(key, current + value);
  }

  public static observeDuration(metricName: string, durationMs: number): void {
    const key = `notifications_${metricName}_duration_ms`;
    const observations = this.histograms.get(key) || [];
    observations.push(durationMs);
    if (observations.length > 500) observations.shift();
    this.histograms.set(key, observations);
  }

  public static collect(): Record<string, any> {
    const output: Record<string, any> = {};
    this.counters.forEach((v, k) => { output[k] = v; });
    this.histograms.forEach((v, k) => {
      const sum = v.reduce((acc, curr) => acc + curr, 0);
      output[k] = {
        count: v.length,
        sum,
        avg: v.length ? sum / v.length : 0,
        p95: v.length ? v[Math.floor(v.length * 0.95)] : 0,
      };
    });
    return output;
  }
}
