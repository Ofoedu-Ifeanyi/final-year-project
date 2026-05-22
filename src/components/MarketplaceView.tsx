/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Search, MapPin, Tag, ShoppingCart, Plus, Minus, Trash2, CheckCircle, Info, Landmark } from 'lucide-react';
import { Product, Category, Farmer, OrderItem, Order } from '../types';
import { CATEGORIES, POPULAR_REGIONS } from '../data';

interface MarketplaceViewProps {
  products: Product[];
  farmers: Farmer[];
  cart: { [productId: string]: number };
  addToCart: (productId: string) => void;
  removeFromCart: (productId: string) => void;
  updateCartQty: (productId: string, quantity: number) => void;
  clearCart: () => void;
  placeOrder: (order: Omit<Order, 'id' | 'createdAt'>) => void;
}

export function MarketplaceView({
  products,
  farmers,
  cart,
  addToCart,
  removeFromCart,
  updateCartQty,
  clearCart,
  placeOrder
}: MarketplaceViewProps) {
  // Filters State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [selectedRegion, setSelectedRegion] = useState<string>('All');
  const [onlyOrganic, setOnlyOrganic] = useState(false);

  // Cart/Checkout Details State
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [buyerName, setBuyerName] = useState('');
  const [buyerPhone, setBuyerPhone] = useState('');
  const [buyerLocation, setBuyerLocation] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'Mobile Money (M-Pesa)' | 'Cash on Delivery' | 'Card'>('Mobile Money (M-Pesa)');
  
  // Success order notification modal
  const [lastPlacedOrder, setLastPlacedOrder] = useState<Omit<Order, 'id' | 'createdAt'> | null>(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Selected Product Detail Modal State
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Filtered Products Calculation
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.farmerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesRegion = selectedRegion === 'All' || product.region === selectedRegion;
    const matchesOrganic = !onlyOrganic || product.isOrganic;
    return matchesSearch && matchesCategory && matchesRegion && matchesOrganic;
  });

  // Unique list of cart products
  const cartItems: { product: Product; qty: number }[] = Object.entries(cart)
    .map(([id, qty]) => {
      const product = products.find(p => p.id === id);
      return product && qty > 0 ? { product, qty } : null;
    })
    .filter((item): item is { product: Product; qty: number } => item !== null);

  const cartTotal = cartItems.reduce((acc, item) => acc + item.product.price * item.qty, 0);
  const totalCartCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyerName || !buyerPhone || !buyerLocation) {
      alert('Please fill out all order checkout fields!');
      return;
    }

    const orderItems: OrderItem[] = cartItems.map(item => ({
      productId: item.product.id,
      productTitle: item.product.title,
      price: item.product.price,
      quantity: item.qty,
      unit: item.product.unit,
      farmerId: item.product.farmerId,
      farmerName: item.product.farmerName
    }));

    const orderPayload = {
      buyerName,
      buyerPhone,
      buyerLocation,
      items: orderItems,
      totalAmount: cartTotal,
      paymentMethod,
      status: 'Pending' as const
    };

    placeOrder(orderPayload);
    setLastPlacedOrder(orderPayload);
    setIsCheckoutOpen(false);
    setShowSuccessModal(true);

    // Reset checkout form and cart
    setBuyerName('');
    setBuyerPhone('');
    setBuyerLocation('');
    clearCart();
  };

  return (
    <div id="marketplace-viewport" className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-6">
      
      {/* Search & Left Filtering Column (3 Cols wide) */}
      <div id="marketplace-filter-col" className="lg:col-span-3 space-y-6">
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs space-y-6">
          <div>
            <h3 className="font-sans font-bold text-gray-900 text-sm tracking-tight mb-3">
              Search Local Harvests
            </h3>
            <div className="relative">
              <input
                id="input-product-search"
                type="text"
                placeholder="Search crops, honey, apples..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-gray-50 hover:bg-gray-100/70 focus:bg-white rounded-xl border border-gray-200 focus:outline-emerald-600 focus:ring-1 focus:ring-emerald-500/20 font-sans text-sm"
              />
              <Search className="absolute left-3 top-2.5 h-4.5 w-4.5 text-gray-400" />
            </div>
          </div>

          <div>
            <h3 className="font-sans font-bold text-gray-900 text-sm tracking-tight mb-2">
              Region / Area
            </h3>
            <div className="flex flex-col space-y-1">
              <button
                onClick={() => setSelectedRegion('All')}
                className={`text-left px-3 py-1.5 rounded-lg text-xs font-sans font-medium transition-all ${
                  selectedRegion === 'All'
                    ? 'bg-brand-primary text-white shadow-xs'
                    : 'text-brand-dark/70 hover:bg-brand-light/30'
                }`}
              >
                All Regions
              </button>
              {POPULAR_REGIONS.map(region => (
                <button
                  key={region}
                  onClick={() => setSelectedRegion(region)}
                  className={`flex items-center justify-between text-left px-3 py-1.5 rounded-lg text-xs font-sans font-medium transition-all ${
                    selectedRegion === region
                      ? 'bg-brand-primary text-white shadow-xs'
                      : 'text-brand-dark/70 hover:bg-brand-light/30'
                  }`}
                >
                  <span className="truncate">{region}</span>
                  <MapPin className="h-3 w-3 opacity-60" />
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-brand-dark/10">
            <label className="flex items-center space-x-2.5 cursor-pointer selection:bg-transparent">
              <input
                id="checkbox-organic-filter"
                type="checkbox"
                checked={onlyOrganic}
                onChange={(e) => setOnlyOrganic(e.target.checked)}
                className="h-4 w-4 rounded-sm border-brand-dark/20 text-brand-primary focus:ring-brand-primary"
              />
              <span className="font-sans text-xs font-semibold text-brand-dark">
                🌱 Pure Organic / Chemical-Free
              </span>
            </label>
          </div>
        </div>

        {/* Dynamic Cart Summary Widget in Left Column */}
        <div id="cart-sidebar-card" className="bg-white rounded-2xl p-6 border border-brand-dark/10 shadow-xs">
          <div className="flex justify-between items-center mb-4 pb-2 border-b border-brand-dark/5">
            <h3 className="font-sans font-bold text-brand-dark text-sm tracking-tight flex items-center space-x-2">
              <ShoppingCart className="h-4 w-4 text-brand-primary" />
              <span>Shopping Cart</span>
            </h3>
            <span className="text-xs font-mono font-medium text-brand-dark/60 bg-brand-light px-2 py-0.5 rounded-full">
              {totalCartCount} items
            </span>
          </div>

          {cartItems.length === 0 ? (
            <div className="py-6 text-center text-gray-400">
              <p className="font-sans text-xs">Your basket is empty.</p>
              <p className="font-sans text-[10px] mt-1">Add fresh crops from the right grid.</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="max-h-64 overflow-y-auto space-y-3 pr-1 scrollbar-thin">
                {cartItems.map(({ product, qty }) => (
                  <div key={product.id} className="flex items-center justify-between gap-2 bg-gray-50 p-2 rounded-xl text-xs">
                    <div className="flex-1 min-w-0">
                      <p className="font-sans font-semibold text-gray-900 truncate">{product.title}</p>
                      <p className="font-sans text-[10px] text-gray-500">
                        ₦{product.price.toFixed(2)} / {product.unit}
                      </p>
                    </div>
                    {/* Stepper qty controls */}
                    <div className="flex items-center space-x-1">
                      <button
                        onClick={() => updateCartQty(product.id, qty - 1)}
                        className="bg-white hover:bg-gray-100 border border-gray-200 p-0.5 rounded-md text-gray-500 cursor-pointer"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="font-mono font-semibold px-1 min-w-[14px] text-center">{qty}</span>
                      <button
                        onClick={() => updateCartQty(product.id, qty + 1)}
                        disabled={qty >= product.stock}
                        className="bg-white hover:bg-gray-100 border border-gray-200 p-0.5 rounded-md text-gray-500 disabled:opacity-40 cursor-pointer"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(product.id)}
                      className="text-red-500 hover:text-red-700 p-1 rounded-md"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-gray-100 space-y-2">
                <div className="flex justify-between text-xs font-sans">
                  <span className="text-brand-dark/60">Subtotal:</span>
                  <span className="font-bold text-brand-dark">₦{cartTotal.toFixed(2)}</span>
                </div>
                <button
                  id="btn-open-checkout"
                  onClick={() => setIsCheckoutOpen(true)}
                  className="w-full bg-brand-primary hover:bg-brand-primary/90 text-white py-2 rounded-xl text-xs font-sans font-bold flex items-center justify-center space-x-1.5 transition-all shadow-sm"
                >
                  <span>Place Direct Order</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Browse Grid Column (9 Cols wide) */}
      <div id="marketplace-grid-col" className="lg:col-span-9 space-y-6">
        
        {/* Category horizontal scrolling bar */}
        <div className="bg-white p-2.5 rounded-2xl border border-brand-dark/10 shadow-xs flex items-center space-x-2 overflow-x-auto scrollbar-none">
          <button
            onClick={() => setSelectedCategory('All')}
            className={`px-4 py-2 rounded-xl text-xs font-sans font-semibold shrink-0 transition-all ${
              selectedCategory === 'All'
                ? 'bg-brand-primary text-white shadow-xs'
                : 'text-brand-dark/70 hover:bg-brand-light/40'
            }`}
          >
            🌽 All Harvests
          </button>
          {CATEGORIES.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-xl text-xs font-sans font-semibold shrink-0 transition-all ${
                selectedCategory === category
                  ? 'bg-brand-primary text-white shadow-xs'
                  : 'text-brand-dark/70 hover:bg-brand-light/40'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Counter of active products */}
        <div className="flex justify-between items-center px-2">
          <p className="font-sans text-xs text-gray-500 font-medium">
            Showing <span className="font-semibold text-gray-800">{filteredProducts.length}</span> native items
          </p>
          <div className="flex space-x-2 text-xs text-gray-400">
            <span>Filter Category: <strong className="text-gray-700 font-semibold">{selectedCategory}</strong></span>
            <span>•</span>
            <span>Region: <strong className="text-gray-700 font-semibold">{selectedRegion}</strong></span>
          </div>
        </div>

        {/* Product Catalog Grid */}
        {filteredProducts.length === 0 ? (
          <div id="no-products-view" className="bg-white border border-gray-100 rounded-3xl p-16 text-center space-y-4 shadow-xs">
            <div className="bg-amber-50 rounded-2xl p-4 w-14 h-14 mx-auto border border-amber-100 flex items-center justify-center text-amber-600">
              <Info className="h-6 w-6" />
            </div>
            <h3 className="font-sans font-bold text-gray-900 text-lg">No Produce Matches</h3>
            <p className="font-sans text-sm text-gray-500 max-w-md mx-auto">
              We couldn't find any listings matching your active filters. Try removing your agricultural filters or look in another region.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setSelectedRegion('All');
                setOnlyOrganic(false);
              }}
              className="px-4 py-2 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-xl text-xs font-sans font-bold hover:bg-emerald-100 transition-all cursor-pointer"
            >
              Reset Search Filters
            </button>
          </div>
        ) : (
          <div id="products-catalog-grid" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredProducts.map(product => {
              const qtyInCart = cart[product.id] || 0;
              const isLowStock = product.stock <= 5 && product.stock > 0;
              const isOutOfStock = product.stock === 0;

              return (
                <div
                  key={product.id}
                  id={`product-card-${product.id}`}
                  className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col group justify-between"
                >
                  <div>
                    {/* Visual Card Image Cover */}
                    <div className="relative aspect-[4/3] bg-gray-50 overflow-hidden">
                      <img
                        src={product.imageUrl}
                        alt={product.title}
                        className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      {/* Organic Ribbon Badge */}
                      {product.isOrganic && (
                        <div className="absolute top-3 left-3 bg-emerald-600/95 backdrop-blur-md text-white px-2 py-0.5 rounded-lg text-[10px] uppercase tracking-wider font-bold shadow-xs">
                          Organic
                        </div>
                      )}
                      {/* Price Tag Overlay */}
                      <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-md text-gray-900 px-3 py-1 rounded-xl text-xs font-mono font-bold border border-gray-100/50 shadow-sm">
                        ₦{product.price.toFixed(2)}
                      </div>
                    </div>

                    {/* Card Description and metadata */}
                    <div className="p-4 space-y-2.5">
                      <div className="flex justify-between items-start gap-2">
                        <div>
                          <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-brand-primary bg-brand-light px-2 py-0.5 rounded">
                            {product.category}
                          </span>
                          <h4 className="font-sans font-bold text-brand-dark text-sm tracking-tight mt-1 line-clamp-1 group-hover:text-brand-primary">
                            {product.title}
                          </h4>
                        </div>
                      </div>

                      {/* Brief text description */}
                      <p className="font-sans text-xs text-gray-500 line-clamp-2 min-h-[32px]">
                        {product.description}
                      </p>

                      {/* Farmer info sub-section */}
                      <div className="bg-gray-50/80 p-2.5 rounded-xl flex items-center space-x-3 border border-gray-100/50">
                        {/* Farmer avatar */}
                        <div className="w-8 h-8 rounded-lg bg-gray-200 overflow-hidden shrink-0 border border-gray-200">
                          {/* Fetch related farmer profile to display real image if matches */}
                          {(() => {
                            const matchedFarmer = farmers.find(f => f.id === product.farmerId);
                            return (
                              <img
                                src={matchedFarmer?.avatarUrl || "https://images.unsplash.com/photo-1589156280159-27698a70f29e?auto=format&fit=crop&w=80&q=80"}
                                alt={product.farmerName}
                                className="w-full h-full object-cover"
                                referrerPolicy="no-referrer"
                              />
                            );
                          })()}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-sans text-[11px] font-bold text-gray-800 leading-tight truncate">
                            {product.farmerName}
                          </p>
                          <p className="font-sans text-[10px] text-gray-500 flex items-center truncate">
                            <MapPin className="h-2.5 w-2.5 mr-0.5 text-gray-400" />
                            {product.farmName} ({product.region})
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Pricing per unit, dynamic stock indicator & action triggers */}
                  <div className="p-4 pt-0 border-t border-gray-50 mt-auto">
                    <div className="flex justify-between items-center py-2.5">
                      <div className="text-[11px] font-sans text-gray-400">
                        Sold by <span className="font-mono font-medium text-gray-650 text-gray-800">{product.unit}</span>
                      </div>
                      
                      {/* Inventory notification color tracker */}
                      <div>
                        {isOutOfStock ? (
                          <span className="text-[10px] bg-red-50 text-red-700 font-sans font-bold px-2 py-0.5 rounded-full border border-red-100">
                            Sold Out
                          </span>
                        ) : isLowStock ? (
                          <span className="text-[10px] bg-amber-50 text-amber-700 font-sans font-bold px-2 py-0.5 rounded-full border border-amber-100 animate-pulse">
                            Only {product.stock} left
                          </span>
                        ) : (
                          <span className="text-[10px] bg-brand-light text-brand-primary font-sans font-bold px-2 py-0.5 rounded-full border border-brand-primary/20">
                            {product.stock} available
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <button
                        onClick={() => setSelectedProduct(product)}
                        className="flex-1 bg-gray-50 hover:bg-gray-100 text-gray-700 py-2 rounded-xl text-xs font-sans font-bold transition-all border border-gray-200 cursor-pointer text-center"
                      >
                        Info
                      </button>

                      {isOutOfStock ? (
                        <button
                          disabled
                          className="flex-[2] bg-gray-100 text-gray-400 py-2 rounded-xl text-xs font-sans font-bold cursor-not-allowed"
                        >
                          Out of Stock
                        </button>
                      ) : qtyInCart > 0 ? (
                        <div className="flex-[2] flex items-center justify-between bg-brand-light border border-brand-primary/25 rounded-xl px-2">
                          <button
                            onClick={() => updateCartQty(product.id, qtyInCart - 1)}
                            className="text-brand-primary hover:bg-brand-light p-1 rounded-md"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="font-mono font-bold text-xs text-brand-dark px-1">
                            {qtyInCart} in Cart
                          </span>
                          <button
                            onClick={() => updateCartQty(product.id, qtyInCart + 1)}
                            disabled={qtyInCart >= product.stock}
                            className="text-brand-primary hover:bg-brand-light p-1 rounded-md disabled:opacity-40"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => addToCart(product.id)}
                          className="flex-[2] bg-brand-primary hover:bg-brand-primary/95 text-white py-2 rounded-xl text-xs font-sans font-bold flex items-center justify-center space-x-1 transition-all shadow-sm cursor-pointer"
                        >
                          <ShoppingCart className="h-3.5 w-3.5" />
                          <span>Buy Fresh</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* MODAL 1: Product Detailed Information Sheet */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-gray-100 animate-in fade-in-50 zoom-in-95 duration-200">
            <div className="relative h-64 bg-gray-100">
              <img
                src={selectedProduct.imageUrl}
                alt={selectedProduct.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 bg-black/50 hover:bg-black/75 text-white p-2 rounded-full cursor-pointer"
              >
                ✕
              </button>
              {selectedProduct.isOrganic && (
                <div className="absolute top-4 left-4 bg-emerald-600 text-white font-sans text-xs px-3 py-1 rounded-xl font-bold uppercase tracking-wider">
                  Pure Organic
                </div>
              )}
            </div>
            
            <div className="p-6 space-y-4">
              <div>
                <span className="text-xs font-bold uppercase text-emerald-700 bg-emerald-50 px-2 py-1 rounded">
                  {selectedProduct.category}
                </span>
                <h3 className="font-sans font-bold text-gray-900 text-xl tracking-tight mt-2">{selectedProduct.title}</h3>
                <p className="text-emerald-600 font-mono font-bold text-lg mt-1">
                  ₦{selectedProduct.price.toFixed(2)} <span className="text-xs text-gray-400 font-sans font-normal">per {selectedProduct.unit}</span>
                </p>
              </div>

              <div className="text-xs text-gray-600 bg-gray-50 p-3 rounded-xl space-y-2 border border-gray-100">
                <p className="font-sans leading-relaxed">{selectedProduct.description}</p>
                {selectedProduct.harvestDate && (
                  <p className="font-sans text-[10px] text-gray-400">
                    🌾 Harvested Date: <strong className="text-gray-700">{selectedProduct.harvestDate}</strong>
                  </p>
                )}
              </div>

              {/* Farmer Profile Card inside Modal */}
              <div className="flex items-center space-x-3 p-3 bg-emerald-50/50 border border-emerald-100 rounded-2xl">
                {(() => {
                  const matched = farmers.find(f => f.id === selectedProduct.farmerId);
                  return (
                    <>
                      <img
                        src={matched?.avatarUrl}
                        alt={selectedProduct.farmerName}
                        className="w-10 h-10 rounded-full object-cover shrink-0 border border-emerald-200"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-gray-905 text-gray-900 leading-tight">Farmer: {selectedProduct.farmerName}</p>
                        <p className="text-[10px] text-emerald-800 font-medium">Farm: {selectedProduct.farmName}</p>
                        <p className="text-[10px] text-gray-400">Region: {selectedProduct.region}</p>
                      </div>
                      <div className="text-right">
                        <div className="bg-white px-2 py-0.5 rounded border border-emerald-100 text-[10px] font-sans font-bold text-emerald-700">
                          ★ {matched?.rating.toFixed(2)}
                        </div>
                      </div>
                    </>
                  );
                })()}
              </div>

              <div className="flex justify-between items-center pt-2">
                <span className="font-sans text-xs text-brand-dark/70">
                  Stock remaining: <strong className={selectedProduct.stock <= 5 ? 'text-amber-600 font-bold' : 'text-brand-dark'}>{selectedProduct.stock} {selectedProduct.unit}</strong>
                </span>
                <button
                  onClick={() => {
                    addToCart(selectedProduct.id);
                    setSelectedProduct(null);
                  }}
                  disabled={selectedProduct.stock === 0}
                  className="bg-brand-primary hover:bg-brand-primary/90 text-white font-sans text-xs font-bold px-6 py-2.5 rounded-xl transition-all shadow-sm cursor-pointer disabled:bg-gray-300"
                >
                  {selectedProduct.stock === 0 ? 'Out of Stock' : 'Add to Basket'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: E-Commerce Final Checkout Form Dialog */}
      {isCheckoutOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-gray-100 animate-in fade-in-50 zoom-in-95 duration-200">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-sans font-bold text-brand-dark text-lg flex items-center space-x-2">
                <ShoppingCart className="h-5 w-5 text-brand-primary" />
                <span>Confirm Purchase</span>
              </h3>
              <button
                onClick={() => setIsCheckoutOpen(false)}
                className="text-gray-400 hover:text-gray-600 text-lg cursor-pointer"
              >
                ✕
              </button>
            </div>
            
            <div className="bg-paper p-3 rounded-xl border border-brand-dark/10 text-xs mb-4">
              <div className="flex justify-between font-sans text-brand-dark/60 pb-2 border-b border-brand-dark/5">
                <span>Items Ordered:</span>
                <span className="font-medium text-brand-dark">{totalCartCount}</span>
              </div>
              <div className="flex justify-between font-sans text-brand-dark font-bold pt-2 text-sm">
                <span>Grand Total:</span>
                <span className="text-brand-primary">₦{cartTotal.toFixed(2)}</span>
              </div>
            </div>

            <form onSubmit={handleCheckoutSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-sans font-semibold text-brand-dark/80 mb-1">
                  Full Name / Buyer Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. David Kiprono"
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                  className="w-full px-3 py-2 border border-brand-dark/20 rounded-xl focus:ring-1 focus:ring-brand-primary/25 font-sans text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-sans font-semibold text-brand-dark/80 mb-1">
                  Mobile Money/M-Pesa Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. +254 700 000 000"
                  value={buyerPhone}
                  onChange={(e) => setBuyerPhone(e.target.value)}
                  className="w-full px-3 py-2 border border-brand-dark/20 rounded-xl focus:ring-1 focus:ring-brand-primary/25 font-sans text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-sans font-semibold text-brand-dark/80 mb-1">
                  Delivery Destination Address *
                </label>
                <textarea
                  rows={2}
                  required
                  placeholder="e.g. Kisumu Plaza No. 4, Third Floor"
                  value={buyerLocation}
                  onChange={(e) => setBuyerLocation(e.target.value)}
                  className="w-full px-3 py-2 border border-brand-dark/20 rounded-xl focus:ring-1 focus:ring-brand-primary/25 font-sans text-xs"
                ></textarea>
              </div>

              <div>
                <label className="block text-xs font-sans font-semibold text-brand-dark/80 mb-1">
                  Payment Gateway Integration
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('Mobile Money (M-Pesa)')}
                    className={`py-2 px-3 rounded-lg border text-[11px] font-sans font-bold flex items-center justify-center space-x-1.5 transition-all ${
                      paymentMethod === 'Mobile Money (M-Pesa)'
                        ? 'border-brand-primary bg-brand-light text-brand-dark'
                        : 'border-brand-dark/15 text-brand-dark/60 hover:bg-brand-light/30'
                    }`}
                  >
                    <span>M-Pesa</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('Cash on Delivery')}
                    className={`py-2 px-3 rounded-lg border text-[11px] font-sans font-bold flex items-center justify-center space-x-1.5 transition-all ${
                      paymentMethod === 'Cash on Delivery'
                        ? 'border-brand-primary bg-brand-light text-brand-dark'
                        : 'border-brand-dark/15 text-brand-dark/60 hover:bg-brand-light/30'
                    }`}
                  >
                    <span>Cash on Delivery</span>
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-brand-primary hover:bg-brand-primary/90 text-white font-sans text-xs font-bold py-2.5 rounded-xl transition-all shadow-md cursor-pointer mt-4"
              >
                Submit Delivery Order (₦{cartTotal.toFixed(2)})
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: Checkout Success Modal Receipt */}
      {showSuccessModal && lastPlacedOrder && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 text-center shadow-2xl border border-brand-dark/10 animate-in fade-in-50 zoom-in-95 duration-200">
            <div className="bg-brand-light text-brand-primary p-3 rounded-full w-14 h-14 mx-auto border border-brand-primary/20 flex items-center justify-center mb-4">
              <CheckCircle className="h-8 w-8" />
            </div>
            
            <h3 className="font-sans font-bold text-brand-dark text-lg">Order Received!</h3>
            <p className="font-sans text-xs text-brand-dark/60 mt-1">
              Your direct-market agricultural order has been compiled and routed inside the system database.
            </p>

            {/* Micro Receipt */}
            <div className="bg-paper rounded-2xl p-4 my-4 text-xs font-sans text-left space-y-2 border border-brand-dark/5">
              <div className="flex justify-between text-[10px] text-brand-dark/40">
                <span>Receipt Code:</span>
                <span className="font-mono font-medium">#TX-{Math.floor(100000 + Math.random() * 900000)}</span>
              </div>
              <div className="flex justify-between font-medium text-brand-dark">
                <span>Buyer:</span>
                <span>{lastPlacedOrder.buyerName}</span>
              </div>
              <div className="flex justify-between font-medium text-brand-dark">
                <span>Location:</span>
                <span className="truncate max-w-[150px]">{lastPlacedOrder.buyerLocation}</span>
              </div>
              <div className="flex justify-between font-medium text-brand-dark">
                <span>Payment Mode:</span>
                <span>{lastPlacedOrder.paymentMethod}</span>
              </div>
              <div className="pt-2 border-t border-brand-dark/10 flex justify-between font-bold text-brand-primary">
                <span>Total Paid:</span>
                <span>₦{lastPlacedOrder.totalAmount.toFixed(2)}</span>
              </div>
            </div>

            <p className="text-[10px] font-sans text-brand-dark/60 mb-4 font-medium flex items-center justify-center">
              <Landmark className="h-3.5 w-3.5 mr-1 text-brand-primary" />
              Real-time stock has been immediate updated.
            </p>

            <button
              onClick={() => {
                setShowSuccessModal(false);
                setLastPlacedOrder(null);
              }}
              className="w-full bg-brand-primary hover:bg-brand-primary/90 text-white font-sans text-xs font-bold py-2 rounded-xl transition-all cursor-pointer shadow-sm"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
