import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const TokenSelector = ({ token, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);

  const availableTokens = [
    { symbol: 'ETH', name: 'Ethereum', icon: '🔹', balance: '2.5' },
    { symbol: 'USDC', name: 'USD Coin', icon: '💰', balance: '1,250.50' },
    { symbol: 'USDT', name: 'Tether', icon: '💵', balance: '500.00' },
    { symbol: 'WBTC', name: 'Wrapped Bitcoin', icon: '₿', balance: '0.15' },
    { symbol: 'DAI', name: 'Dai Stablecoin', icon: '🏛️', balance: '750.25' },
    { symbol: 'UNI', name: 'Uniswap', icon: '🦄', balance: '45.50' },
  ];

  const handleSelect = (selectedToken) => {
    onSelect(selectedToken);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 bg-white rounded-lg px-3 py-2 hover:bg-gray-50 transition-colors border"
      >
        <span className="text-xl">{token.icon}</span>
        <div className="text-left">
          <div className="font-semibold text-gray-800">{token.symbol}</div>
          <div className="text-xs text-gray-500">{token.name}</div>
        </div>
        <ChevronDown className="w-4 h-4 text-gray-400" />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 bg-white border rounded-xl shadow-lg z-10 w-64">
          <div className="p-2">
            <div className="text-sm font-medium text-gray-600 px-3 py-2">Select Token</div>
            {availableTokens.map((tkn) => (
              <button
                key={tkn.symbol}
                onClick={() => handleSelect(tkn)}
                className="w-full flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors"
              >
                <span className="text-xl">{tkn.icon}</span>
                <div className="flex-1 text-left">
                  <div className="font-semibold text-gray-800">{tkn.symbol}</div>
                  <div className="text-xs text-gray-500">{tkn.name}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium">{tkn.balance}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TokenSelector;