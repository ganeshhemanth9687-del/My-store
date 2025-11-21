export interface Store {
    id: string;
    name: string;
    address: string;
    latitude: number;
    longitude: number;
    image_url: string;
    distance?: number; // Calculated on client
}

export interface Product {
    id: string;
    store_id: string;
    name: string;
    price: number;
    image_url: string;
    description: string;
    stock: number;
}

export interface Order {
    id: string;
    user_id: string;
    store_id: string;
    total_amount: number;
    status: 'pending' | 'completed' | 'cancelled';
    created_at: string;
    items: OrderItem[];
}

export interface OrderItem {
    id: string;
    order_id: string;
    product_id: string;
    quantity: number;
    price: number;
    product?: Product;
}
