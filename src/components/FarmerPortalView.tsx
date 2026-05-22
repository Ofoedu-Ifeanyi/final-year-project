/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sprout, Plus, UserPlus, FileText, IndianRupee, Banknote, Star, ShieldCheck, Check, PackagePlus, Trash2, ArrowRight } from 'lucide-react';
import { Farmer, Product, Category, ActivityLog } from '../types';
import { CATEGORIES, POPULAR_REGIONS } from '../data';

interface FarmerPortalViewProps {
  farmers: Farmer[];
  products: Product[];
  addNewFarmer: (farmer: Omit<Farmer, 'id' | 'joinedDate' | 'totalEarnings' | 'rating' | 'verified'>) => void;
  uploadProduct: (product: Omit<Product, 'id' | 'farmerId' | 'farmerName' | 'farmName' | 'region' | 'createdAt' | 'initialStock'>) => void;
  updateStock: (productId: string, newStock: number) => void;
  deleteProduct: (productId: string) => void;
}

const PRESET_IMAGE_SUGGESTIONS = [
  { name: 'Red Tomatoes', url: 'https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&w=600&q=80' },
  { name: 'Green Herbs / Spinach', url: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=600&q=80' },
  { name: 'Golden Honey', url: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=600&q=80' },
  { name: 'Fresh Country Eggs', url: 'https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=600&q=80' },
  { name: 'Ripe Avocados', url: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=600&q=80' },
  { name: 'White Dried Maize/Grains', url: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=600&q=80' },
  { name: 'Vibrant Papayas', url: 'https://images.unsplash.com/photo-1517514701-42782101795e?auto=format&fit=crop&w=600&q=80' },
  { name: 'Tubers & Sweet Potatoes', url: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=600&q=80' }
];

export function FarmerPortalView({
  farmers,
  products,
  addNewFarmer,
  uploadProduct,
  updateStock,
  deleteProduct
}: FarmerPortalViewProps) {
  // Session State
  const [activeFarmerId, setActiveFarmerId] = useState<string>(farmers[0]?.id || '');

  // Register Form states
  const [showRegisterForm, setShowRegisterForm] = useState(false);
  const [regName, setRegName] = useState('');
  const [regFarmName, setRegFarmName] = useState('');
  const [regRegion, setRegRegion] = useState(POPULAR_REGIONS[0]);
  const [regContact, setRegContact] = useState('');

  // Upload crop states
  const [prodTitle, setProdTitle] = useState('');
  const [prodCategory, setProdCategory] = useState<Category>('Vegetables');
  const [prodPrice, setProdPrice] = useState('');
  const [prodUnit, setProdUnit] = useState('kg');
  const [prodDescription, setProdDescription] = useState('');
  const [prodStock, setProdStock] = useState('20');
  const [prodIsOrganic, setProdIsOrganic] = useState(true);
  const [prodImageUrl, setProdImageUrl] = useState(PRESET_IMAGE_SUGGESTIONS[0].url);
  const [customImageUrl, setCustomImageUrl] = useState('');

  // Editing restock input values
  const [quickStockEditId, setQuickStockEditId] = useState<string | null>(null);
  const [quickStockValue, setQuickStockValue] = useState('');

  const activeFarmer = farmers.find(f => f.id === activeFarmerId);
  const activeFarmerProducts = products.filter(p => p.farmerId === activeFarmerId);

  // Helper AI-like template assistant
  const triggerAiGenerator = () => {
    if (!prodTitle) {
      alert('Please fill out the produce title first to generate descriptions!');
      return;
    }
    const organicPre = prodIsOrganic ? 'unbelievably fresh, chemical-free and organically grown' : 'freshly harvested';
    const categorySuffix = prodCategory === 'Vegetables' ? 'crisp, pesticide-free foliage and vine crops' : 
                          prodCategory === 'Fruits' ? 'sun-ripened organic sweet treasures' :
                          prodCategory === 'Honey & Sweeteners' ? 'pure wild double-filtered natural nectar' : 'locally sourced farm produce';

    const simulatedAITemplates = [
      `Grown with care in the fertile volcanic soil of the ${activeFarmer?.region || 'local highlands'}. This is ${organicPre} ${prodTitle.toLowerCase()} harvested at dawn to preserve nutrients. Excellent quality and delicious for cooking!`,
      `Premium ${prodTitle.toLowerCase()} from ${activeFarmer?.farmName || 'our farm'}. These are ${organicPre} and sorted with strict standard procedures to guarantee superb texture and pristine taste. Sold in clean ${prodUnit} portions.`,
      `Pure, farm-raised ${prodTitle.toLowerCase()} representing the golden agricultural standards of ${activeFarmer?.region || 'our collective'}. Direct support to local village co-operatives. Incredibly rich source of vitamins & energy!`
    ];

    const randomTemplate = simulatedAITemplates[Math.floor(Math.random() * simulatedAITemplates.length)];
    setProdDescription(randomTemplate);
  };

  const handleRegisterFarmer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName || !regFarmName || !regContact) {
      alert('Please fill in all agricultural registration fields.');
      return;
    }
    addNewFarmer({
      name: regName,
      farmName: regFarmName,
      region: regRegion,
      contact: regContact,
      avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80'
    });
    // Reset and select the last farmer after creation (parent updates)
    setRegName('');
    setRegFarmName('');
    setRegContact('');
    setShowRegisterForm(false);
  };

  const handleUploadProduce = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodTitle || !prodPrice || !prodStock) {
      alert('Please fill out the produce listing particulars!');
      return;
    }

    const priceNum = parseFloat(prodPrice);
    const stockNum = parseInt(prodStock);

    if (isNaN(priceNum) || priceNum <= 0) {
      alert('Please enter a valid listing price.');
      return;
    }
    if (isNaN(stockNum) || stockNum < 0) {
      alert('Please provide a valid stock number.');
      return;
    }

    uploadProduct({
      title: prodTitle,
      category: prodCategory,
      price: priceNum,
      unit: prodUnit,
      description: prodDescription || `Premium ${prodTitle} cultivated safely at ${activeFarmer?.farmName}.`,
      stock: stockNum,
      imageUrl: customImageUrl || prodImageUrl,
      isOrganic: prodIsOrganic,
      harvestDate: new Date().toISOString().split('T')[0]
    });

    // Reset upload parameters
    setProdTitle('');
    setProdPrice('');
    setProdDescription('');
    setProdStock('20');
  };

  const executeStockAdjust = (pId: string) => {
    const val = parseInt(quickStockValue);
    if (isNaN(val) || val < 0) {
      alert('Enter a valid non-negative integer stock value.');
      return;
    }
    updateStock(pId, val);
    setQuickStockEditId(null);
    setQuickStockValue('');
  };

  return (
    <div id="farmer-viewport" className="space-y-6 my-6">
      
      {/* Session/Account Selector bar */}
      <div className="bg-white rounded-2xl p-5 border border-brand-dark/10 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <label className="block text-[11px] font-sans font-bold uppercase tracking-wider text-brand-primary">
            Active Farm Operator Session
          </label>
          <div className="flex items-center space-x-2">
            <select
              id="select-active-farmer"
              value={activeFarmerId}
              onChange={(e) => setActiveFarmerId(e.target.value)}
              className="bg-brand-light/35 border border-brand-dark/10 focus:ring-1 focus:ring-brand-primary/45 rounded-lg px-3 py-1.5 text-xs font-sans font-semibold text-brand-dark outline-none"
            >
              {farmers.map(f => (
                <option key={f.id} value={f.id}>
                  👩‍🌾 {f.name} ({f.farmName})
                </option>
              ))}
            </select>
            <span className="text-gray-300">|</span>
            <button
              id="btn-register-farmer-toggle"
              onClick={() => setShowRegisterForm(!showRegisterForm)}
              className="text-xs text-brand-primary hover:text-brand-primary/80 font-sans font-bold flex items-center space-x-1 cursor-pointer"
            >
              <UserPlus className="h-3.5 w-3.5" />
              <span>Register Farm Profile</span>
            </button>
          </div>
        </div>

        {activeFarmer && (
          <div className="flex items-center space-x-6">
            <div className="text-right">
              <span className="text-[10px] text-brand-dark/50 font-sans font-medium block">Total Revenue</span>
              <span className="text-sm font-semibold font-mono text-brand-primary">₦{activeFarmer.totalEarnings.toFixed(2)}</span>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-brand-dark/50 font-sans font-medium block">Farmer Score</span>
              <span className="text-sm font-semibold text-brand-dark flex items-center justify-end">
                <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500 mr-1 shrink-0" />
                {activeFarmer.rating.toFixed(2)}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Register New Farmer Drawer/Modal */}
      {showRegisterForm && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-gray-100 animate-in fade-in-50 zoom-in-95 duration-200">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-sans font-bold text-gray-950 text-base">Register Rural Producer Profile</h3>
              <button
                onClick={() => setShowRegisterForm(false)}
                className="text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                ✕
              </button>
            </div>
            <form onSubmit={handleRegisterFarmer} className="space-y-4">
              <div>
                <label className="block text-xs font-sans text-brand-dark font-semibold mb-1">
                  Farmer Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Mama Tabitha Alao"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  className="w-full px-3 py-2 border border-brand-dark/15 rounded-xl focus:ring-1 focus:ring-brand-primary/40 text-xs font-sans outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-sans text-brand-dark font-semibold mb-1">
                  Farmstead Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alao Highland Hive Cooperative"
                  value={regFarmName}
                  onChange={(e) => setRegFarmName(e.target.value)}
                  className="w-full px-3 py-2 border border-brand-dark/15 rounded-xl focus:ring-1 focus:ring-brand-primary/40 text-xs font-sans outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-sans text-brand-dark font-semibold mb-1">
                    Geographic Region
                  </label>
                  <select
                    value={regRegion}
                    onChange={(e) => setRegRegion(e.target.value)}
                    className="w-full px-3 py-2 border border-brand-dark/15 rounded-xl focus:ring-1 focus:ring-brand-primary/40 text-xs font-sans outline-none"
                  >
                    {POPULAR_REGIONS.map(reg => (
                      <option key={reg} value={reg}>{reg}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-sans text-brand-dark font-semibold mb-1">
                    Phone Contact No. *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+254..."
                    value={regContact}
                    onChange={(e) => setRegContact(e.target.value)}
                    className="w-full px-3 py-2 border border-brand-dark/15 rounded-xl focus:ring-1 focus:ring-brand-primary/40 text-xs font-sans outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-brand-primary hover:bg-brand-primary/90 text-white font-sans text-xs font-bold py-2 rounded-xl transition-all cursor-pointer shadow-sm mt-2"
              >
                Publish Farm Registration
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Main active farmer workspace split (Listings & Create Listings Form) */}
      {activeFarmer ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* UPLOAD NEW PRODUCE PANEL (5 cols) */}
          <div className="lg:col-span-4 bg-white rounded-2xl p-6 border border-brand-dark/10 shadow-xs h-fit space-y-6">
            <div className="pb-3 border-b border-brand-dark/10 flex items-center space-x-2">
              <Sprout className="h-5 w-5 text-brand-primary" />
              <h3 className="font-sans font-bold text-brand-dark text-sm tracking-tight">
                Publish New Harvest Bundle
              </h3>
            </div>

            <form onSubmit={handleUploadProduce} className="space-y-4">
              <div>
                <label className="block text-xs font-sans text-brand-dark/80 font-semibold mb-1">
                  Produce Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Red Sweet Onions, Pure Moringa Flour"
                  value={prodTitle}
                  onChange={(e) => setProdTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-brand-dark/15 focus:ring-1 focus:ring-brand-primary/45 rounded-xl text-xs font-sans outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-sans text-brand-dark/80 font-semibold mb-1">
                    Category
                  </label>
                  <select
                    value={prodCategory}
                    onChange={(e) => setProdCategory(e.target.value as Category)}
                    className="w-full px-3 py-2 border border-brand-dark/15 rounded-xl text-xs font-sans outline-none focus:ring-1 focus:ring-brand-primary/45"
                  >
                    {CATEGORIES.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-sans text-brand-dark/80 font-semibold mb-1">
                    Direct Price (₦) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0.10"
                    required
                    placeholder="e.g. 12.50"
                    value={prodPrice}
                    onChange={(e) => setProdPrice(e.target.value)}
                    className="w-full px-3 py-2 border border-brand-dark/15 focus:ring-1 focus:ring-brand-primary/45 rounded-xl text-xs font-sans outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-sans text-brand-dark/80 font-semibold mb-1">
                    Sells Unit / Pack *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. kg, crate (5kg), bunch"
                    value={prodUnit}
                    onChange={(e) => setProdUnit(e.target.value)}
                    className="w-full px-3 py-2 border border-brand-dark/15 focus:ring-1 focus:ring-brand-primary/45 rounded-xl text-xs font-sans outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-sans text-brand-dark/80 font-semibold mb-1">
                    Harvest Stock *
                  </label>
                  <input
                    type="number"
                    min="1"
                    required
                    placeholder="20"
                    value={prodStock}
                    onChange={(e) => setProdStock(e.target.value)}
                    className="w-full px-3 py-2 border border-brand-dark/15 focus:ring-1 focus:ring-brand-primary/45 rounded-xl text-xs font-sans outline-none"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-xs font-sans text-brand-dark/80 font-semibold">
                    Description & Specifications
                  </label>
                  <button
                    type="button"
                    onClick={triggerAiGenerator}
                    className="text-[10px] text-brand-primary hover:text-brand-primary/80 font-sans font-bold flex items-center space-x-1 cursor-pointer bg-brand-light hover:bg-brand-light/70 rounded px-1.5 py-0.5 transition-colors"
                  >
                    ✨ Assist Description
                  </button>
                </div>
                <textarea
                  rows={3}
                  placeholder="Describe your harvest quality, cultivation process & delivery availability..."
                  value={prodDescription}
                  onChange={(e) => setProdDescription(e.target.value)}
                  className="w-full px-3 py-2 border border-brand-dark/15 focus:ring-1 focus:ring-brand-primary/45 rounded-xl text-xs font-sans outline-none"
                ></textarea>
              </div>

              <div className="flex items-center space-x-3 bg-brand-light/35 border border-brand-dark/5 rounded-xl p-2.5">
                <input
                  type="checkbox"
                  id="farmer-is-organic"
                  checked={prodIsOrganic}
                  onChange={(e) => setProdIsOrganic(e.target.checked)}
                  className="h-4 w-4 rounded-sm border-brand-dark/20 text-brand-primary focus:ring-brand-primary"
                />
                <label htmlFor="farmer-is-organic" className="text-xs font-sans text-brand-dark font-semibold cursor-pointer selection:bg-transparent">
                  🌱 Certified Organic / Organic-Practiced
                </label>
              </div>

              {/* Crop Image Presets Selection */}
              <div>
                <label className="block text-xs font-sans text-brand-dark/80 font-semibold mb-2">
                  Associate Harvest Image Preset
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {PRESET_IMAGE_SUGGESTIONS.map(preset => (
                    <button
                      type="button"
                      key={preset.name}
                      onClick={() => {
                        setProdImageUrl(preset.url);
                        setCustomImageUrl('');
                      }}
                      title={preset.name}
                      className={`relative aspect-square rounded-lg overflow-hidden border-2 cursor-pointer transition-all ${
                        prodImageUrl === preset.url && !customImageUrl
                          ? 'border-brand-primary ring-2 ring-brand-light'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={preset.url} alt={preset.name} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
                
                {/* Custom image option */}
                <div className="mt-3">
                  <input
                    type="url"
                    placeholder="Or paste external Unsplash/JPG Image URL"
                    value={customImageUrl}
                    onChange={(e) => setCustomImageUrl(e.target.value)}
                    className="w-full px-3 py-1.5 border border-brand-dark/15 focus:ring-1 focus:ring-brand-primary/45 rounded-lg text-[11px] font-sans outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-brand-primary hover:bg-brand-primary/90 text-white font-sans text-xs font-bold py-2.5 rounded-xl transition-all shadow-md cursor-pointer pt-2"
              >
                Upload to Direct Marketplace
              </button>
            </form>
          </div>

          {/* ACTIVE BARN INVENTORY DETAILS (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            
            <div className="bg-white rounded-2xl p-6 border border-brand-dark/10 shadow-xs space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-brand-dark/5">
                <h3 className="font-sans font-bold text-brand-dark text-sm tracking-tight">
                  My Active Barn Listings & Stocks
                </h3>
                <span className="text-xs font-mono font-medium bg-brand-light text-brand-primary px-2.5 py-0.5 rounded-full border border-brand-primary/10">
                  {activeFarmerProducts.length} crop types live
                </span>
              </div>

              {activeFarmerProducts.length === 0 ? (
                <div className="py-16 text-center text-brand-dark/40">
                  <Sprout className="h-10 w-10 text-brand-primary/30 mx-auto mb-3" />
                  <p className="font-sans text-xs font-semibold text-brand-dark/60">No produce products uploaded yet.</p>
                  <p className="font-sans text-[10px] mt-1 text-brand-dark/55">Use the upload tool form to build your direct catalog.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left font-sans text-xs">
                    <thead>
                      <tr className="text-brand-dark/45 font-bold border-b border-brand-dark/5">
                        <th className="pb-3 truncate pr-4">Produce details</th>
                        <th className="pb-3 text-right">Price</th>
                        <th className="pb-3 text-center">Remaining Stock</th>
                        <th className="pb-3 text-right">Fulfillment Settings</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-brand-dark/5">
                      {activeFarmerProducts.map(product => {
                        const isLow = product.stock <= 5;
                        const isOut = product.stock === 0;

                        return (
                          <tr key={product.id} className="hover:bg-brand-light/25 transition-colors">
                            <td className="py-4 pr-4">
                              <div className="flex items-center space-x-3 max-w-[280px]">
                                <img
                                  src={product.imageUrl}
                                  alt={product.title}
                                  className="w-10 h-10 rounded-lg object-cover shrink-0 border border-brand-dark/10"
                                  referrerPolicy="no-referrer"
                                />
                                <div className="min-w-0">
                                  <p className="font-semibold text-brand-dark truncate">{product.title}</p>
                                  <span className="text-[10px] text-brand-dark/60 uppercase tracking-wide bg-brand-light px-1.5 py-0.5 rounded">
                                    {product.category}
                                  </span>
                                </div>
                              </div>
                            </td>

                            <td className="py-4 text-right font-mono font-bold text-brand-dark">
                              ₦{product.price.toFixed(2)}
                              <span className="text-[10px] text-brand-dark/50 font-sans font-normal block">
                                per {product.unit}
                              </span>
                            </td>

                            <td className="py-4 text-center">
                              <div className="inline-block px-2.5 py-0.5 font-mono text-[11px] font-bold">
                                {isOut ? (
                                  <span className="text-red-700 bg-red-105 bg-red-50 border border-red-100 px-2.5 py-0.5 rounded-full">
                                    0 {product.unit} (Out)
                                  </span>
                                ) : isLow ? (
                                  <span className="text-amber-700 bg-amber-50 border border-amber-100 px-2.5 py-0.5 rounded-full animate-pulse">
                                    {product.stock} {product.unit} (Low)
                                  </span>
                                ) : (
                                  <span className="text-brand-primary bg-brand-light border border-brand-primary/20 px-2.5 py-0.5 rounded-full">
                                    {product.stock} {product.unit}
                                  </span>
                                )}
                              </div>
                            </td>

                            <td className="py-4 text-right">
                              <div className="flex items-center justify-end space-x-2">
                                {quickStockEditId === product.id ? (
                                  <div className="flex items-center space-x-1.5 animate-in fade-in-20 duration-100">
                                    <input
                                      type="number"
                                      min="0"
                                      placeholder="Stock"
                                      value={quickStockValue}
                                      onChange={(e) => setQuickStockValue(e.target.value)}
                                      className="w-16 px-1.5 py-1 border border-brand-primary rounded text-center font-mono font-bold text-xs outline-none"
                                    />
                                    <button
                                      onClick={() => executeStockAdjust(product.id)}
                                      className="bg-brand-primary text-white p-1 rounded hover:bg-brand-primary/95 cursor-pointer"
                                    >
                                      <Check className="h-3.5 w-3.5" />
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    onClick={() => {
                                      setQuickStockEditId(product.id);
                                      setQuickStockValue(product.stock.toString());
                                    }}
                                    className="text-[11px] text-brand-primary hover:text-brand-dark font-bold hover:bg-brand-light px-2.5 py-1 rounded-lg border border-brand-primary/25 transition-all cursor-pointer"
                                  >
                                    Edit Stock
                                  </button>
                                )}

                                <button
                                  onClick={() => {
                                    if (confirm(`Do you really wish to delete the farm listing "${product.title}"?`)) {
                                      deleteProduct(product.id);
                                    }
                                  }}
                                  className="text-red-500 hover:text-red-700 hover:bg-red-50 p-1.5 rounded-lg transition-colors cursor-pointer"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* FARMER VERIFICATION STATUS BADGE CARD */}
            <div className="bg-brand-light/35 rounded-2xl p-6 border border-brand-primary/10 shadow-xs flex items-center justify-between">
              <div className="space-y-1.5 text-left">
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-sans font-bold bg-white text-brand-primary border border-brand-primary/20">
                  <ShieldCheck className="h-3 w-3 mr-1 text-brand-primary" /> Verified Producer Credentials
                </span>
                <h4 className="font-sans font-bold text-brand-dark text-sm">
                  {activeFarmer.verified ? 'Certified Organic Farmer Partner' : 'Standard Farm Entry'}
                </h4>
                <p className="font-sans text-[11px] text-brand-dark/70">
                  {activeFarmer.verified 
                     ? 'Awesome! Your organic credentials have been verified by the Central Cooperatives Organization. You receive prioritize sorting listings.'
                     : 'Your profile registration is direct and live. Once checking your fresh organic harvest certificates, you will get the Organic Verification ribbon Badge.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-3xl p-16 text-center shadow-xs border border-brand-dark/10">
          <p className="text-gray-500 text-sm">No rural farmers available. Please create a farm profile first!</p>
        </div>
      )}
    </div>
  );
}
