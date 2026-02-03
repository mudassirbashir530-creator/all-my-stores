
import { Order } from './types';

export const DARAZ_CONFIG = {
  APP_KEY: '504902',
  APP_SECRET: 'mGcmzUZJKRvA6FJ0oGLW5FnnaEM43yMq',
  CALLBACK_URL: 'https://mudassirbashir.framer.website/',
  OAUTH_URL: 'https://api.center.daraz.pk/oauth/authorize?response_type=code&force_auth=true&redirect_uri=https://mudassirbashir.framer.website/&client_id=504902'
};

export const MOCK_ORDERS: Order[] = [
  { id: 'ORD-8291', customer: 'Ahmed Khan', status: 'Pending', amount: 2450, date: '2024-05-15' },
  { id: 'ORD-8292', customer: 'Sara Malik', status: 'Shipped', amount: 1200, date: '2024-05-15' },
  { id: 'ORD-8293', customer: 'Zainab Bibi', status: 'Delivered', amount: 5600, date: '2024-05-14' },
  { id: 'ORD-8294', customer: 'Omar Farooq', status: 'Returned', amount: 850, date: '2024-05-14' },
  { id: 'ORD-8295', customer: 'Fatima Ali', status: 'Pending', amount: 3100, date: '2024-05-13' },
];

export const MOCK_STATS = {
  revenue: 145890,
  pendingOrders: 12,
  returnedItems: 3
};
