import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { ArrowLeftRight } from 'lucide-react';

const Header = () => {
  return (
    <header className="gradient-bg text-white shadow-lg">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-white/20 rounded-lg">
              <ArrowLeftRight className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">TokenSwap</h1>
              <p className="text-white/80 text-sm">Decentralized Token Exchange</p>
            </div>
          </div>
          
          <ConnectButton />
        </div>
      </div>
    </header>
  );
};

export default Header;