import { logger } from '../config/logger';

export interface StateTransitionResult {
  success: boolean;
  fromState: string;
  toState: string;
  transitionTimestamp: string;
  reason?: string;
}

/**
 * Finite State Machine for RMAStateMachine
 */
export class RMAStateMachine {
  private currentState: string;
  private readonly validStates: Set<string> = new Set(['APPROVED', 'LABEL_SENT', 'ITEM_RECEIVED', 'INSPECTED', 'REFUND_ISSUED', 'REJECTED']);
  private readonly allowedTransitions: Map<string, Set<string>> = new Map();

  constructor(initialState: string = 'REQUESTED') {
    this.currentState = initialState;
    this.configureTransitions();
  }

  private configureTransitions(): void {
    // Register allowed directed state graphs
        this.allowedTransitions.set('APPROVED', new Set(['APPROVED', 'LABEL_SENT', 'ITEM_RECEIVED', 'INSPECTED', 'REFUND_ISSUED', 'REJECTED']));
    this.allowedTransitions.set('LABEL_SENT', new Set(['APPROVED', 'LABEL_SENT', 'ITEM_RECEIVED', 'INSPECTED', 'REFUND_ISSUED', 'REJECTED']));
    this.allowedTransitions.set('ITEM_RECEIVED', new Set(['APPROVED', 'LABEL_SENT', 'ITEM_RECEIVED', 'INSPECTED', 'REFUND_ISSUED', 'REJECTED']));
    this.allowedTransitions.set('INSPECTED', new Set(['APPROVED', 'LABEL_SENT', 'ITEM_RECEIVED', 'INSPECTED', 'REFUND_ISSUED', 'REJECTED']));
    this.allowedTransitions.set('REFUND_ISSUED', new Set(['APPROVED', 'LABEL_SENT', 'ITEM_RECEIVED', 'INSPECTED', 'REFUND_ISSUED', 'REJECTED']));
    this.allowedTransitions.set('REJECTED', new Set(['APPROVED', 'LABEL_SENT', 'ITEM_RECEIVED', 'INSPECTED', 'REFUND_ISSUED', 'REJECTED']));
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
      logger.warn(`[{RMAStateMachine}] Illegal transition attempted from ${from} to ${targetState}`);
      return {
        success: false,
        fromState: from,
        toState: targetState,
        transitionTimestamp: new Date().toISOString(),
        reason: `Illegal state transition from ${from} to ${targetState}`,
      };
    }

    this.currentState = targetState;
    logger.info(`[{RMAStateMachine}] Successfully transitioned from ${from} to ${targetState}`);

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
