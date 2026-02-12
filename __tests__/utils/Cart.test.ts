import { getProducts } from "@/utils/api";
import { getCartSum } from "../../utils/cart";
describe("Cart utils", () => {
  it("should render 20 items", async () => {
    const products = await getProducts();

    expect(products).toHaveLength(20);
  });

  it("Rejects the promise", async () => {
    global.fetch = jest.fn(() => Promise.reject("API is down"));

    try {
      await getProducts();
    } catch (error) {
      expect(error).toBe("API is down");
    }
  });

  it("Calls the right endpoint", async () => {
    const fetchMock = global.fetch as jest.MockedFunction<typeof global.fetch>;
    // @ts-ignore
    fetchMock.mockResolvedValueOnce({
      json: jest.fn().mockResolvedValueOnce([]),
    } as Response);

    await getProducts();
    expect(fetchMock).toHaveBeenCalledWith("https://fakestoreapi.com/products");
  });

  it("Return the correct data", async () => {
    const fakeProducts = [
      {
        id: 1,
        title: "Test Product",
        price: 10.99,
      },
    ];

    global.fetch = jest.fn(() =>
      Promise.resolve({
        json: () => Promise.resolve(fakeProducts),
      } as Response),
    );

    const products = await getProducts();
    expect(products).toEqual(fakeProducts);
  });
});
