import { logger } from '../config/logger';

export interface StateTransitionResult {
  success: boolean;
  fromState: string;
  toState: string;
  transitionTimestamp: string;
  reason?: string;
}

/**
 * Finite State Machine for PaymentStateMachine
 */
export class PaymentStateMachine {
  private currentState: string;
  private readonly validStates: Set<string> = new Set(['AUTHORIZED', 'PAID', 'FAILED', 'REFUNDED', 'PARTIALLY_REFUNDED']);
  private readonly allowedTransitions: Map<string, Set<string>> = new Map();

  constructor(initialState: string = 'PENDING') {
    this.currentState = initialState;
    this.configureTransitions();
  }

  private configureTransitions(): void {
    // Register allowed directed state graphs
        this.allowedTransitions.set('AUTHORIZED', new Set(['AUTHORIZED', 'PAID', 'FAILED', 'REFUNDED', 'PARTIALLY_REFUNDED']));
    this.allowedTransitions.set('PAID', new Set(['AUTHORIZED', 'PAID', 'FAILED', 'REFUNDED', 'PARTIALLY_REFUNDED']));
    this.allowedTransitions.set('FAILED', new Set(['AUTHORIZED', 'PAID', 'FAILED', 'REFUNDED', 'PARTIALLY_REFUNDED']));
    this.allowedTransitions.set('REFUNDED', new Set(['AUTHORIZED', 'PAID', 'FAILED', 'REFUNDED', 'PARTIALLY_REFUNDED']));
    this.allowedTransitions.set('PARTIALLY_REFUNDED', new Set(['AUTHORIZED', 'PAID', 'FAILED', 'REFUNDED', 'PARTIALLY_REFUNDED']));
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
      logger.warn(`[{PaymentStateMachine}] Illegal transition attempted from ${from} to ${targetState}`);
      return {
        success: false,
        fromState: from,
        toState: targetState,
        transitionTimestamp: new Date().toISOString(),
        reason: `Illegal state transition from ${from} to ${targetState}`,
      };
    }

    this.currentState = targetState;
    logger.info(`[{PaymentStateMachine}] Successfully transitioned from ${from} to ${targetState}`);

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
