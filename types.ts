
export enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  BRANCH_MANAGER = 'BRANCH_MANAGER',
  CHEF_ADMIN = 'CHEF_ADMIN',
  POS_OPERATOR = 'POS_OPERATOR',
  CHEF = 'CHEF',
  CUSTOMER = 'CUSTOMER'
}

export enum OrderStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  PREPARING = 'PREPARING',
  READY = 'READY',
  DONE = 'DONE',
  DELIVERED = 'DELIVERED'
}

export enum OrderType {
  DINE_IN = 'DINE_IN',
  TAKEAWAY = 'TAKEAWAY'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  branchId?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  status: 'Active' | 'Inactive';
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface Order {
  id: string;
  tokenNo: string;
  type: OrderType;
  tableNo?: string;
  customerName: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  createdAt: string;
}
