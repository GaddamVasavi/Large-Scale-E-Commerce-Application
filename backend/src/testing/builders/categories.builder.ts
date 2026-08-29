/**
 * Fluent Test Data Builder for Categories Domain
 */
export class CategoriesBuilder {
  private data: Record<string, any> = {
    id: `test_categories_${Math.random().toString(36).substring(2, 9)}`,
    name: `Test Categories Entity`,
    code: `TEST-CATEGORIES-001`,
    slug: `test-categories-entity`,
    description: `Sample description for testing categories lifecycle operations.`,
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
