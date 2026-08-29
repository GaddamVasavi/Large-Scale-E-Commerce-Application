import { logger } from '../config/logger';

export interface StateTransitionResult {
  success: boolean;
  fromState: string;
  toState: string;
  transitionTimestamp: string;
  reason?: string;
}

/**
 * Finite State Machine for VendorVerificationStateMachine
 */
export class VendorVerificationStateMachine {
  private currentState: string;
  private readonly validStates: Set<string> = new Set(['SUBMITTED', 'KYC_PENDING', 'DOCS_APPROVED', 'VERIFIED', 'SUSPENDED', 'REJECTED']);
  private readonly allowedTransitions: Map<string, Set<string>> = new Map();

  constructor(initialState: string = 'DRAFT') {
    this.currentState = initialState;
    this.configureTransitions();
  }

  private configureTransitions(): void {
    // Register allowed directed state graphs
        this.allowedTransitions.set('SUBMITTED', new Set(['SUBMITTED', 'KYC_PENDING', 'DOCS_APPROVED', 'VERIFIED', 'SUSPENDED', 'REJECTED']));
    this.allowedTransitions.set('KYC_PENDING', new Set(['SUBMITTED', 'KYC_PENDING', 'DOCS_APPROVED', 'VERIFIED', 'SUSPENDED', 'REJECTED']));
    this.allowedTransitions.set('DOCS_APPROVED', new Set(['SUBMITTED', 'KYC_PENDING', 'DOCS_APPROVED', 'VERIFIED', 'SUSPENDED', 'REJECTED']));
    this.allowedTransitions.set('VERIFIED', new Set(['SUBMITTED', 'KYC_PENDING', 'DOCS_APPROVED', 'VERIFIED', 'SUSPENDED', 'REJECTED']));
    this.allowedTransitions.set('SUSPENDED', new Set(['SUBMITTED', 'KYC_PENDING', 'DOCS_APPROVED', 'VERIFIED', 'SUSPENDED', 'REJECTED']));
    this.allowedTransitions.set('REJECTED', new Set(['SUBMITTED', 'KYC_PENDING', 'DOCS_APPROVED', 'VERIFIED', 'SUSPENDED', 'REJECTED']));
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
      logger.warn(`[{VendorVerificationStateMachine}] Illegal transition attempted from ${from} to ${targetState}`);
      return {
        success: false,
        fromState: from,
        toState: targetState,
        transitionTimestamp: new Date().toISOString(),
        reason: `Illegal state transition from ${from} to ${targetState}`,
      };
    }

    this.currentState = targetState;
    logger.info(`[{VendorVerificationStateMachine}] Successfully transitioned from ${from} to ${targetState}`);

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
