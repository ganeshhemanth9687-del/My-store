import { Order } from '../types';

const MOCK_ORDERS: Order[] = [
    {
        id: '1',
        user_id: 'user1',
        store_id: '1',
        total_amount: 25.99,
        status: 'completed',
        created_at: '2023-10-26T10:00:00Z',
        items: []
    },
    {
        id: '2',
        user_id: 'user1',
        store_id: '2',
        total_amount: 199.99,
        status: 'pending',
        created_at: '2023-10-27T14:30:00Z',
        items: []
    }
];

export const OrderService = {
    async getOrders(): Promise<{ data: Order[] | null, error: any }> {
        await new Promise(resolve => setTimeout(resolve, 500));
        return { data: MOCK_ORDERS, error: null };
    },

    async createOrder(order: Partial<Order>): Promise<{ data: Order | null, error: any }> {
        await new Promise(resolve => setTimeout(resolve, 500));
        const newOrder = {
            ...order,
            id: Math.random().toString(),
            created_at: new Date().toISOString(),
            status: 'pending',
            items: order.items || []
        } as Order;
        MOCK_ORDERS.unshift(newOrder);
        return { data: newOrder, error: null };
    }
};
