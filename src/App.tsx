/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Sprout, ShoppingBag, Radio, ArrowRight, Sparkles, HelpCircle, GraduationCap } from 'lucide-react';
import { Product, Farmer, Order, ActivityLog, UserRole } from './types';
import { loadMarketState, saveMarketState, INITIAL_PRODUCTS, INITIAL_FARMERS, INITIAL_ORDERS, INITIAL_LOGS } from './data';
import { Navigation } from './components/Navigation';
import { MarketplaceView } from './components/MarketplaceView';
import { FarmerPortalView } from './components/FarmerPortalView';
import { AdminDashboardView } from './components/AdminDashboardView';

const SIMULATED_BUYERS = [
  { name: 'Grace Gakii Ondimu', phone: '+254 755 888 111', location: 'Sarit Centre Annex, Nairobi' },
  { name: 'Timothy Onyango Jr.', phone: '+254 722 090 888', location: 'Millennium Apartments Room B5, Kisumu' },
  { name: 'Dr. Kwame Nkrumah', phone: '+254 733 444 555', location: 'Starlight Medical Block, Machakos' },
  { name: 'Serah Wambui Musembi', phone: '+254 705 333 999', location: 'Kitisuru Heights Gate C, Nairobi' },
  { name: 'Alex Mwalimu Mulwa', phone: '+254 788 112 233', location: 'Direct Grain Depot, Eldoret' }
];

