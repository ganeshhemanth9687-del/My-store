import { Store, Product } from '../types';

// Mock Data
const MOCK_STORES: Store[] = [
    {
        id: '1',
        name: 'Fresh Mart',
        address: '123 Main St, San Francisco, CA',
        latitude: 37.78825,
        longitude: -122.4324,
        image_url: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800',
    },
    {
        id: '2',
        name: 'Tech Hub',
        address: '456 Market St, San Francisco, CA',
        latitude: 37.78925,
        longitude: -122.4344,
        image_url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800',
    },
    {
        id: '3',
        name: 'Fashion Forward',
        address: '789 Mission St, San Francisco, CA',
        latitude: 37.78525,
        longitude: -122.4064,
        image_url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800',
    },
];

const MOCK_PRODUCTS: Product[] = [
    {
        id: '101',
        store_id: '1',
        name: 'Organic Bananas',
        price: 2.99,
        image_url: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=800',
        description: 'Fresh organic bananas from local farms.',
        stock: 50,
    },
    {
        id: '102',
        store_id: '1',
        name: 'Whole Milk',
        price: 3.49,
        image_url: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=800',
        description: 'Organic whole milk, 1 gallon.',
        stock: 20,
    },
    {
        id: '201',
        store_id: '2',
        name: 'Wireless Headphones',
        price: 199.99,
        image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
        description: 'Noise cancelling wireless headphones.',
        stock: 15,
    },
];

export const StoreService = {
    async getNearbyStores(lat: number, long: number): Promise<{ data: Store[] | null, error: any }> {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 500));
        // In a real Supabase app, we'd use PostGIS or a function
        // For now, return all mock stores
        return { data: MOCK_STORES, error: null };
    },

    async getStoreInventory(storeId: string): Promise<{ data: Product[] | null, error: any }> {
        await new Promise(resolve => setTimeout(resolve, 500));
        const products = MOCK_PRODUCTS.filter(p => p.store_id === storeId);
        return { data: products, error: null };
    },

    async getStoreById(storeId: string): Promise<{ data: Store | null, error: any }> {
        await new Promise(resolve => setTimeout(resolve, 200));
        const store = MOCK_STORES.find(s => s.id === storeId);
        return { data: store || null, error: null };
    }
};
