import apiClient from './apiClient';

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  stock_quantity: number;
  category?: string;
  image?: any; // Supports require() or { uri: string }
  bestseller?: boolean;
}

export const productService = {
  getAllProducts: async (): Promise<Product[]> => {
    try {
      const response = await apiClient.get('/inventory/products');
      return response.data;
    } catch (error) {
      console.warn('Offline mode: Using mock products data', (error as any).message);
      // Fallback mock data
      return [
        {
          id: 1,
          name: 'Vitamin C Serum',
          description: 'Brightening',
          price: 3500,
          stock_quantity: 10,
          category: 'Skincare',
          image: require('../../../assets/products/vitamin_c.png'),
          bestseller: true,
        },
        {
          id: 2,
          name: 'Hyaluronic Acid',
          description: 'Deep Hydration',
          price: 2800,
          stock_quantity: 5,
          category: 'Skincare',
          image: require('../../../assets/products/hyaluronic.png'),
          bestseller: false,
        },
      ];
    }
  }
};
