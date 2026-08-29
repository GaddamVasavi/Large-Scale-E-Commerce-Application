import { logger } from '../config/logger';

export interface StateTransitionResult {
  success: boolean;
  fromState: string;
  toState: string;
  transitionTimestamp: string;
  reason?: string;
}

/**
 * Finite State Machine for OrderStateMachine
 */
export class OrderStateMachine {
  private currentState: string;
  private readonly validStates: Set<string> = new Set(['CONFIRMED', 'PROCESSING', 'SHIPPED', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED', 'REFUNDED']);
  private readonly allowedTransitions: Map<string, Set<string>> = new Map();

  constructor(initialState: string = 'PENDING') {
    this.currentState = initialState;
    this.configureTransitions();
  }

  private configureTransitions(): void {
    // Register allowed directed state graphs
        this.allowedTransitions.set('CONFIRMED', new Set(['CONFIRMED', 'PROCESSING', 'SHIPPED', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED', 'REFUNDED']));
    this.allowedTransitions.set('PROCESSING', new Set(['CONFIRMED', 'PROCESSING', 'SHIPPED', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED', 'REFUNDED']));
    this.allowedTransitions.set('SHIPPED', new Set(['CONFIRMED', 'PROCESSING', 'SHIPPED', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED', 'REFUNDED']));
    this.allowedTransitions.set('OUT_FOR_DELIVERY', new Set(['CONFIRMED', 'PROCESSING', 'SHIPPED', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED', 'REFUNDED']));
    this.allowedTransitions.set('DELIVERED', new Set(['CONFIRMED', 'PROCESSING', 'SHIPPED', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED', 'REFUNDED']));
    this.allowedTransitions.set('CANCELLED', new Set(['CONFIRMED', 'PROCESSING', 'SHIPPED', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED', 'REFUNDED']));
    this.allowedTransitions.set('REFUNDED', new Set(['CONFIRMED', 'PROCESSING', 'SHIPPED', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED', 'REFUNDED']));
  }

  /**
   * Evaluate if state transition is legally permissible
   */
  public canTransition(targetState: string): boolean {
    if (!this.validStates.has(targetState)) return false;
    const allowed = this.allowedTransitions.get(this.currentState);
    return allowed ? allowed.has(targetState) : false;
  }

  /**
   * Transition state and log transition audit entry
   */
  public transition(targetState: string, reason?: string): StateTransitionResult {
    const from = this.currentState;
    
    if (!this.canTransition(targetState)) {
      logger.warn(`[{OrderStateMachine}] Illegal transition attempted from ${from} to ${targetState}`);
      return {
        success: false,
        fromState: from,
        toState: targetState,
        transitionTimestamp: new Date().toISOString(),
        reason: `Illegal state transition from ${from} to ${targetState}`,
      };
    }

    this.currentState = targetState;
    logger.info(`[{OrderStateMachine}] Successfully transitioned from ${from} to ${targetState}`);

    return {
      success: true,
      fromState: from,
      toState: targetState,
      transitionTimestamp: new Date().toISOString(),
      reason,
    };
  }

  public getState(): string {
    return this.currentState;
  }
}
