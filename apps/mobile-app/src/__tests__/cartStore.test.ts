import { act, renderHook } from '@testing-library/react-native';
import { useCartStore } from '../core/store/useCartStore';

// Mock AsyncStorage if needed, though Zustand usually works in memory for tests
// or we can mock the persistence part if it's complex.
// For this example, we assume in-memory or mocked storage.

describe('useCartStore', () => {
  beforeEach(() => {
    const { result } = renderHook(() => useCartStore());
    act(() => {
      result.current.clearCart();
    });
  });

  it('should start with an empty cart', () => {
    const { result } = renderHook(() => useCartStore());
    expect(result.current.items).toEqual([]);
    expect(result.current.getTotalItems()).toBe(0);
  });

  it('should add an item to the cart', () => {
    const { result } = renderHook(() => useCartStore());
    const product = { id: 1, name: 'Serum', price: 1000, description: 'desc', stock_quantity: 10 };

    act(() => {
      result.current.addToCart(product);
    });

    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0]).toEqual({ ...product, quantity: 1 });
    expect(result.current.getTotalItems()).toBe(1);
  });

  it('should increment quantity if item exists', () => {
    const { result } = renderHook(() => useCartStore());
    const product = { id: 1, name: 'Serum', price: 1000, description: 'desc', stock_quantity: 10 };

    act(() => {
      result.current.addToCart(product);
      result.current.addToCart(product);
    });

    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0].quantity).toBe(2);
    expect(result.current.getTotalItems()).toBe(2);
  });

  it('should calculate total price correctly', () => {
    const { result } = renderHook(() => useCartStore());
    const product1 = { id: 1, name: 'Serum', price: 1000, description: 'desc', stock_quantity: 10 };
    const product2 = { id: 2, name: 'Cream', price: 500, description: 'desc', stock_quantity: 10 };

    act(() => {
      result.current.addToCart(product1); // 1000
      result.current.addToCart(product1); // 1000
      result.current.addToCart(product2); // 500
    });

    expect(result.current.getTotalPrice()).toBe(2500);
  });

  it('should remove item from cart', () => {
    const { result } = renderHook(() => useCartStore());
    const product = { id: 1, name: 'Serum', price: 1000, description: 'desc', stock_quantity: 10 };

    act(() => {
      result.current.addToCart(product);
      result.current.removeFromCart(product.id);
    });

    expect(result.current.items).toHaveLength(0);
  });
});