export default function App() {
  // Global Market Core State
  const [products, setProducts] = useState<Product[]>([]);
  const [farmers, setFarmers] = useState<Farmer[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [logs, setLogs] = useState<ActivityLog[]>([]);

  // UI state
  const [activeRole, setActiveRole] = useState<UserRole>('buyer');
  const [cart, setCart] = useState<{ [productId: string]: number }>({});
  const [isSimulationActive, setIsSimulationActive] = useState<boolean>(true);
  const [showTour, setShowTour] = useState<boolean>(true);

  // Initialize from LocalStorage
  useEffect(() => {
    const state = loadMarketState();
    setProducts(state.products);
    setFarmers(state.farmers);
    setOrders(state.orders);
    setLogs(state.logs);
  }, []);

  // Save to LocalStorage whenever states alter
  useEffect(() => {
    if (products.length > 0 || farmers.length > 0 || orders.length > 0 || logs.length > 0) {
      saveMarketState(products, farmers, orders, logs);
    }
  }, [products, farmers, orders, logs]);

  // LIVE CLIENT SIMULATION ENGINE INTER VAL
  useEffect(() => {
    if (!isSimulationActive) return;

    const intervalId = setInterval(() => {
      // Find products that have available stock to place a simulated purchase order
      const instockProducts = products.filter(p => p.stock > 0);
      if (instockProducts.length === 0) return;

      // 1. Pick a random buyer
      const buyer = SIMULATED_BUYERS[Math.floor(Math.random() * SIMULATED_BUYERS.length)];

      // 2. Pick 1 or 2 random distinct in-stock products
      const numberOfItemsToBuy = Math.floor(Math.random() * 2) + 1; // 1 or 2 items
      const selectedProducts: Product[] = [];
      const pool = [...instockProducts];
      
      for (let i = 0; i < numberOfItemsToBuy; i++) {
        if (pool.length === 0) break;
        const index = Math.floor(Math.random() * pool.length);
        selectedProducts.push(pool.splice(index, 1)[0]);
      }

      // 3. Compile invoice list and update stock levels
      const orderItems = selectedProducts.map(product => {
        // max qty is either 3 or what's left in stock
        const maxQty = Math.min(3, product.stock);
        const qty = Math.floor(Math.random() * maxQty) + 1;

        return {
          productId: product.id,
          productTitle: product.title,
          price: product.price,
          quantity: qty,
          unit: product.unit,
          farmerId: product.farmerId,
          farmerName: product.farmerName
        };
      });

      // Deduct local stocks and check for low stock alerts
      const updatedProducts = [...products];
      const newLogs: ActivityLog[] = [];

      orderItems.forEach(item => {
        const prodIndex = updatedProducts.findIndex(p => p.id === item.productId);
        if (prodIndex !== -1) {
          const product = updatedProducts[prodIndex];
          const nextStock = Math.max(0, product.stock - item.quantity);
          updatedProducts[prodIndex] = { ...product, stock: nextStock };

          // Trigger Stock Alert log if stock hit <= 5
          if (nextStock <= 5) {
            newLogs.push({
              id: 'l-stock-' + Date.now() + Math.random().toString(36).substring(2, 5),
              type: 'low_stock',
              timestamp: new Date().toISOString(),
              message: `STOCK WARNING: "${product.title}" has fallen to critical levels.`,
              details: `Remaining: ${nextStock} ${product.unit}. Alert submitted for Producer: ${product.farmerName}.`,
              farmerId: product.farmerId,
              productId: product.id
            });
          }
        }
      });

      // Create Simulated Order payload
      const orderId = 'o-sim-' + Math.floor(100 + Math.random() * 900);
      const invoiceSum = orderItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

      const simulatedOrder: Order = {
        id: orderId,
        buyerName: buyer.name,
        buyerPhone: buyer.phone,
        buyerLocation: buyer.location,
        items: orderItems,
        totalAmount: invoiceSum,
        paymentMethod: Math.random() > 0.3 ? 'Mobile Money (M-Pesa)' : 'Cash on Delivery',
        status: 'Pending',
        createdAt: new Date().toISOString()
      };

      // Add direct purchase log
      const primaryLog: ActivityLog = {
        id: 'l-sale-' + Date.now(),
        type: 'sale',
        timestamp: new Date().toISOString(),
        message: `Direct Simulated Sale: M-Pesa Order placed for ₦${invoiceSum.toFixed(2)}.`,
        details: `Purchased by ${buyer.name} (Dest: ${buyer.location.substring(0, 20)}...).`
      };

      setProducts(updatedProducts);
      setOrders(prevOrders => [simulatedOrder, ...prevOrders]);
      setLogs(prevLogs => [primaryLog, ...newLogs, ...prevLogs]);

    }, 28000); // 28 seconds interval gives an active page without disrupting clicks

    return () => clearInterval(intervalId);
  }, [products, isSimulationActive]);

  // UI ACTIONS callbacks
  const addToCart = (productId: string) => {
    setCart(prev => {
      const current = prev[productId] || 0;
      return { ...prev, [productId]: current + 1 };
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => {
      const updated = { ...prev };
      delete updated[productId];
      return updated;
    });
  };

  const updateCartQty = (productId: string, quantity: number) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      // clip quantity to available stock buffer
      const finalQty = Math.min(product.stock, quantity);
      setCart(prev => ({ ...prev, [productId]: finalQty }));
    }
  };

  const clearCart = () => setCart({});

  const placeOrder = (orderPayload: Omit<Order, 'id' | 'createdAt'>) => {
    const nextOrderId = 'o-' + Math.floor(100 + Math.random() * 900);
    const dateStr = new Date().toISOString();

    const finalOrder: Order = {
      ...orderPayload,
      id: nextOrderId,
      createdAt: dateStr
    };

    // Deduct stock levels in product state
    const updatedProducts = products.map(product => {
      const orderedItem = orderPayload.items.find(it => it.productId === product.id);
      if (orderedItem) {
        return {
          ...product,
          stock: Math.max(0, product.stock - orderedItem.quantity)
        };
      }
      return product;
    });

    // Check for any stock falling below warning levels
    const newLogs: ActivityLog[] = [];
    orderPayload.items.forEach(item => {
      const prod = products.find(p => p.id === item.productId);
      if (prod) {
        const futureStock = Math.max(0, prod.stock - item.quantity);
        if (futureStock <= 5) {
          newLogs.push({
            id: 'l-alert-' + Date.now() + '-' + item.productId,
            type: 'low_stock',
            timestamp: dateStr,
            message: `STOCK ALERT: "${prod.title}" is running out.`,
            details: `Remaining stock is ${futureStock} ${prod.unit}. Managed by ${prod.farmerName}.`,
            farmerId: prod.farmerId,
            productId: prod.id
          });
        }
      }
    });

    const actionLog: ActivityLog = {
      id: 'l-custom-' + Date.now(),
      type: 'sale',
      timestamp: dateStr,
      message: `Direct Online Sale: Placed domestic order #${nextOrderId} worth ₦${orderPayload.totalAmount.toFixed(2)}.`,
      details: `Dispatched to ${orderPayload.buyerName} via ${orderPayload.paymentMethod}.`
    };

    setProducts(updatedProducts);
    setOrders(prev => [finalOrder, ...prev]);
    setLogs(prev => [actionLog, ...newLogs, ...prev]);
  };

  const updateOrderStatus = (orderId: string, nextStatus: Order['status']) => {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;

    const previousStatus = order.status;
    const dateStr = new Date().toISOString();

    // 1. Update Order status
    const updatedOrders = orders.map(o => {
      if (o.id === orderId) {
        return { ...o, status: nextStatus };
      }
      return o;
    });

    // 2. If status transitioned to "Completed" first time, disburse revenue to farmers
    let updatedFarmers = [...farmers];
    const logDetails: string[] = [];

    if (nextStatus === 'Completed' && previousStatus !== 'Completed') {
      order.items.forEach(item => {
        const farmerIdx = updatedFarmers.findIndex(f => f.id === item.farmerId);
        if (farmerIdx !== -1) {
          const farmer = updatedFarmers[farmerIdx];
          const cashShare = item.price * item.quantity;
          updatedFarmers[farmerIdx] = {
            ...farmer,
            totalEarnings: farmer.totalEarnings + cashShare
          };
          logDetails.push(`Disbursed ₦${cashShare.toFixed(2)} to ${farmer.name}'s agricultural registry wallet.`);
        }
      });
    }

    const actionLog: ActivityLog = {
      id: 'l-status-' + Date.now(),
      type: 'status_change',
      timestamp: dateStr,
      message: `Invoice #${orderId} changed: ${previousStatus} → ${nextStatus}.`,
      details: logDetails.length > 0 ? logDetails.join(' ') : `State compiled by active system administrator.`
    };

    setOrders(updatedOrders);
    setFarmers(updatedFarmers);
    setLogs(prev => [actionLog, ...prev]);
  };

  const restockProduct = (productId: string, qtyToAdd: number) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const dateStr = new Date().toISOString();
    const updatedProducts = products.map(p => {
      if (p.id === productId) {
        return {
          ...p,
          stock: p.stock + qtyToAdd,
          initialStock: Math.max(p.initialStock, p.stock + qtyToAdd)
        };
      }
      return p;
    });

    const actionLog: ActivityLog = {
      id: 'l-restock-' + Date.now(),
      type: 'restock',
      timestamp: dateStr,
      message: `Catalog Restock: "${product.title}" has been replenished by admin.`,
      details: `Added +${qtyToAdd} ${product.unit}. New inventory level: ${product.stock + qtyToAdd} ${product.unit}.`
    };

    setProducts(updatedProducts);
    setLogs(prev => [actionLog, ...prev]);
  };

  const deleteProduct = (productId: string) => {
    const product = products.find(p => p.id === productId);
    const dateStr = new Date().toISOString();

    const filtered = products.filter(p => p.id !== productId);
    const actionLog: ActivityLog = {
      id: 'l-delete-' + Date.now(),
      type: 'status_change',
      timestamp: dateStr,
      message: `Catalog Adjustment: Listing "${product?.title || 'Unknown'}" deleted off current season.`,
      details: `Removed by rural producer: ${product?.farmerName || 'Rural operator'}.`
    };

    setProducts(filtered);
    setLogs(prev => [actionLog, ...prev]);
  };

  const addNewFarmer = (farmerData: Omit<Farmer, 'id' | 'joinedDate' | 'totalEarnings' | 'rating' | 'verified'>) => {
    const newId = 'f' + (farmers.length + 1);
    const dateStr = new Date().toISOString();

    const newFarmer: Farmer = {
      ...farmerData,
      id: newId,
      joinedDate: dateStr.split('T')[0],
      totalEarnings: 0,
      rating: 5.0,
      verified: false
    };

    const actionLog: ActivityLog = {
      id: 'l-farmer-' + Date.now(),
      type: 'new_farmer' as any,
      timestamp: dateStr,
      message: `Producer Registered: welcome "${farmerData.name}" to Cooperative Collective!`,
      details: `Farmstead: "${farmerData.farmName}" situated in regional cluster: ${farmerData.region}.`
    };

    setFarmers(prev => [...prev, newFarmer]);
    setLogs(prev => [actionLog, ...prev]);
  };

  const uploadProduct = (productData: Omit<Product, 'id' | 'farmerId' | 'farmerName' | 'farmName' | 'region' | 'createdAt' | 'initialStock'>) => {
    const activeFarmerRecord = farmers.find(f => f.id === activeRole || f.id === productData.title); // backup lookup
    const targetFarmer = farmers.find(f => f.id === products.find(p => p.farmerId)?.farmerId) || farmers[0]; // fallback search
    
    // Safely trace current active session farmer
    const selectFarmerObj = farmers.find(f => f.id === (document.getElementById('select-active-farmer') as HTMLSelectElement)?.value) || targetFarmer;

    const newId = 'p' + (products.length + 1);
    const dateStr = new Date().toISOString();

    const finalProduct: Product = {
      ...productData,
      id: newId,
      farmerId: selectFarmerObj.id,
      farmerName: selectFarmerObj.name,
      farmName: selectFarmerObj.farmName,
      region: selectFarmerObj.region,
      initialStock: productData.stock,
      createdAt: dateStr
    };

    const actionLog: ActivityLog = {
      id: 'l-upload-' + Date.now(),
      type: 'new_product',
      timestamp: dateStr,
      message: `Harvest Upload: "${productData.title}" is now available to order!`,
      details: `Offered by ${selectFarmerObj.name} for ₦${productData.price.toFixed(2)} per ${productData.unit}.`
    };

    setProducts(prev => [finalProduct, ...prev]);
    setLogs(prev => [actionLog, ...prev]);
  };

  const toggleFarmerVerification = (farmerId: string) => {
    const farmer = farmers.find(f => f.id === farmerId);
    if (!farmer) return;

    const nextState = !farmer.verified;
    const dateStr = new Date().toISOString();

    const updatedFarmers = farmers.map(f => {
      if (f.id === farmerId) {
        return { ...f, verified: nextState };
      }
      return f;
    });

    const actionLog: ActivityLog = {
      id: 'l-verify-' + Date.now(),
      type: 'status_change',
      timestamp: dateStr,
      message: `Verified Credentials: "${farmer.name}" organic cert status changed.`,
      details: nextState ? `Cooperative verified: Certified Chemical-Free agricultural producer.` : `Audit notice: credential pending.`
    };

    setFarmers(updatedFarmers);
    setLogs(prev => [actionLog, ...prev]);
  };

  const clearAllHistory = () => {
    if (confirm('Reboot Application State? This will restore original seed data and wipe your custom simulated activity.')) {
      localStorage.clear();
      setProducts(INITIAL_PRODUCTS);
      setFarmers(INITIAL_FARMERS);
      setOrders(INITIAL_ORDERS);
      setLogs(INITIAL_LOGS);
      setCart({});
    }
  };

  // Count occurrences of safety alerts
  const lowStockCount = products.filter(p => p.stock <= 5).length;

  return (
    <div id="application-container" className="min-h-screen bg-cream flex flex-col justify-between font-sans">
      
      {/* Dynamic Header Navbar navigation */}
      <Navigation
        activeRole={activeRole}
        setActiveRole={setActiveRole}
        cartCount={(Object.values(cart) as number[]).reduce((a, b) => a + b, 0)}
        lowStockCount={lowStockCount}
        isSimulationActive={isSimulationActive}
        toggleSimulation={() => setIsSimulationActive(!isSimulationActive)}
      />

      {/* Main Workspace Frame container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* Tutor Guide / Interactive Banner Dashboard */}
        {showTour && (
          <div id="interactive-tour-banner" className="bg-brand-dark text-[#E8F3E9] rounded-2xl p-4 sm:p-5 relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm border border-brand-dark/20 animate-fade-in">
            <div className="space-y-1.5 max-w-2xl relative z-10">
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider bg-brand-primary text-white">
                <GraduationCap className="h-3 w-3 mr-1" /> Interactive Tour Guide
              </span>
              <h2 className="font-sans font-bold text-sm sm:text-base tracking-tight leading-tight text-white">
                Welcome to Farm2Market Direct E-Commerce Portal!
              </h2>
              <p className="font-sans text-xs text-[#E8F3E9]/80 leading-relaxed">
                We have built a dynamic direct-source farming supply chain app. You can switch your active role in the header to fully experience all aspects:
              </p>
              <ul className="text-[11px] font-sans text-[#E8F3E9]/90 list-disc list-inside space-y-1 pl-1">
                <li>🛒 <strong>Buy Produce:</strong> Choose ripe tomatoes, edit quantities, and place orders directly to track immediate stock deductions.</li>
                <li>🌾 <strong>Farmer Portal:</strong> Select a farmer from the dropdown. Restock your barns, edit descriptions, or add a beautiful product.</li>
                <li>📈 <strong>Admin Panel:</strong> Monitor low-stock indicators, verify organic certs, update order progress to Completed to distribute cash, or pause/resume the live simulated buyer order stream in real-time!</li>
              </ul>
            </div>
            <button
              onClick={() => setShowTour(false)}
              className="px-3 py-1.5 bg-brand-primary hover:bg-brand-primary/90 text-white rounded-lg text-xs font-semibold cursor-pointer shrink-0 border border-brand-primary/20 self-end md:self-center transition-all shadow-xs"
            >
              Close Tour Guide
            </button>
            
            {/* abstract graphical leaf pattern */}
            <Sprout className="absolute right-[-40px] bottom-[-40px] h-48 w-48 text-brand-primary/10 rotate-45 pointer-events-none" />
          </div>
        )}

        {/* View switching panel based on role */}
        {activeRole === 'buyer' && (
          <MarketplaceView
            products={products}
            farmers={farmers}
            cart={cart}
            addToCart={addToCart}
            removeFromCart={removeFromCart}
            updateCartQty={updateCartQty}
            clearCart={clearCart}
            placeOrder={placeOrder}
          />
        )}

        {activeRole === 'farmer' && (
          <FarmerPortalView
            farmers={farmers}
            products={products}
            addNewFarmer={addNewFarmer}
            uploadProduct={uploadProduct}
            updateStock={(pId, nextVal) => {
              const dateStr = new Date().toISOString();
              const oldProd = products.find(p => p.id === pId);
              const updated = products.map(p => p.id === pId ? { ...p, stock: nextVal } : p);
              const actionLog: ActivityLog = {
                id: 'l-stock-update-' + Date.now(),
                type: 'restock',
                timestamp: dateStr,
                message: `Farmer Restock: "${oldProd?.title}" adjusted to ${nextVal} units.`,
                details: `Updated by rural farmer owner: ${oldProd?.farmerName}.`
              };
              setProducts(updated);
              setLogs(prev => [actionLog, ...prev]);
            }}
            deleteProduct={deleteProduct}
          />
        )}

        {activeRole === 'admin' && (
          <AdminDashboardView
            products={products}
            farmers={farmers}
            orders={orders}
            logs={logs}
            isSimulationActive={isSimulationActive}
            updateOrderStatus={updateOrderStatus}
            restockProduct={restockProduct}
            toggleFarmerVerification={toggleFarmerVerification}
            clearAllHistory={clearAllHistory}
          />
        )}

      </main>

      {/* Styled Footer */}
      <footer id="app-footer" className="bg-white border-t border-brand-dark/10 py-6 mt-12 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center text-xs text-brand-dark/70 font-sans font-medium gap-4">
          <div className="flex items-center space-x-2">
            <div className="bg-brand-light text-brand-primary p-1.5 rounded-lg">
              <Sprout className="h-4 w-4" />
            </div>
            <span>Farm2Market Direct Online Co-operative © 2026. Empowering Rural Producers.</span>
          </div>
          <div className="flex space-x-4 text-[11px] items-center">
            <span>Active UTC: <strong className="text-brand-dark font-mono">2026-05-22 22:28:33</strong></span>
            <span>•</span>
            <span className="flex items-center gap-1">Database: <strong className="text-brand-primary font-bold">Sync Live</strong></span>
          </div>
        </div>
      </footer>
    </div>
  );
}
