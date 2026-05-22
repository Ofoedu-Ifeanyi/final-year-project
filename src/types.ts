/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Category = 
  | 'Vegetables'
  | 'Fruits'
  | 'Grains & Cereals'
  | 'Dairy & Eggs'
  | 'Honey & Sweeteners'
  | 'Poultry & Meat'
  | 'Tubers & Roots'
  | 'Herbs & Spices';

export interface Farmer {
  id: string;
  name: string;
  farmName: string;
  region: string;
  contact: string;
  joinedDate: string;
  avatarUrl: string;
  verified: boolean;
  rating: number;
  totalEarnings: number;
}

export interface Product {
  id: string;
  farmerId: string;
  farmerName: string;
  farmName: string;
  title: string;
  description: string;
  price: number;
  unit: string; // e.g., "kg", "crate", "bunch", "litre", "bottle"
  imageUrl: string;
  category: Category;
  stock: number;
  initialStock: number;
  region: string;
  createdAt: string;
  harvestDate?: string;
  isOrganic: boolean;
}

export interface OrderItem {
  productId: string;
  productTitle: string;
  price: number;
  quantity: number;
  unit: string;
  farmerId: string;
  farmerName: string;
}

export interface Order {
  id: string;
  buyerName: string;
  buyerPhone: string;
  buyerLocation: string;
  items: OrderItem[];
  totalAmount: number;
  paymentMethod: 'Mobile Money (M-Pesa)' | 'Cash on Delivery' | 'Card';
  status: 'Pending' | 'Assembling' | 'In Transit' | 'Completed' | 'Cancelled';
  createdAt: string;
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  type: 'sale' | 'restock' | 'new_product' | 'new_farmer' | 'low_stock' | 'status_change';
  message: string;
  details?: string;
  farmerId?: string;
  productId?: string;
}

export type UserRole = 'buyer' | 'farmer' | 'admin';
