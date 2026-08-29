/**
 * Fluent Test Data Builder for Orders Domain
 */
export class OrdersBuilder {
  private data: Record<string, any> = {
    id: `test_orders_${Math.random().toString(36).substring(2, 9)}`,
    name: `Test Orders Entity`,
    code: `TEST-ORDERS-001`,
    slug: `test-orders-entity`,
    description: `Sample description for testing orders lifecycle operations.`,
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
