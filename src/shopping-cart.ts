import { Product } from './product';

interface CartItem {
  product: Product;
  quantity: number;
}

export class ShoppingCart {
  private items: CartItem[] = [];
  private taxRate: number;

  constructor(taxRate: number = 0) {
    this.taxRate = taxRate;
  }

  addProduct(product: Product, quantity: number): void {
    const existingItem = this.items.find(
      (item) => item.product.name === product.name
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.items.push({ product, quantity });
    }
  }

  getItems(): CartItem[] {
    return this.items;
  }

  getSalesTax(): number {
    const subtotalCents = this.items.reduce(
      (sum, item) => sum + Math.round(item.product.price * 100) * item.quantity,
      0
    );
    const taxCents = Math.round(subtotalCents * this.taxRate);
    return taxCents / 100;
  }
  
  getTotal(): number {
    const subtotalCents = this.items.reduce(
      (sum, item) => sum + Math.round(item.product.price * 100) * item.quantity,
      0
    );
    const totalCents = Math.round(subtotalCents * (1 + this.taxRate));
    return totalCents / 100;
  }
}
