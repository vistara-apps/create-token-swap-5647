import React, { useState } from 'react';
import { ArrowDownUp, Settings, Zap } from 'lucide-react';
import { useAccount } from 'wagmi';
import { useTransactions } from '../context/TransactionContext';
import TokenSelector from './TokenSelector';
import SwapButton from './SwapButton';

const SwapInterface = () => {
  const { isConnected } = useAccount();
  const { addTransaction } = useTransactions();
  
  const [fromToken, setFromToken] = useState({
    symbol: 'ETH',
    name: 'Ethereum',
    icon: '🔹',
    balance: '2.5'
  });
  
  const [toToken, setToToken] = useState({
    symbol: 'USDC',
    name: 'USD Coin',
    icon: '💰',
    balance: '1,250.50'
  });
  
  const [fromAmount, setFromAmount] = useState('');
  const [toAmount, setToAmount] = useState('');
  const [slippage, setSlippage] = useState('0.5');
  const [isLoading, setIsLoading] = useState(false);

  const exchangeRate = 1650; // Mock exchange rate

  const handleFromAmountChange = (value) => {
    setFromAmount(value);
    if (value && !isNaN(value)) {
      setToAmount((parseFloat(value) * exchangeRate).toFixed(2));
    } else {
      setToAmount('');
    }
  };

  const handleTokenSwap = () => {
    const tempToken = fromToken;
    setFromToken(toToken);
    setToToken(tempToken);
    
    const tempAmount = fromAmount;
    setFromAmount(toAmount);
    setToAmount(tempAmount);
  };

  const handleSwap = async () => {
    if (!fromAmount || !toAmount) return;
    
    setIsLoading(true);
    
    // Simulate swap transaction
    setTimeout(() => {
      const transaction = {
        id: Date.now().toString(),
        type: 'swap',
        fromToken: fromToken.symbol,
        toToken: toToken.symbol,
        fromAmount: fromAmount,
        toAmount: toAmount,
        timestamp: new Date().toISOString(),
        status: 'completed',
        txHash: `0x${Math.random().toString(16).substr(2, 8)}...${Math.random().toString(16).substr(2, 8)}`,
        gasUsed: (Math.random() * 0.01 + 0.005).toFixed(6),
        exchangeRate: exchangeRate
      };
      
      addTransaction(transaction);
      setFromAmount('');
      setToAmount('');
      setIsLoading(false);
    }, 2000);
  };

  return (
    <div className="bg-white rounded-2xl card-shadow p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-800">Swap Tokens</h2>
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <Settings className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      <div className="space-y-4">
        {/* From Token */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-600">From</label>
          <div className="bg-gray-50 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <TokenSelector
                token={fromToken}
                onSelect={setFromToken}
              />
              <div className="text-right">
                <input
                  type="text"
                  placeholder="0.0"
                  value={fromAmount}
                  onChange={(e) => handleFromAmountChange(e.target.value)}
                  className="bg-transparent text-2xl font-semibold text-right outline-none w-32"
                />
              </div>
            </div>
            <div className="flex justify-between text-sm text-gray-500">
              <span>Balance: {fromToken.balance} {fromToken.symbol}</span>
              <button 
                onClick={() => handleFromAmountChange(fromToken.balance)}
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                MAX
              </button>
            </div>
          </div>
        </div>

        {/* Swap Button */}
        <div className="flex justify-center">
          <button
            onClick={handleTokenSwap}
            className="p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
          >
            <ArrowDownUp className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* To Token */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-600">To</label>
          <div className="bg-gray-50 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <TokenSelector
                token={toToken}
                onSelect={setToToken}
              />
              <div className="text-right">
                <input
                  type="text"
                  placeholder="0.0"
                  value={toAmount}
                  readOnly
                  className="bg-transparent text-2xl font-semibold text-right outline-none w-32"
                />
              </div>
            </div>
            <div className="flex justify-between text-sm text-gray-500">
              <span>Balance: {toToken.balance} {toToken.symbol}</span>
            </div>
          </div>
        </div>

        {/* Exchange Rate Info */}
        {fromAmount && toAmount && (
          <div className="bg-primary-50 rounded-xl p-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Exchange Rate</span>
              <span className="font-medium">1 {fromToken.symbol} = {exchangeRate.toLocaleString()} {toToken.symbol}</span>
            </div>
            <div className="flex items-center justify-between text-sm mt-2">
              <span className="text-gray-600">Slippage Tolerance</span>
              <span className="font-medium">{slippage}%</span>
            </div>
            <div className="flex items-center justify-between text-sm mt-2">
              <span className="text-gray-600">Estimated Gas</span>
              <span className="font-medium">~$12.50</span>
            </div>
          </div>
        )}

        {/* Swap Button */}
        <SwapButton
          isConnected={isConnected}
          fromAmount={fromAmount}
          toAmount={toAmount}
          isLoading={isLoading}
          onSwap={handleSwap}
        />
      </div>
    </div>
  );
};

export default SwapInterface;