import { logger } from '../config/logger';

export interface StateTransitionResult {
  success: boolean;
  fromState: string;
  toState: string;
  transitionTimestamp: string;
  reason?: string;
}

/**
 * Finite State Machine for FulfillmentStateMachine
 */
export class FulfillmentStateMachine {
  private currentState: string;
  private readonly validStates: Set<string> = new Set(['PACKED', 'LABEL_GENERATED', 'IN_TRANSIT', 'OUT_FOR_DELIVERY', 'DELIVERED', 'FAILED_ATTEMPT']);
  private readonly allowedTransitions: Map<string, Set<string>> = new Map();

  constructor(initialState: string = 'CREATED') {
    this.currentState = initialState;
    this.configureTransitions();
  }

  private configureTransitions(): void {
    // Register allowed directed state graphs
        this.allowedTransitions.set('PACKED', new Set(['PACKED', 'LABEL_GENERATED', 'IN_TRANSIT', 'OUT_FOR_DELIVERY', 'DELIVERED', 'FAILED_ATTEMPT']));
    this.allowedTransitions.set('LABEL_GENERATED', new Set(['PACKED', 'LABEL_GENERATED', 'IN_TRANSIT', 'OUT_FOR_DELIVERY', 'DELIVERED', 'FAILED_ATTEMPT']));
    this.allowedTransitions.set('IN_TRANSIT', new Set(['PACKED', 'LABEL_GENERATED', 'IN_TRANSIT', 'OUT_FOR_DELIVERY', 'DELIVERED', 'FAILED_ATTEMPT']));
    this.allowedTransitions.set('OUT_FOR_DELIVERY', new Set(['PACKED', 'LABEL_GENERATED', 'IN_TRANSIT', 'OUT_FOR_DELIVERY', 'DELIVERED', 'FAILED_ATTEMPT']));
    this.allowedTransitions.set('DELIVERED', new Set(['PACKED', 'LABEL_GENERATED', 'IN_TRANSIT', 'OUT_FOR_DELIVERY', 'DELIVERED', 'FAILED_ATTEMPT']));
    this.allowedTransitions.set('FAILED_ATTEMPT', new Set(['PACKED', 'LABEL_GENERATED', 'IN_TRANSIT', 'OUT_FOR_DELIVERY', 'DELIVERED', 'FAILED_ATTEMPT']));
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
      logger.warn(`[{FulfillmentStateMachine}] Illegal transition attempted from ${from} to ${targetState}`);
      return {
        success: false,
        fromState: from,
        toState: targetState,
        transitionTimestamp: new Date().toISOString(),
        reason: `Illegal state transition from ${from} to ${targetState}`,
      };
    }

    this.currentState = targetState;
    logger.info(`[{FulfillmentStateMachine}] Successfully transitioned from ${from} to ${targetState}`);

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
