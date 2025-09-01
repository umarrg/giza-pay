"use client"
import { useState } from 'react';
import {
    Bitcoin,
    TrendingUp,
    TrendingDown,
    ArrowUpRight,
    ArrowDownLeft,
    Plus,
    Minus,
    Activity,
    Eye,
    EyeOff,
    RefreshCw,
    Star,
    MoreHorizontal
} from 'lucide-react';
import Layout from '@/components/Layout';
import useStore from '@/store/useStore';

export default function Crypto() {
    const { wallets, exchangeRates } = useStore();
    const [activeTab, setActiveTab] = useState('portfolio');
    const [showBalance, setShowBalance] = useState(true);
    const [selectedCrypto, setSelectedCrypto] = useState('BTC');

    const cryptoAssets = [
        {
            symbol: 'BTC',
            name: 'Bitcoin',
            balance: wallets.crypto.BTC,
            price: exchangeRates.BTC_USD,
            change24h: '+5.24%',
            trend: 'up',
            color: 'text-orange-400',
            bgColor: 'bg-orange-500/10',
            value: wallets.crypto.BTC * exchangeRates.BTC_USD
        },
        {
            symbol: 'ETH',
            name: 'Ethereum',
            balance: wallets.crypto.ETH,
            price: exchangeRates.ETH_USD,
            change24h: '+2.18%',
            trend: 'up',
            color: 'text-indigo-400',
            bgColor: 'bg-indigo-500/10',
            value: wallets.crypto.ETH * exchangeRates.ETH_USD
        }
    ];

    const marketData = [
        {
            symbol: 'BTC',
            name: 'Bitcoin',
            price: exchangeRates.BTC_USD,
            change24h: '+5.24%',
            trend: 'up',
            volume: '$28.5B',
            marketCap: '$850.2B',
            favorite: true
        },
        {
            symbol: 'ETH',
            name: 'Ethereum',
            price: exchangeRates.ETH_USD,
            change24h: '+2.18%',
            trend: 'up',
            volume: '$15.2B',
            marketCap: '$420.8B',
            favorite: true
        },
        {
            symbol: 'BNB',
            name: 'Binance Coin',
            price: 245.80,
            change24h: '-1.45%',
            trend: 'down',
            volume: '$2.1B',
            marketCap: '$38.2B',
            favorite: false
        },
        {
            symbol: 'ADA',
            name: 'Cardano',
            price: 0.485,
            change24h: '+8.92%',
            trend: 'up',
            volume: '$845M',
            marketCap: '$17.1B',
            favorite: false
        },
        {
            symbol: 'SOL',
            name: 'Solana',
            price: 95.24,
            change24h: '+12.45%',
            trend: 'up',
            volume: '$1.8B',
            marketCap: '$42.3B',
            favorite: false
        }
    ];

    const recentTransactions = [
        {
            id: 1,
            type: 'buy',
            crypto: 'BTC',
            amount: 0.005,
            price: 45200,
            total: 226,
            date: '2 hours ago',
            status: 'completed'
        },
        {
            id: 2,
            type: 'sell',
            crypto: 'ETH',
            amount: 0.25,
            price: 2840,
            total: 710,
            date: '1 day ago',
            status: 'completed'
        },
        {
            id: 3,
            type: 'buy',
            crypto: 'BTC',
            amount: 0.01,
            price: 44800,
            total: 448,
            date: '3 days ago',
            status: 'completed'
        }
    ];

    const totalPortfolioValue = cryptoAssets.reduce((sum, asset) => sum + asset.value, 0);

    const formatCurrency = (amount, currency = 'USD') => {
        if (currency === 'USD') {
            return new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD'
            }).format(amount);
        }
        return amount.toFixed(6);
    };

    const formatCrypto = (amount, symbol) => {
        return `${parseFloat(amount).toFixed(6)} ${symbol}`;
    };

    return (
        <Layout>
            <div className="p-6 space-y-6">
                {/* Header */}
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold text-white">Crypto Trading</h1>
                        <p className="text-slate-400">Trade and manage your cryptocurrency portfolio</p>
                    </div>
                    <button className="flex items-center space-x-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors">
                        <RefreshCw className="w-4 h-4" />
                        <span>Refresh</span>
                    </button>
                </div>

                {/* Portfolio Overview */}
                <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-6 text-white">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-indigo-100 text-sm">Total Portfolio Value</p>
                            <div className="flex items-center space-x-3 mt-2">
                                <h2 className="text-3xl font-bold">
                                    {showBalance ? formatCurrency(totalPortfolioValue) : '••••••••'}
                                </h2>
                                <button
                                    onClick={() => setShowBalance(!showBalance)}
                                    className="p-1 hover:bg-white/20 rounded-lg transition-colors"
                                >
                                    {showBalance ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="flex items-center space-x-1 text-green-200">
                                <TrendingUp className="w-4 h-4" />
                                <span className="text-sm">+18.7%</span>
                            </div>
                            <p className="text-indigo-100 text-xs mt-1">24h change</p>
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex space-x-1 bg-slate-800 rounded-lg p-1">
                    {['portfolio', 'market', 'trade'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium capitalize transition-colors ${activeTab === tab
                                ? 'bg-indigo-500 text-white'
                                : 'text-slate-400 hover:text-white'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Portfolio Tab */}
                {activeTab === 'portfolio' && (
                    <div className="space-y-6">
                        {/* Holdings */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {cryptoAssets.map((asset) => (
                                <div key={asset.symbol} className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center space-x-3">
                                            <div className={`w-12 h-12 ${asset.bgColor} rounded-xl flex items-center justify-center`}>
                                                <Bitcoin className={`w-6 h-6 ${asset.color}`} />
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-white">{asset.name}</h3>
                                                <p className="text-sm text-slate-400">{asset.symbol}</p>
                                            </div>
                                        </div>
                                        <div className={`flex items-center space-x-1 ${asset.trend === 'up' ? 'text-green-400' : 'text-red-400'
                                            }`}>
                                            {asset.trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                                            <span className="text-sm">{asset.change24h}</span>
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <div className="flex justify-between">
                                            <span className="text-slate-400">Balance</span>
                                            <span className="text-white font-medium">
                                                {showBalance ? formatCrypto(asset.balance, asset.symbol) : '••••••••'}
                                            </span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-slate-400">Value</span>
                                            <span className="text-white font-medium">
                                                {showBalance ? formatCurrency(asset.value) : '••••••••'}
                                            </span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-slate-400">Price</span>
                                            <span className="text-white font-medium">{formatCurrency(asset.price)}</span>
                                        </div>
                                    </div>

                                    <div className="flex space-x-2 mt-4">
                                        <button className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 px-3 rounded-lg text-sm transition-colors flex items-center justify-center space-x-1">
                                            <Plus className="w-4 h-4" />
                                            <span>Buy</span>
                                        </button>
                                        <button className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 px-3 rounded-lg text-sm transition-colors flex items-center justify-center space-x-1">
                                            <Minus className="w-4 h-4" />
                                            <span>Sell</span>
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Recent Transactions */}
                        <div className="bg-slate-800 rounded-xl border border-slate-700">
                            <div className="p-6 border-b border-slate-700">
                                <h3 className="text-lg font-semibold text-white">Recent Transactions</h3>
                            </div>
                            <div className="p-6 space-y-4">
                                {recentTransactions.map((transaction) => (
                                    <div key={transaction.id} className="flex items-center justify-between">
                                        <div className="flex items-center space-x-4">
                                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${transaction.type === 'buy'
                                                ? 'bg-green-500/10 text-green-400'
                                                : 'bg-red-500/10 text-red-400'
                                                }`}>
                                                {transaction.type === 'buy'
                                                    ? <ArrowDownLeft className="w-5 h-5" />
                                                    : <ArrowUpRight className="w-5 h-5" />
                                                }
                                            </div>
                                            <div>
                                                <p className="font-medium text-white">
                                                    {transaction.type === 'buy' ? 'Bought' : 'Sold'} {transaction.crypto}
                                                </p>
                                                <p className="text-sm text-slate-400">
                                                    {formatCrypto(transaction.amount, transaction.crypto)} • {transaction.date}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className={`font-semibold ${transaction.type === 'buy' ? 'text-red-400' : 'text-green-400'
                                                }`}>
                                                {transaction.type === 'buy' ? '-' : '+'}
                                                {formatCurrency(transaction.total)}
                                            </p>
                                            <p className="text-sm text-slate-400">
                                                @ {formatCurrency(transaction.price)}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* Market Tab */}
                {activeTab === 'market' && (
                    <div className="bg-slate-800 rounded-xl border border-slate-700">
                        <div className="p-6 border-b border-slate-700">
                            <h3 className="text-lg font-semibold text-white">Market Overview</h3>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-slate-700">
                                        <th className="text-left p-4 text-slate-400 font-medium">Asset</th>
                                        <th className="text-right p-4 text-slate-400 font-medium">Price</th>
                                        <th className="text-right p-4 text-slate-400 font-medium">24h Change</th>
                                        <th className="text-right p-4 text-slate-400 font-medium">Volume</th>
                                        <th className="text-right p-4 text-slate-400 font-medium">Market Cap</th>
                                        <th className="text-center p-4 text-slate-400 font-medium">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {marketData.map((crypto) => (
                                        <tr key={crypto.symbol} className="border-b border-slate-700 last:border-b-0 hover:bg-slate-700/50">
                                            <td className="p-4">
                                                <div className="flex items-center space-x-3">
                                                    <button
                                                        onClick={() => { }}
                                                        className={`p-1 rounded transition-colors ${crypto.favorite ? 'text-yellow-400 hover:text-yellow-500' : 'text-slate-500 hover:text-slate-400'
                                                            }`}
                                                    >
                                                        <Star className={`w-4 h-4 ${crypto.favorite ? 'fill-current' : ''}`} />
                                                    </button>
                                                    <div>
                                                        <p className="font-medium text-white">{crypto.name}</p>
                                                        <p className="text-sm text-slate-400">{crypto.symbol}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="text-right p-4 text-white font-medium">
                                                {formatCurrency(crypto.price)}
                                            </td>
                                            <td className="text-right p-4">
                                                <div className={`flex items-center justify-end space-x-1 ${crypto.trend === 'up' ? 'text-green-400' : 'text-red-400'
                                                    }`}>
                                                    {crypto.trend === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                                                    <span className="text-sm">{crypto.change24h}</span>
                                                </div>
                                            </td>
                                            <td className="text-right p-4 text-slate-300">{crypto.volume}</td>
                                            <td className="text-right p-4 text-slate-300">{crypto.marketCap}</td>
                                            <td className="text-center p-4">
                                                <button className="px-3 py-1 bg-indigo-500 hover:bg-indigo-600 text-white text-sm rounded-lg transition-colors">
                                                    Trade
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Trade Tab */}
                {activeTab === 'trade' && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Buy Section */}
                        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                            <div className="flex items-center space-x-2 mb-4">
                                <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                                <h3 className="text-lg font-semibold text-white">Sell Crypto</h3>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-2">Cryptocurrency</label>
                                    <select className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none">
                                        <option value="BTC">Bitcoin (BTC)</option>
                                        <option value="ETH">Ethereum (ETH)</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-2">Amount (BTC)</label>
                                    <input
                                        type="text"
                                        placeholder="0.00000000"
                                        className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-slate-400 focus:border-indigo-500 focus:outline-none"
                                    />
                                    <p className="text-xs text-slate-400 mt-1">
                                        Available: {showBalance ? formatCrypto(wallets.crypto.BTC, 'BTC') : '••••••••'}
                                    </p>
                                </div>

                                <div className="bg-slate-700 rounded-lg p-3">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-400">Est. USD received</span>
                                        <span className="text-white">~$0.00</span>
                                    </div>
                                </div>

                                <button className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-medium transition-colors">
                                    Sell Now
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </Layout>
    );
}