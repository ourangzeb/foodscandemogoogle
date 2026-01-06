
import React from 'react';
import { 
  LayoutDashboard, 
  TableProperties, 
  MonitorSmartphone, 
  ShoppingBag,
  ClipboardList, 
  ChefHat, 
  Ticket, 
  Users, 
  Briefcase,
  UserCheck,
  CookingPot,
  CreditCard,
  FileText,
  Settings,
  Utensils,
  UserCog,
  FilePieChart,
  Wallet,
  Tags,
  Store,
  QrCode,
  FileCode
} from 'lucide-react';
import { UserRole } from './types';

export const CATEGORIES = [
  { id: 'all', name: 'All Items', icon: '🥗' },
  { id: 'appetizers', name: 'Appetizers', icon: '🥟' },
  { id: 'burgers', name: 'Flame Grill Burgers', icon: '🍔' },
  { id: 'veggie', name: 'Veggie & Plant Based Burgers', icon: '🥦' },
  { id: 'sandwiches', name: 'Sandwich from the Grill', icon: '🥪' },
  { id: 'chicken', name: 'Hot Chicken Entrees', icon: '🍗' },
  { id: 'beef', name: 'Beef Entrees', icon: '🥩' },
  { id: 'seafood', name: 'Seafood Entrees', icon: '🍤' },
  { id: 'salad', name: 'House Salad', icon: '🥗' }
];

export const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} />, roles: [UserRole.SUPER_ADMIN, UserRole.BRANCH_MANAGER] },
  { id: 'items', label: 'Items', icon: <Utensils size={18} />, roles: [UserRole.SUPER_ADMIN, UserRole.BRANCH_MANAGER, UserRole.CHEF_ADMIN] },
  { id: 'tables', label: 'Dining Tables', icon: <TableProperties size={18} />, roles: [UserRole.SUPER_ADMIN, UserRole.BRANCH_MANAGER] },
  
  { id: 'pos', label: 'POS', icon: <MonitorSmartphone size={18} />, roles: [UserRole.SUPER_ADMIN, UserRole.BRANCH_MANAGER, UserRole.POS_OPERATOR], section: 'POS & ORDERS' },
  { id: 'pos-orders', label: 'POS Orders', icon: <ShoppingBag size={18} />, roles: [UserRole.SUPER_ADMIN, UserRole.BRANCH_MANAGER, UserRole.POS_OPERATOR] },
  { id: 'table-orders', label: 'Table Orders', icon: <ClipboardList size={18} />, roles: [UserRole.SUPER_ADMIN, UserRole.BRANCH_MANAGER, UserRole.POS_OPERATOR] },
  { id: 'kds', label: 'K.D.S', icon: <ChefHat size={18} />, roles: [UserRole.SUPER_ADMIN, UserRole.CHEF_ADMIN, UserRole.CHEF] },
  { id: 'oss', label: 'O.S.S', icon: <Ticket size={18} />, roles: [UserRole.SUPER_ADMIN, UserRole.CHEF_ADMIN, UserRole.CHEF] },
  
  { id: 'offers', label: 'Offers', icon: <Tags size={18} />, roles: [UserRole.SUPER_ADMIN], section: 'PROMO' },
  
  { id: 'administrators', label: 'Administrators', icon: <UserCog size={18} />, roles: [UserRole.SUPER_ADMIN], section: 'USERS' },
  { id: 'customers', label: 'Customers', icon: <Users size={18} />, roles: [UserRole.SUPER_ADMIN, UserRole.BRANCH_MANAGER] },
  { id: 'employees', label: 'Employees', icon: <Briefcase size={18} />, roles: [UserRole.SUPER_ADMIN, UserRole.BRANCH_MANAGER] },
  { id: 'waiters', label: 'Waiters', icon: <UserCheck size={18} />, roles: [UserRole.SUPER_ADMIN, UserRole.BRANCH_MANAGER] },
  { id: 'chefs', label: 'Chefs', icon: <CookingPot size={18} />, roles: [UserRole.SUPER_ADMIN, UserRole.BRANCH_MANAGER] },
  
  { id: 'transactions', label: 'Transactions', icon: <CreditCard size={18} />, roles: [UserRole.SUPER_ADMIN, UserRole.BRANCH_MANAGER], section: 'ACCOUNTS' },
  
  { id: 'sales-report', label: 'Sales Report', icon: <FileText size={18} />, roles: [UserRole.SUPER_ADMIN, UserRole.BRANCH_MANAGER], section: 'REPORTS' },
  { id: 'items-report', label: 'Items Report', icon: <FilePieChart size={18} />, roles: [UserRole.SUPER_ADMIN, UserRole.BRANCH_MANAGER] },
  { id: 'credit-report', label: 'Credit Balance Report', icon: <Wallet size={18} />, roles: [UserRole.SUPER_ADMIN, UserRole.BRANCH_MANAGER] },
  
  { id: 'api-docs', label: 'API Documentation', icon: <FileCode size={18} />, roles: [UserRole.SUPER_ADMIN], section: 'DEVELOPER' },
  { id: 'settings', label: 'Settings', icon: <Settings size={18} />, roles: [UserRole.SUPER_ADMIN], section: 'SETUP' },
];
