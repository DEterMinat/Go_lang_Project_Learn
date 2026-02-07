import { create } from 'zustand';
import { productService, Product } from '../services/productService';

interface ProductState {
  products: Product[];
  isLoading: boolean;
  error: string | null;
  fetchProducts: () => Promise<void>;
}

export const useProductStore = create<ProductState>((set) => ({
  products: [],
  isLoading: false,
  error: null,

  fetchProducts: async () => {
    set({ isLoading: true, error: null });
    try {
      const products = await productService.getAllProducts();
      set({ products, isLoading: false });
    } catch (error: any) {
      set({ 
        error: error.message || 'Failed to fetch products', 
        isLoading: false 
      });
    }
  },
}));
