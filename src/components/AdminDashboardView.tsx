/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { BarChart3, TrendingUp, AlertTriangle, Radio, Users, CheckCircle, Package, Clock, Filter, Sparkles } from 'lucide-react';
import { Product, Farmer, Order, ActivityLog, Category } from '../types';

interface AdminDashboardViewProps {
  products: Product[];
  farmers: Farmer[];
  orders: Order[];
  logs: ActivityLog[];
  isSimulationActive: boolean;
  updateOrderStatus: (orderId: string, nextStatus: Order['status']) => void;
  restockProduct: (productId: string, newQty: number) => void;
  toggleFarmerVerification: (farmerId: string) => void;
  clearAllHistory: () => void;
}

export function AdminDashboardView({
  products,
  farmers,
  orders,
  logs,
  isSimulationActive,
  updateOrderStatus,
  restockProduct,
  toggleFarmerVerification,
  clearAllHistory
}: AdminDashboardViewProps) {
  const [statusFilter, setStatusFilter] = useState<'All' | Order['status']>('All');

  // Math aggregates
  const totalRevenue = orders
    .filter(o => o.status !== 'Cancelled')
    .reduce((acc, o) => acc + o.totalAmount, 0);

  const pendingOrdersCount = orders.filter(o => o.status !== 'Completed' && o.status !== 'Cancelled').length;
  
  // Real-time Critical Low Stock Calculations
  const lowStockItems = products.filter(p => p.stock <= 5);

  // Filter orders
  const filteredOrders = orders.filter(o => statusFilter === 'All' || o.status === statusFilter);

  // Simple format helper
  const formatTime = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    } catch {
      return isoString;
    }
  };

  return (
    <div id="admin-viewport" className="space-y-6 my-6">

      {/* Aggregate Metrics Grid */}
      <div id="admin-metrics-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Metric 1: Grand Gross revenue */}
        <div className="bg-white rounded-2xl p-5 border border-brand-dark/10 shadow-xs space-y-2 relative overflow-hidden group">
          <div className="flex justify-between items-center">
            <span className="text-xs font-sans font-medium text-brand-dark/60">Gross Sales Value</span>
            <div className="bg-brand-light text-brand-primary p-1.5 rounded-lg border border-brand-primary/15">
              <TrendingUp className="h-4 w-4" />
            </div>
          </div>
          <div className="space-y-1">
            <h4 className="text-2xl font-bold font-mono text-brand-dark">
              ₦{totalRevenue.toFixed(2)}
            </h4>
            <p className="text-[10px] text-brand-primary font-semibold flex items-center">
              ● Live transactions stream
            </p>
          </div>
        </div>

        {/* Metric 2: Pending Orders */}
        <div className="bg-white rounded-2xl p-5 border border-brand-dark/10 shadow-xs space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-xs font-sans font-medium text-brand-dark/60">Pending Assembly</span>
            <div className="bg-amber-50 text-amber-600 p-1.5 rounded-lg border border-amber-100">
              <Clock className="h-4 w-4" />
            </div>
          </div>
          <div className="space-y-1">
            <h4 className="text-2xl font-bold font-mono text-brand-dark">
              {pendingOrdersCount}
            </h4>
            <p className="text-[10px] text-amber-700 font-semibold">
              Fulfillment pipeline
            </p>
          </div>
        </div>

        {/* Metric 3: Active Farmers connected */}
        <div className="bg-white rounded-2xl p-5 border border-brand-dark/10 shadow-xs space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-xs font-sans font-medium text-brand-dark/60">Active Farmers</span>
            <div className="bg-brand-light text-brand-primary p-1.5 rounded-lg border border-brand-primary/15">
              <Users className="h-4 w-4" />
            </div>
          </div>
          <div className="space-y-1">
            <h4 className="text-2xl font-bold font-mono text-brand-dark">
              {farmers.length}
            </h4>
            <p className="text-[10px] text-brand-primary font-medium">
              Registered farmsteads
            </p>
          </div>
        </div>

        {/* Metric 4: Direct Catalogue Size */}
        <div className="bg-white rounded-2xl p-5 border border-brand-dark/10 shadow-xs space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-xs font-sans font-medium text-brand-dark/60">Produce Varieties</span>
            <div className="bg-brand-light text-brand-primary p-1.5 rounded-lg border border-brand-primary/15">
              <Package className="h-4 w-4" />
            </div>
          </div>
          <div className="space-y-1">
            <h4 className="text-2xl font-bold font-mono text-brand-dark">
              {products.length}
            </h4>
            <p className="text-[10px] text-brand-primary font-medium">
              Unique crops listed
            </p>
          </div>
        </div>
      </div>

      {/* Real-time Inventory tracking & Alert section */}
      <div id="admin-realtime-tracking-row" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Real-time STOCK LEVEL EXTREMEM BUFFER TRACKER (7 Cols wide) */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-gray-100 shadow-xs space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-gray-50">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5 text-amber-500" />
              <h3 className="font-sans font-bold text-gray-900 text-sm tracking-tight">
                Real-Time Safety Buffer & Inventory Alerts
              </h3>
            </div>
            <span className="text-xs font-mono font-bold bg-amber-50 text-amber-800 px-2 py-0.5 rounded-full border border-amber-100">
              {lowStockItems.length} Warnings
            </span>
          </div>

          {lowStockItems.length === 0 ? (
            <div className="py-12 text-center text-gray-400 space-y-1">
              <CheckCircle className="h-10 w-10 text-emerald-450 mx-auto text-emerald-500 mb-2" />
              <p className="font-sans text-xs font-semibold">Healthy Inventory Stock levels</p>
              <p className="font-sans text-[10px]">No active products have fallen below the 5-buffer safety line.</p>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-[11px] font-sans text-gray-500 leading-tight">
                Administrators can monitor and resolve stock bottlenecks. Click +20 to simulate crop arrival / restock immediately:
              </p>
              <div className="max-h-72 overflow-y-auto space-y-2 pr-1 scrollbar-thin">
                {lowStockItems.map(item => {
                  const percentLeft = Math.max(0, Math.min(100, (item.stock / (item.initialStock || 30)) * 100));
                  const isCritical = item.stock <= 2;

                  return (
                    <div
                      key={item.id}
                      className={`p-3 rounded-xl border flex items-center justify-between gap-4 transition-all ${
                        isCritical
                          ? 'bg-red-50/50 border-red-100'
                          : 'bg-amber-50/50 border-amber-100'
                      }`}
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-1.5">
                          <span className={`w-2 h-2 rounded-full ${isCritical ? 'bg-red-650 bg-red-550 bg-red-600 animate-ping' : 'bg-amber-500'}`} />
                          <h5 className="font-sans font-bold text-gray-900 text-xs truncate">
                            {item.title}
                          </h5>
                          <span className="text-[9px] font-mono text-gray-400">
                            (ID: {item.id})
                          </span>
                        </div>
                        <p className="text-[10px] text-gray-500 mt-0.5 font-medium truncate">
                          Producer: <strong className="text-gray-700">{item.farmerName}</strong> ({item.farmName})
                        </p>
                        
                        {/* Dynamic percentage bar */}
                        <div className="w-full bg-gray-100 h-1.5 rounded-full mt-2 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all ${isCritical ? 'bg-red-500' : 'bg-amber-500'}`}
                            style={{ width: `${percentLeft}%` }}
                          />
                        </div>
                      </div>

                      <div className="flex items-center space-x-3 shrink-0">
                        <div className="text-right">
                          <span className="text-[10px] text-gray-400 block font-sans">Current</span>
                          <span className={`text-xs font-mono font-bold ${isCritical ? 'text-red-600' : 'text-amber-700'}`}>
                            {item.stock} {item.unit}
                          </span>
                        </div>
                        <button
                          onClick={() => restockProduct(item.id, 20)}
                          className={`px-2.5 py-1 rounded-lg text-[10px] font-sans font-bold border transition-all cursor-pointer ${
                            isCritical
                              ? 'bg-red-600 border-red-500 text-white hover:bg-red-700'
                              : 'bg-amber-500 border-amber-400 text-white hover:bg-amber-600'
                          }`}
                        >
                          +20 Stock
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>        {/* Real-time TRANSACTION LOG TERMINAL (5 Cols wide) */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-brand-dark/10 shadow-xs flex flex-col justify-between space-y-4">
          <div>
            <div className="flex justify-between items-center pb-2 border-b border-brand-dark/5">
              <h3 className="font-sans font-bold text-brand-dark text-sm tracking-tight flex items-center space-x-2">
                <Radio className="h-4 w-4 text-brand-primary animate-pulse" />
                <span>Simulated Activity Log Tracker</span>
              </h3>
              <span className="text-[10px] font-mono font-bold bg-brand-light text-brand-primary px-2 py-0.5 rounded-lg border border-brand-primary/10">
                {isSimulationActive ? '● LINK LIVE' : 'PAUSED'}
              </span>
            </div>

            <p className="text-[10px] font-sans text-brand-dark/60 mt-2 mb-3 leading-tight">
              Real-time activity logs populated automatically as orders occur. You can click "Live Simulation" in header to watch orders stream in!
            </p>

            <div className="space-y-3 max-h-64 overflow-y-auto pr-1 scrollbar-thin text-left">
              {logs.map((log) => {
                let badgeStyle = 'bg-gray-100 text-gray-600';
                if (log.type === 'sale') badgeStyle = 'bg-brand-light text-brand-primary border border-brand-primary/10';
                if (log.type === 'low_stock') badgeStyle = 'bg-red-50 text-red-808 border border-red-105 text-red-705 text-red-700';
                if (log.type === 'restock') badgeStyle = 'bg-blue-50 text-blue-700 border border-blue-100';
                if (log.type === 'new_product') badgeStyle = 'bg-purple-50 text-purple-700 border border-purple-100';

                return (
                  <div key={log.id} className="text-[11px] bg-brand-light/20 p-2.5 rounded-xl border border-brand-dark/5 space-y-1">
                    <div className="flex justify-between items-center">
                      <span className={`text-[9px] uppercase tracking-wider font-sans font-bold px-1.5 py-0.5 rounded ${badgeStyle}`}>
                        {log.type}
                      </span>
                      <span className="text-[9px] font-mono text-brand-dark/40">
                        {formatTime(log.timestamp)}
                      </span>
                    </div>
                    <p className="font-semibold text-brand-dark leading-tight font-sans">
                      {log.message}
                    </p>
                    {log.details && (
                      <p className="text-[10px] text-brand-dark/60 font-sans italic">
                        {log.details}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-2 border-t border-brand-dark/5 flex justify-between">
            <button
              onClick={clearAllHistory}
              className="text-[10px] font-sans font-bold text-red-500 hover:text-red-750 hover:underline cursor-pointer"
            >
              Reset Application State
            </button>
          </div>
        </div>
      </div>

      {/* SALES & DIRECT ORDERS dispatch control center */}
      <div id="admin-orders-dispatch-panel" className="bg-white rounded-2xl p-6 border border-brand-dark/10 shadow-xs space-y-4">
        
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-2 border-b border-brand-dark/5">
          <div>
            <h3 className="font-sans font-bold text-brand-dark text-sm tracking-tight">
              Order Fulfillment Pipeline & Invoicing
            </h3>
            <p className="text-[11px] font-sans text-brand-dark/60">
              Update order statuses here. When marked as <strong className="text-brand-primary">Completed</strong>, funds are automatically distributed to rural producers' wallets!
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <Filter className="h-3.5 w-3.5 text-brand-dark/40" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="bg-brand-light/35 border border-brand-dark/15 focus:ring-1 focus:ring-brand-primary/45 rounded-lg px-2.5 py-1 text-xs font-sans font-medium text-brand-dark outline-none cursor-pointer"
            >
              <option value="All">All Invoices</option>
              <option value="Pending">Pending</option>
              <option value="Assembling">Assembling</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        {filteredOrders.length === 0 ? (
          <div className="py-12 text-center text-brand-dark/40">
            <p className="font-sans text-xs">No transaction invoices match this status.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left font-sans text-xs">
              <thead>
                <tr className="text-brand-dark/45 font-bold border-b border-brand-dark/5">
                  <th className="pb-3 text-left">Invoice ID</th>
                  <th className="pb-3 text-left">Customer / Destination</th>
                  <th className="pb-3 text-left">Crop Particulars</th>
                  <th className="pb-3 text-right">Invoice Sum</th>
                  <th className="pb-3 text-center">Payment Carrier</th>
                  <th className="pb-3 text-right">Delivery Status Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-dark/5">
                {filteredOrders.map(order => (
                  <tr key={order.id} className="hover:bg-brand-light/25 transition-colors">
                    
                    {/* Invoice ID */}
                    <td className="py-4">
                      <span className="font-mono font-bold text-brand-dark">
                        #{order.id}
                      </span>
                      <span className="text-[10px] text-brand-dark/50 font-sans block mt-0.5">
                        {formatTime(order.createdAt)}
                      </span>
                    </td>

                    {/* Customer */}
                    <td className="py-4 pr-3 max-w-[180px]">
                      <p className="font-semibold text-brand-dark leading-tight">
                        {order.buyerName}
                      </p>
                      <p className="text-[10px] text-brand-dark/60 leading-tight">
                        {order.buyerPhone}
                      </p>
                      <span className="text-[10px] text-brand-dark/50 truncate block">
                        {order.buyerLocation}
                      </span>
                    </td>

                    {/* Crops list items detailed breakdown */}
                    <td className="py-4 pr-3 max-w-[240px]">
                      <div className="space-y-1">
                        {order.items.map((it, idx) => (
                          <div key={idx} className="flex justify-between items-center text-[11px] text-brand-dark/80 bg-brand-light/40 px-2 py-0.5 rounded-lg border border-brand-dark/5">
                            <span className="truncate font-medium">{it.productTitle}</span>
                            <span className="font-mono font-bold shrink-0 ml-1.5 text-brand-dark/55">
                              x{it.quantity} {it.unit}
                            </span>
                          </div>
                        ))}
                      </div>
                    </td>

                    {/* Total Amount of order */}
                    <td className="py-4 text-right font-mono font-bold text-brand-primary text-sm">
                      ₦{order.totalAmount.toFixed(2)}
                    </td>

                    {/* Payment Gate mode */}
                    <td className="py-4 text-center">
                      <span className="inline-block px-2 py-0.5 rounded-full text-[10px] uppercase font-bold bg-brand-light/40 border border-brand-dark/5 text-brand-dark/75">
                        {order.paymentMethod === 'Mobile Money (M-Pesa)' ? '🟢 M-Pesa' : ' COD'}
                      </span>
                    </td>

                    {/* Dropdown status update action */}
                    <td className="py-4 text-right">
                      <select
                        id={`status-dropdown-${order.id}`}
                        value={order.status}
                        onChange={(e) => updateOrderStatus(order.id, e.target.value as any)}
                        className={`text-xs font-sans font-bold px-3 py-1.5 rounded-xl border focus:ring-1 focus:outline-none focus:ring-brand-primary/20 shadow-xs cursor-pointer outline-none ${
                          order.status === 'Completed'
                            ? 'bg-brand-light border-brand-primary/20 text-brand-primary'
                            : order.status === 'Cancelled'
                            ? 'bg-red-50 border-red-100 text-red-700'
                            : order.status === 'In Transit'
                            ? 'bg-blue-50 border-blue-100 text-blue-700'
                            : 'bg-amber-50 border-amber-100 text-amber-700'
                        }`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Assembling">Assembling</option>
                        <option value="In Transit">In Transit</option>
                        <option value="Completed">✓ Completed</option>
                        <option value="Cancelled">✗ Cancelled</option>
                      </select>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
         {/* RURAL PRODUCER DIRECTORY LEDGER */}
      <div id="admin-farmers-ledger" className="bg-white rounded-2xl p-6 border border-brand-dark/10 shadow-xs space-y-4">
        <div className="pb-2 border-b border-brand-dark/5">
          <h3 className="font-sans font-bold text-brand-dark text-sm tracking-tight">
            Cooperative Producer Registry & Verifications
          </h3>
          <p className="text-[11px] font-sans text-brand-dark/60">
            Audit rural agricultural suppliers registered with the Farm2Market platform. Help them achieve organic certified badges.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {farmers.map(farmer => (
            <div key={farmer.id} className="bg-brand-light/35 p-4 rounded-2xl border border-brand-dark/5 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <img
                    src={farmer.avatarUrl}
                    alt={farmer.name}
                    className="w-10 h-10 rounded-full object-cover shrink-0 border border-brand-dark/10"
                    referrerPolicy="no-referrer"
                  />
                  <div className="min-w-0">
                    <h5 className="font-sans font-bold text-brand-dark text-xs truncate leading-tight">
                      {farmer.name}
                    </h5>
                    <p className="text-[10px] text-brand-dark/60 truncate mt-0.5">
                      {farmer.farmName}
                    </p>
                    <p className="text-[9px] text-brand-dark/50">
                      {farmer.region}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[10px] font-sans pt-2 border-t border-brand-dark/5">
                  <div>
                    <span className="text-brand-dark/50 block">Earnings:</span>
                    <strong className="font-mono font-bold text-brand-dark">₦{farmer.totalEarnings.toFixed(2)}</strong>
                  </div>
                  <div>
                    <span className="text-brand-dark/50 block">Score:</span>
                    <strong className="text-brand-dark font-bold flex items-center">
                      ★ {farmer.rating.toFixed(2)}
                    </strong>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-brand-dark/5 flex justify-between items-center bg-transparent">
                <span className={`text-[9px] uppercase tracking-wider font-bold px-2.5 py-0.5 rounded-full ${
                  farmer.verified 
                    ? 'bg-brand-primary/10 text-brand-primary'
                    : 'bg-brand-dark/10 text-brand-dark/60'
                }`}>
                  {farmer.verified ? 'Certified Organic' : 'Standard Partner'}
                </span>

                <button
                  onClick={() => toggleFarmerVerification(farmer.id)}
                  className={`px-3 py-1 rounded-lg text-[10px] font-sans font-bold border transition-all cursor-pointer ${
                    farmer.verified
                      ? 'bg-white border-orange-200 text-orange-600 hover:bg-orange-50'
                      : 'bg-brand-primary border-brand-primary/90 text-white hover:bg-brand-primary/95 shadow-sm'
                  }`}
                >
                  {farmer.verified ? 'Revoke Cert' : 'Verify Organic'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      </div>

    </div>
  );
}
