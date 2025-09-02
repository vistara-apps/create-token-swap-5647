import React from 'react';
import { Zap, Loader2 } from 'lucide-react';

const SwapButton = ({ isConnected, fromAmount, toAmount, isLoading, onSwap }) => {
  const getButtonContent = () => {
    if (!isConnected) {
      return 'Connect Wallet to Swap';
    }
    
    if (!fromAmount || !toAmount) {
      return 'Enter Amount';
    }
    
    if (isLoading) {
      return (
        <div className="flex items-center justify-center space-x-2">
          <Loader2 className="w-5 h-5 animate-spin" />
          <span>Swapping...</span>
        </div>
      );
    }
    
    return (
      <div className="flex items-center justify-center space-x-2">
        <Zap className="w-5 h-5" />
        <span>Swap Tokens</span>
      </div>
    );
  };

  const isDisabled = !isConnected || !fromAmount || !toAmount || isLoading;

  return (
    <button
      onClick={onSwap}
      disabled={isDisabled}
      className={`w-full py-4 rounded-xl font-semibold transition-all ${
        isDisabled
          ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
          : 'bg-primary-600 hover:bg-primary-700 text-white shadow-lg hover:shadow-xl'
      }`}
    >
      {getButtonContent()}
    </button>
  );
};

export default SwapButton;