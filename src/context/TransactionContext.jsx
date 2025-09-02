import React, { createContext, useContext, useState } from 'react';

const TransactionContext = createContext();

export const useTransactions = () => {
  const context = useContext(TransactionContext);
  if (!context) {
    throw new Error('useTransactions must be used within a TransactionProvider');
  }
  return context;
};

export const TransactionProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([
    // Mock initial transactions for demonstration
    {
      id: '1',
      type: 'swap',
      fromToken: 'ETH',
      toToken: 'USDC',
      fromAmount: '1.5',
      toAmount: '2475.00',
      timestamp: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
      status: 'completed',
      txHash: '0xa1b2c3d4e5f6789012345678901234567890abcd',
      gasUsed: '0.008234',
      exchangeRate: 1650
    },
    {
      id: '2',
      type: 'swap',
      fromToken: 'USDC',
      toToken: 'DAI',
      fromAmount: '500.00',
      toAmount: '499.75',
      timestamp: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
      status: 'completed',
      txHash: '0xf6e5d4c3b2a1098765432109876543210fedcba',
      gasUsed: '0.005621',
      exchangeRate: 0.9995
    },
    {
      id: '3',
      type: 'swap',
      fromToken: 'WBTC',
      toToken: 'ETH',
      fromAmount: '0.1',
      toAmount: '2.65',
      timestamp: new Date(Date.now() - 259200000).toISOString(), // 3 days ago
      status: 'failed',
      txHash: '0x123456789abcdef0123456789abcdef012345678',
      gasUsed: '0.012456',
      exchangeRate: 26.5
    }
  ]);

  const addTransaction = (transaction) => {
    setTransactions(prev => [transaction, ...prev]);
  };

  const updateTransaction = (id, updates) => {
    setTransactions(prev => 
      prev.map(tx => tx.id === id ? { ...tx, ...updates } : tx)
    );
  };

  return (
    <TransactionContext.Provider value={{
      transactions,
      addTransaction,
      updateTransaction
    }}>
      {children}
    </TransactionContext.Provider>
  );
};