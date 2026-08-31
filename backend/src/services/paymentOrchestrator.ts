import * as crypto from 'crypto';

export type PaymentGateway = 'stripe' | 'paypal' | 'adyen' | 'crypto';
export type PaymentStatus = 'pending' | 'authorized' | 'captured' | 'failed' | 'refunded';

export interface PaymentIntentRequest {
  idempotencyKey: string;
  orderId: string;
  customerId: string;
  amount: number; // in minor units (e.g. cents)
  currency: string;
  gateway: PaymentGateway;
  metadata?: Record<string, string>;
}

export interface PaymentTransactionRecord {
  transactionId: string;
  idempotencyKey: string;
  orderId: string;
  customerId: string;
  amount: number;
  currency: string;
  gateway: PaymentGateway;
  status: PaymentStatus;
  gatewayReference?: string;
  failureReason?: string;
  createdAt: string;
  updatedAt: string;
}

export class PaymentOrchestrator {
  private static transactions: Map<string, PaymentTransactionRecord> = new Map();
  private static idempotencyIndex: Map<string, string> = new Map();

  /**
   * Processes a payment intent with strict idempotency guarantees
   */
  public static async processPayment(request: PaymentIntentRequest): Promise<PaymentTransactionRecord> {
    // 1. Idempotency Check
    if (this.idempotencyIndex.has(request.idempotencyKey)) {
      const existingId = this.idempotencyIndex.get(request.idempotencyKey)!;
      return this.transactions.get(existingId)!;
    }

    const transactionId = `txn_${crypto.randomBytes(12).toString('hex')}`;
    const now = new Date().toISOString();

    // 2. Gateway execution simulation
    let status: PaymentStatus = 'captured';
    let gatewayRef = `${request.gateway}_ref_${Date.now()}`;

    if (request.amount <= 0) {
      status = 'failed';
      gatewayRef = '';
    }

    const record: PaymentTransactionRecord = {
      transactionId,
      idempotencyKey: request.idempotencyKey,
      orderId: request.orderId,
      customerId: request.customerId,
      amount: request.amount,
      currency: request.currency.toUpperCase(),
      gateway: request.gateway,
      status,
      gatewayReference: gatewayRef,
      createdAt: now,
      updatedAt: now,
    };

    this.transactions.set(transactionId, record);
    this.idempotencyIndex.set(request.idempotencyKey, transactionId);

    return record;
  }

  /**
   * Issues a refund for a previously captured transaction
   */
  public static async issueRefund(transactionId: string, refundAmount?: number): Promise<PaymentTransactionRecord> {
    const record = this.transactions.get(transactionId);
    if (!record) {
      throw new Error(`Transaction ${transactionId} not found`);
    }

    if (record.status !== 'captured') {
      throw new Error(`Cannot refund transaction with status ${record.status}`);
    }

    record.status = 'refunded';
    record.updatedAt = new Date().toISOString();
    this.transactions.set(transactionId, record);

    return record;
  }

  public static getTransaction(transactionId: string): PaymentTransactionRecord | undefined {
    return this.transactions.get(transactionId);
  }
}
