import React from 'react';

export default function Header({ activeTab, setActiveTab }) {
  return (
    <header className="bg-gradient-to-r from-orange-500 to-red-500 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="py-4 sm:py-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-4">🍽️Arabia Restaurant</h1>
          
          <nav className="flex gap-2 sm:gap-4 border-t border-orange-400 pt-4">
            <button
              onClick={() => setActiveTab('billing')}
              className={`px-3 sm:px-6 py-2 rounded-lg font-semibold transition-all text-sm sm:text-base ${
                activeTab === 'billing'
                  ? 'bg-white text-orange-600 shadow-md'
                  : 'text-white hover:bg-orange-400'
              }`}
            >
              📝 Billing
            </button>
            <button
              onClick={() => setActiveTab('sales')}
              className={`px-3 sm:px-6 py-2 rounded-lg font-semibold transition-all text-sm sm:text-base ${
                activeTab === 'sales'
                  ? 'bg-white text-orange-600 shadow-md'
                  : 'text-white hover:bg-orange-400'
              }`}
            >
              📊 Today Sales
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
