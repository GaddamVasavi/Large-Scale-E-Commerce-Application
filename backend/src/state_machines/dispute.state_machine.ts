import { logger } from '../config/logger';

export interface StateTransitionResult {
  success: boolean;
  fromState: string;
  toState: string;
  transitionTimestamp: string;
  reason?: string;
}

/**
 * Finite State Machine for DisputeStateMachine
 */
export class DisputeStateMachine {
  private currentState: string;
  private readonly validStates: Set<string> = new Set(['UNDER_REVIEW', 'EVIDENCE_SUBMITTED', 'RESOLVED_BUYER', 'RESOLVED_SELLER', 'CLOSED']);
  private readonly allowedTransitions: Map<string, Set<string>> = new Map();

  constructor(initialState: string = 'OPENED') {
    this.currentState = initialState;
    this.configureTransitions();
  }

  private configureTransitions(): void {
    // Register allowed directed state graphs
        this.allowedTransitions.set('UNDER_REVIEW', new Set(['UNDER_REVIEW', 'EVIDENCE_SUBMITTED', 'RESOLVED_BUYER', 'RESOLVED_SELLER', 'CLOSED']));
    this.allowedTransitions.set('EVIDENCE_SUBMITTED', new Set(['UNDER_REVIEW', 'EVIDENCE_SUBMITTED', 'RESOLVED_BUYER', 'RESOLVED_SELLER', 'CLOSED']));
    this.allowedTransitions.set('RESOLVED_BUYER', new Set(['UNDER_REVIEW', 'EVIDENCE_SUBMITTED', 'RESOLVED_BUYER', 'RESOLVED_SELLER', 'CLOSED']));
    this.allowedTransitions.set('RESOLVED_SELLER', new Set(['UNDER_REVIEW', 'EVIDENCE_SUBMITTED', 'RESOLVED_BUYER', 'RESOLVED_SELLER', 'CLOSED']));
    this.allowedTransitions.set('CLOSED', new Set(['UNDER_REVIEW', 'EVIDENCE_SUBMITTED', 'RESOLVED_BUYER', 'RESOLVED_SELLER', 'CLOSED']));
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
      logger.warn(`[{DisputeStateMachine}] Illegal transition attempted from ${from} to ${targetState}`);
      return {
        success: false,
        fromState: from,
        toState: targetState,
        transitionTimestamp: new Date().toISOString(),
        reason: `Illegal state transition from ${from} to ${targetState}`,
      };
    }

    this.currentState = targetState;
    logger.info(`[{DisputeStateMachine}] Successfully transitioned from ${from} to ${targetState}`);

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
