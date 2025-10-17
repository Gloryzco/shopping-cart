import { Product } from './product';

interface CartItem {
  product: Product;
  quantity: number;
}

export class ShoppingCart {
  private items: CartItem[] = [];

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

  getTotal(): number {
    const total = this.items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );

    return Math.round(total * 100) / 100;
  }
}
