import React, { useState } from 'react';
import Header from './components/Header';
import SwapInterface from './components/SwapInterface';
import TransactionHistory from './components/TransactionHistory';
import { TransactionProvider } from './context/TransactionContext';

function App() {
  const [activeTab, setActiveTab] = useState('swap');

  return (
    <TransactionProvider>
      <div className="min-h-screen bg-gray-50">
        <Header />
        
        <main className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            {/* Tab Navigation */}
            <div className="flex space-x-1 bg-gray-200 p-1 rounded-xl mb-8">
              <button
                onClick={() => setActiveTab('swap')}
                className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${
                  activeTab === 'swap'
                    ? 'bg-white text-primary-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                Swap Tokens
              </button>
              <button
                onClick={() => setActiveTab('history')}
                className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${
                  activeTab === 'history'
                    ? 'bg-white text-primary-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                Transaction History
              </button>
            </div>

            {/* Tab Content */}
            {activeTab === 'swap' && <SwapInterface />}
            {activeTab === 'history' && <TransactionHistory />}
          </div>
        </main>
      </div>
    </TransactionProvider>
  );
}

export default App;