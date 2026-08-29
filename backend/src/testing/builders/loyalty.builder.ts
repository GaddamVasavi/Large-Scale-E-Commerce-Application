/**
 * Fluent Test Data Builder for Loyalty Domain
 */
export class LoyaltyBuilder {
  private data: Record<string, any> = {
    id: `test_loyalty_${Math.random().toString(36).substring(2, 9)}`,
    name: `Test Loyalty Entity`,
    code: `TEST-LOYALTY-001`,
    slug: `test-loyalty-entity`,
    description: `Sample description for testing loyalty lifecycle operations.`,
    status: 'ACTIVE',
    isActive: true,
    amount: 99.99,
    price: 49.99,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  public withId(id: string): this {
    this.data.id = id;
    return this;
  }

  public withName(name: string): this {
    this.data.name = name;
    return this;
  }

  public withStatus(status: string): this {
    this.data.status = status;
    return this;
  }

  public withActive(isActive: boolean): this {
    this.data.isActive = isActive;
    return this;
  }

  public withAmount(amount: number): this {
    this.data.amount = amount;
    return this;
  }

  public withMetadata(metadata: Record<string, any>): this {
    this.data.metadata = metadata;
    return this;
  }

  public build(): Record<string, any> {
    return { ...this.data };
  }
}
