/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShoppingBag, Sprout, LayoutDashboard, Radio } from 'lucide-react';
import { UserRole } from '../types';

interface NavigationProps {
  activeRole: UserRole;
  setActiveRole: (role: UserRole) => void;
  cartCount: number;
  lowStockCount: number;
  isSimulationActive: boolean;
  toggleSimulation: () => void;
}

export function Navigation({
  activeRole,
  setActiveRole,
  cartCount,
  lowStockCount,
  isSimulationActive,
  toggleSimulation
}: NavigationProps) {
  return (
    <header id="app-header" className="bg-white/95 backdrop-blur-md border-b border-brand-dark/10 sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo Brand */}
          <div className="flex items-center space-x-2">
            <div className="bg-brand-light text-brand-primary p-2 rounded-xl border border-brand-primary/10">
              <Sprout id="brand-logo-icon" className="h-6 w-6" />
            </div>
            <div>
              <h1 className="font-sans font-bold text-brand-dark text-lg tracking-tight leading-none">
                Farm2Market
              </h1>
              <p className="font-sans text-[10px] text-brand-dark/60 font-medium uppercase tracking-wider">
                Direct Farmer Portal
              </p>
            </div>
          </div>

          {/* Navigation / Control Tabs */}
          <nav className="flex space-x-1 bg-paper p-1 rounded-xl border border-brand-dark/5">
            <button
              id="tab-role-buyer"
              onClick={() => setActiveRole('buyer')}
              className={`flex items-center space-x-2 px-3 sm:px-4 py-2 rounded-lg font-sans text-sm font-medium transition-all ${
                activeRole === 'buyer'
                  ? 'bg-brand-primary text-white shadow-xs'
                  : 'text-brand-dark/70 hover:text-brand-dark hover:bg-white/50'
              }`}
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Buy Produce</span>
              {cartCount > 0 && (
                <span id="nav-cart-badge" className="bg-brand-dark text-white text-[10px] px-1.5 py-0.5 rounded-full font-sans font-bold">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              id="tab-role-farmer"
              onClick={() => setActiveRole('farmer')}
              className={`flex items-center space-x-2 px-3 sm:px-4 py-2 rounded-lg font-sans text-sm font-medium transition-all ${
                activeRole === 'farmer'
                  ? 'bg-brand-primary text-white shadow-xs'
                  : 'text-brand-dark/70 hover:text-brand-dark hover:bg-white/50'
              }`}
            >
              <Sprout className="h-4 w-4" />
              <span>Farmer Portal</span>
            </button>

            <button
              id="tab-role-admin"
              onClick={() => setActiveRole('admin')}
              className={`flex items-center space-x-2 px-3 sm:px-4 py-2 rounded-lg font-sans text-sm font-medium transition-all ${
                activeRole === 'admin'
                  ? 'bg-brand-primary text-white shadow-xs'
                  : 'text-brand-dark/70 hover:text-brand-dark hover:bg-white/50'
              }`}
            >
              <LayoutDashboard className="h-4 w-4" />
              <span>Admin Panel</span>
              {lowStockCount > 0 && (
                <span id="nav-lowstock-badge" className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full font-sans font-bold">
                  {lowStockCount}
                </span>
              )}
            </button>
          </nav>

          {/* Simulation Toggle and Global Actions */}
          <div className="flex items-center space-x-3">
            <button
              id="btn-toggle-simulation"
              onClick={toggleSimulation}
              title={isSimulationActive ? 'Pause real-time client transaction simulation' : 'Start simulating real-time buyer order traffic'}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border text-xs font-sans font-medium transition-all ${
                isSimulationActive
                  ? 'bg-brand-light border-brand-primary/20 text-brand-dark'
                  : 'bg-paper hover:bg-white border-brand-dark/10 text-brand-dark/60'
              }`}
            >
              <Radio className={`h-3.5 w-3.5 ${isSimulationActive ? 'animate-pulse text-brand-primary' : ''}`} />
              <span className="hidden md:inline font-bold">
                {isSimulationActive ? 'Live Traffic On' : 'Live Simulation'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
