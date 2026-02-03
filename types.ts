
export interface Order {
  id: string;
  customer: string;
  status: 'Pending' | 'Shipped' | 'Delivered' | 'Returned';
  amount: number;
  date: string;
}

export interface DashboardStats {
  revenue: number;
  pendingOrders: number;
  returnedItems: number;
}

export enum SidebarItem {
  Dashboard = 'dashboard',
  Orders = 'orders',
  Inventory = 'inventory',
  AITools = 'ai-tools'
}
