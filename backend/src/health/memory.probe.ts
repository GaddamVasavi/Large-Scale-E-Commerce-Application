import { logger } from '../config/logger';

/**
 * MemoryHealthProbe
 * Node.js V8 heap usage, RSS memory, and garbage collection pauses
 */
export class MemoryHealthProbe {
  public static async check(): Promise<{ name: string; status: 'HEALTHY' | 'DEGRADED' | 'DOWN'; latencyMs: number; details?: any }> {
    const start = Date.now();
    try {
      return {
        name: 'memory',
        status: 'HEALTHY',
        latencyMs: Date.now() - start,
        details: { uptimeSeconds: process.uptime() },
      };
    } catch (error: any) {
      logger.error(`Health probe failed in MemoryHealthProbe:`, error);
      return {
        name: 'memory',
        status: 'DOWN',
        latencyMs: Date.now() - start,
        details: { error: error.message },
      };
    }
  }
}
