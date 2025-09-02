import React, { useState } from 'react';
import { useTransactions } from '../context/TransactionContext';
import { 
  ExternalLink, 
  Filter, 
  Search, 
  ArrowUpRight,
  ArrowDownLeft,
  Clock,
  CheckCircle,
  XCircle,
  Loader2
} from 'lucide-react';

const TransactionHistory = () => {
  const { transactions } = useTransactions();
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTransactions = transactions.filter(tx => {
    const matchesFilter = filter === 'all' || tx.type === filter;
    const matchesSearch = tx.txHash.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tx.fromToken.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tx.toToken.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-success-500" />;
      case 'failed':
        return <XCircle className="w-5 h-5 text-error-500" />;
      case 'pending':
        return <Loader2 className="w-5 h-5 text-warning-500 animate-spin" />;
      default:
        return <Clock className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'text-success-600 bg-success-50';
      case 'failed':
        return 'text-error-600 bg-error-50';
      case 'pending':
        return 'text-warning-600 bg-warning-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleString();
  };

  const formatHash = (hash) => {
    return `${hash.slice(0, 6)}...${hash.slice(-4)}`;
  };

  return (
    <div className="bg-white rounded-2xl card-shadow p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-800">Transaction History</h2>
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search transactions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
            />
          </div>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
          >
            <option value="all">All Types</option>
            <option value="swap">Swaps</option>
            <option value="transfer">Transfers</option>
            <option value="approve">Approvals</option>
          </select>
        </div>
      </div>

      {filteredTransactions.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Clock className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-600 mb-2">No transactions found</h3>
          <p className="text-gray-500">
            {searchTerm || filter !== 'all' 
              ? 'Try adjusting your search or filter criteria'
              : 'Your transaction history will appear here after you make your first swap'
            }
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredTransactions.map((tx) => (
            <div key={tx.id} className="border rounded-xl p-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    {tx.type === 'swap' ? (
                      <ArrowUpRight className="w-5 h-5 text-primary-500" />
                    ) : (
                      <ArrowDownLeft className="w-5 h-5 text-gray-500" />
                    )}
                    {getStatusIcon(tx.status)}
                  </div>
                  
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold text-gray-800">
                        {tx.type === 'swap' ? 'Swap' : tx.type}
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(tx.status)}`}>
                        {tx.status}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600 mt-1">
                      {tx.type === 'swap' && (
                        <>
                          {tx.fromAmount} {tx.fromToken} → {tx.toAmount} {tx.toToken}
                        </>
                      )}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      {formatDate(tx.timestamp)}
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-sm font-medium text-gray-800">
                    Gas: {tx.gasUsed} ETH
                  </div>
                  {tx.exchangeRate && (
                    <div className="text-xs text-gray-500 mt-1">
                      Rate: 1 {tx.fromToken} = {tx.exchangeRate} {tx.toToken}
                    </div>
                  )}
                  <button className="flex items-center space-x-1 text-primary-600 hover:text-primary-700 text-xs mt-2">
                    <span>{formatHash(tx.txHash)}</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {filteredTransactions.length > 0 && (
        <div className="mt-6 text-center">
          <button className="text-primary-600 hover:text-primary-700 font-medium">
            Load More Transactions
          </button>
        </div>
      )}
    </div>
  );
};

export default TransactionHistory;