/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Farmer, Product, Order, ActivityLog, Category } from './types';

export const POPULAR_REGIONS = [
  'Rift Valley Highlands',
  'Nyanza Plain Basin',
  'Central Hills & Slopes',
  'Eastern Drylands',
  'Coastal Palm Belt'
];

export const CATEGORIES: Category[] = [
  'Vegetables',
  'Fruits',
  'Grains & Cereals',
  'Dairy & Eggs',
  'Honey & Sweeteners',
  'Poultry & Meat',
  'Tubers & Roots',
  'Herbs & Spices'
];

export const INITIAL_FARMERS: Farmer[] = [
  {
    id: 'f1',
    name: 'Mama Beatrice Sika',
    farmName: 'Sika Organic Uplands',
    region: 'Rift Valley Highlands',
    contact: '+254 712 345 678',
    joinedDate: '2025-01-15',
    avatarUrl: 'https://images.unsplash.com/photo-1589156280159-27698a70f29e?auto=format&fit=crop&w=150&q=80',
    verified: true,
    rating: 4.9,
    totalEarnings: 4280.50
  },
  {
    id: 'f2',
    name: 'Baba Kiprop Cheruiyot',
    farmName: 'Cheruiyot Grain & Cattle',
    region: 'Central Hills & Slopes',
    contact: '+254 723 456 789',
    joinedDate: '2025-02-10',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    verified: true,
    rating: 4.7,
    totalEarnings: 2950.00
  },
  {
    id: 'f3',
    name: 'Amara Adebayo',
    farmName: 'Lakeside Organic Orchard',
    region: 'Nyanza Plain Basin',
    contact: '+254 734 567 890',
    joinedDate: '2025-03-01',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
    verified: false,
    rating: 4.6,
    totalEarnings: 840.00
  },
  {
    id: 'f4',
    name: 'Mzee Juma Omari',
    farmName: 'Omari Sweet Beekeeping',
    region: 'Eastern Drylands',
    contact: '+254 701 223 344',
    joinedDate: '2025-03-12',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    verified: true,
    rating: 4.95,
    totalEarnings: 1750.00
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    farmerId: 'f1',
    farmerName: 'Mama Beatrice Sika',
    farmName: 'Sika Organic Uplands',
    title: 'Fresh Organic Vine Tomatoes',
    description: 'Plump, pesticide-free ripe red tomatoes handpicked at dawn. Perfect for home stews & fresh summer salads.',
    price: 15.00,
    unit: 'crate (5kg)',
    imageUrl: 'https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&w=600&q=80',
    category: 'Vegetables',
    stock: 24,
    initialStock: 40,
    region: 'Rift Valley Highlands',
    createdAt: '2026-05-18T08:00:00Z',
    harvestDate: '2026-05-17',
    isOrganic: true
  },
  {
    id: 'p2',
    farmerId: 'f1',
    farmerName: 'Mama Beatrice Sika',
    farmName: 'Sika Organic Uplands',
    title: 'Crisp Highland Curly Spinach',
    description: 'Irrigated with crisp mountain spring water. Exceptionally nutrient-rich, dark green, and incredibly crunchy.',
    price: 4.50,
    unit: 'bunch',
    imageUrl: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=600&q=80',
    category: 'Vegetables',
    stock: 45,
    initialStock: 60,
    region: 'Rift Valley Highlands',
    createdAt: '2026-05-19T09:30:00Z',
    harvestDate: '2026-05-19',
    isOrganic: true
  },
  {
    id: 'p3',
    farmerId: 'f4',
    farmerName: 'Mzee Juma Omari',
    farmName: 'Omari Sweet Beekeeping',
    title: 'Wild Eucalyptus Amber Honey',
    description: '100% pure, unfiltered acacia and eucalyptus honey gathered from wild forest hives. Golden amber with medicinal tones.',
    price: 12.00,
    unit: 'bottle (1L)',
    imageUrl: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=600&q=80',
    category: 'Honey & Sweeteners',
    stock: 5, // low stock alerts test
    initialStock: 30,
    region: 'Eastern Drylands',
    createdAt: '2026-05-15T10:00:00Z',
    harvestDate: '2026-05-10',
    isOrganic: true
  },
  {
    id: 'p4',
    farmerId: 'f2',
    farmerName: 'Baba Kiprop Cheruiyot',
    farmName: 'Cheruiyot Grain & Cattle',
    title: 'Double-Yolk Free-Range Brown Eggs',
    description: 'Grown on multi-grain pastures, these hens produce high-nutrient, delicious dark-orange yolk organic eggs.',
    price: 6.00,
    unit: 'tray (30 eggs)',
    imageUrl: 'https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=600&q=80',
    category: 'Dairy & Eggs',
    stock: 35,
    initialStock: 50,
    region: 'Central Hills & Slopes',
    createdAt: '2026-05-20T06:15:00Z',
    isOrganic: false
  },
  {
    id: 'p5',
    farmerId: 'f3',
    farmerName: 'Amara Adebayo',
    farmName: 'Lakeside Organic Orchard',
    title: 'Butter Avocados (Jumbo Quality)',
    description: 'Grown along the lake breeze. Silky, rich, and high in plant lipids. Perfectly shaped and ripens within 48 hours.',
    price: 8.00,
    unit: 'basket (10 pcs)',
    imageUrl: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=600&q=80',
    category: 'Fruits',
    stock: 18,
    initialStock: 25,
    region: 'Nyanza Plain Basin',
    createdAt: '2026-05-21T12:00:00Z',
    harvestDate: '2026-05-20',
    isOrganic: true
  },
  {
    id: 'p6',
    farmerId: 'f2',
    farmerName: 'Baba Kiprop Cheruiyot',
    farmName: 'Cheruiyot Grain & Cattle',
    title: 'A-Grade High-Yield Dry Maize Cobs',
    description: 'Perfectly sundried white maize cobs, pre-winnowed for milling or animal fodder. Premium quality starch.',
    price: 25.00,
    unit: 'sack (50kg)',
    imageUrl: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=600&q=80',
    category: 'Grains & Cereals',
    stock: 3, // low stock trigger
    initialStock: 15,
    region: 'Central Hills & Slopes',
    createdAt: '2026-05-17T11:00:00Z',
    isOrganic: false
  },
  {
    id: 'p7',
    farmerId: 'f3',
    farmerName: 'Amara Adebayo',
    farmName: 'Lakeside Organic Orchard',
    title: 'Sweet Red-Fleshed Papayas',
    description: 'Extremely sweet, vibrant reddish papayas with high digestive enzymes. Certified non-GMO and tree-ripened.',
    price: 9.50,
    unit: 'crate (6 pcs)',
    imageUrl: 'https://images.unsplash.com/photo-1517514701-42782101795e?auto=format&fit=crop&w=600&q=80',
    category: 'Fruits',
    stock: 12,
    initialStock: 20,
    region: 'Nyanza Plain Basin',
    createdAt: '2026-05-21T14:45:00Z',
    harvestDate: '2026-05-21',
    isOrganic: true
  },
  {
    id: 'p8',
    farmerId: 'f1',
    farmerName: 'Mama Beatrice Sika',
    farmName: 'Sika Organic Uplands',
    title: 'Yellow-Fleshed Sweet Potatoes',
    description: 'Hearty, mineral-rich native orange sweet potatoes. Highly energetic and low glycemic, grown on loamy mountain-side soils.',
    price: 10.00,
    unit: 'bag (10kg)',
    imageUrl: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=600&q=80',
    category: 'Tubers & Roots',
    stock: 28,
    initialStock: 30,
    region: 'Rift Valley Highlands',
    createdAt: '2026-05-19T14:00:00Z',
    isOrganic: true
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'o1',
    buyerName: 'David Kojo Mensah',
    buyerPhone: '+254 788 123 456',
    buyerLocation: 'Nairobi West Plaza',
    items: [
      {
        productId: 'p1',
        productTitle: 'Fresh Organic Vine Tomatoes',
        price: 15.00,
        quantity: 2,
        unit: 'crate (5kg)',
        farmerId: 'f1',
        farmerName: 'Mama Beatrice Sika'
      },
      {
        productId: 'p2',
        productTitle: 'Crisp Highland Curly Spinach',
        price: 4.50,
        quantity: 5,
        unit: 'bunch',
        farmerId: 'f1',
        farmerName: 'Mama Beatrice Sika'
      }
    ],
    totalAmount: 52.50,
    paymentMethod: 'Mobile Money (M-Pesa)',
    status: 'Completed',
    createdAt: '2026-05-22T10:30:00Z'
  },
  {
    id: 'o2',
    buyerName: 'Evelyn Wanjiku',
    buyerPhone: '+254 799 432 109',
    buyerLocation: 'Karen Estate Gate 4',
    items: [
      {
        productId: 'p3',
        productTitle: 'Wild Eucalyptus Amber Honey',
        price: 12.00,
        quantity: 3,
        unit: 'bottle (1L)',
        farmerId: 'f4',
        farmerName: 'Mzee Juma Omari'
      }
    ],
    totalAmount: 36.00,
    paymentMethod: 'Mobile Money (M-Pesa)',
    status: 'Assembling',
    createdAt: '2026-05-22T15:45:00Z'
  },
  {
    id: 'o3',
    buyerName: 'Silas Otieno',
    buyerPhone: '+254 711 999 888',
    buyerLocation: 'Kisumu Portside Storehouse',
    items: [
      {
        productId: 'p5',
        productTitle: 'Butter Avocados (Jumbo Quality)',
        price: 8.00,
        quantity: 1,
        unit: 'basket (10 pcs)',
        farmerId: 'f3',
        farmerName: 'Amara Adebayo'
      },
      {
        productId: 'p7',
        productTitle: 'Sweet Red-Fleshed Papayas',
        price: 9.50,
        quantity: 2,
        unit: 'crate (6 pcs)',
        farmerId: 'f3',
        farmerName: 'Amara Adebayo'
      }
    ],
    totalAmount: 27.00,
    paymentMethod: 'Cash on Delivery',
    status: 'Pending',
    createdAt: '2026-05-22T21:10:00Z'
  }
];

