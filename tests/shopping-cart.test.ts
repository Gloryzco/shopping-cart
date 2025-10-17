import { ShoppingCart } from '../src/shopping-cart';
import { Product } from '../src/product';

describe('Shopping Cart - Step 1', () => {
  it('should contain 5 Dove Soaps each with a unit price of 39.99 and total 199.95', () => {
    const cart = new ShoppingCart();
    const doveSoap = new Product('Dove Soap', 39.99);

    cart.addProduct(doveSoap, 5);

    expect(cart.getItems().length).toBe(1);
    expect(cart.getItems()[0].product.name).toBe('Dove Soap');
    expect(cart.getItems()[0].product.price).toBe(39.99);
    expect(cart.getItems()[0].quantity).toBe(5);
    expect(cart.getTotal()).toBe(199.95);
  });
});

describe("Shopping Cart - Step 2", () => {
  it("should merge quantities when adding more of the same product", () => {
    const cart = new ShoppingCart();
    const doveSoap = new Product("Dove Soap", 39.99);

    cart.addProduct(doveSoap, 5);
    cart.addProduct(doveSoap, 3);

    expect(cart.getItems().length).toBe(1);
    expect(cart.getItems()[0].product.name).toBe("Dove Soap");
    expect(cart.getItems()[0].quantity).toBe(8);
    expect(cart.getTotal()).toBe(319.92);
  });
});

