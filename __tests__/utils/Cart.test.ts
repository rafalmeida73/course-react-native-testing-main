import { getCartSum } from "../../utils/cart";
describe("Cart utils", () => {
  it("should return the sum of the cart", () => {
    const cart = [
      { id: 2, name: "Product 2", price: 10, quantity: 2 },
      { id: 3, name: "Product 3", price: 5, quantity: 1 },
    ];
    expect(getCartSum(cart)).toBe(15);
  });
});