export const INITIAL_LOGS: ActivityLog[] = [
  {
    id: 'l1',
    timestamp: '2026-05-22T10:30:00Z',
    type: 'sale',
    message: 'New payment received of ₦52.50 via M-Pesa.',
    details: 'Customer: David Kojo. Order #o1 verified.'
  },
  {
    id: 'l2',
    timestamp: '2026-05-22T12:00:00Z',
    type: 'new_product',
    message: 'Mama Beatrice published "Yellow-Fleshed Sweet Potatoes".',
    details: 'Initial harvest stock of 30 bags registered successfully.'
  },
  {
    id: 'l3',
    timestamp: '2026-05-22T14:45:00Z',
    type: 'low_stock',
    message: 'STOCK ALERT: "Wild Eucalyptus Amber Honey" has fallen below safety buffer.',
    details: 'Current stock is 5 bottles. (Farmer: Mzee Juma Omari)'
  },
  {
    id: 'l4',
    timestamp: '2026-05-22T15:45:00Z',
    type: 'sale',
    message: 'Assembling in progress for Order #o2 (₦36.00).',
    details: 'Honey items picked and inspected for quality certificate.'
  },
  {
    id: 'l5',
    timestamp: '2026-05-22T17:10:00Z',
    type: 'low_stock',
    message: 'STOCK ALERT: "A-Grade High-Yield Dry Maize Cobs" has critical stock.',
    details: 'Current stock is 3 sacks. (Farmer: Baba Kiprop Cheruiyot)'
  }
];

