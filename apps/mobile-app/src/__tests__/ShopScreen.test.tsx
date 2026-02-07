import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { ShopScreen } from '../features/shop/screens/ShopScreen';

// Mock dependencies
jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({ navigate: jest.fn() }),
}));

jest.mock('../core/store/useProductStore', () => ({
  useProductStore: () => ({
    products: [
      { id: '1', name: 'Test Product', price: 1000, description: 'Test Desc', bestseller: true }
    ],
    isLoading: false,
    fetchProducts: jest.fn(),
  }),
}));

jest.mock('../core/store/useCartStore', () => ({
  useCartStore: () => ({
    addToCart: jest.fn(),
    getTotalItems: () => 0,
  }),
}));

// Mock LinearGradient to avoid native issues in test env
jest.mock('expo-linear-gradient', () => ({
  LinearGradient: 'View',
}));

describe('ShopScreen', () => {
  it('renders products correctly', () => {
    const { getByText } = render(<ShopScreen />);
    
    expect(getByText('Test Product')).toBeTruthy();
    expect(getByText('฿1,000')).toBeTruthy();
    expect(getByText('BEST')).toBeTruthy(); // Bestseller badge
  });

  // Note: Testing specific interaction usually requires more setup with state mocks
  // This is a basic render test.
});