// LocalStorage helpers
export const loadMarketState = () => {
  try {
    const products = localStorage.getItem('fm_products');
    const farmers = localStorage.getItem('fm_farmers');
    const orders = localStorage.getItem('fm_orders');
    const logs = localStorage.getItem('fm_logs');

    return {
      products: products ? JSON.parse(products) : INITIAL_PRODUCTS,
      farmers: farmers ? JSON.parse(farmers) : INITIAL_FARMERS,
      orders: orders ? JSON.parse(orders) : INITIAL_ORDERS,
      logs: logs ? JSON.parse(logs) : INITIAL_LOGS
    };
  } catch (e) {
    console.error('Error reading localStorage direct-state', e);
    return {
      products: INITIAL_PRODUCTS,
      farmers: INITIAL_FARMERS,
      orders: INITIAL_ORDERS,
      logs: INITIAL_LOGS
    };
  }
};

export const saveMarketState = (products: Product[], farmers: Farmer[], orders: Order[], logs: ActivityLog[]) => {
  try {
    localStorage.setItem('fm_products', JSON.stringify(products));
    localStorage.setItem('fm_farmers', JSON.stringify(farmers));
    localStorage.setItem('fm_orders', JSON.stringify(orders));
    localStorage.setItem('fm_logs', JSON.stringify(logs));
  } catch (e) {
    console.error('Error writing localStorage state', e);
  }
};
