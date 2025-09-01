"use client"
import { useState } from 'react';
import WalletCard from './cards/WalletCard';
import QuickActions from './cards/QuickActions';
import TransactionList from './cards/TransactionList';
import CryptoPortfolio from './cards/CryptoPortfolio';
import ExchangeRates from './cards/ExchangeRates';
import SpendingAnalytics from './cards/SpendingAnalytics';
import {
    TrendingUp,
    TrendingDown,
    DollarSign,
    Bitcoin,
    Activity,
    ArrowUpRight,
    ArrowDownLeft
} from 'lucide-react';
import useStore from '@/store/useStore';

export default function Dashboard() {
    const { wallets, transactions, exchangeRates } = useStore();
    const [selectedWallet, setSelectedWallet] = useState('naira');

    const stats = [
        {
            title: 'Total Balance (NGN)',
            value: '₦' + wallets.naira.balance.toLocaleString(),
            change: '+12.5%',
            trend: 'up',
            icon: DollarSign,
            color: 'from-green-500 to-emerald-600'
        },
        {
            title: 'USD Balance',
            value: '$' + wallets.dollar.balance.toLocaleString(),
            change: '+8.2%',
            trend: 'up',
            icon: DollarSign,
            color: 'from-blue-500 to-indigo-600'
        },
        {
            title: 'Crypto Portfolio',
            value: '$' + (wallets.crypto.BTC * exchangeRates.BTC_USD + wallets.crypto.ETH * exchangeRates.ETH_USD).toFixed(2),
            change: '+25.8%',
            trend: 'up',
            icon: Bitcoin,
            color: 'from-orange-500 to-amber-600'
        },
        {
            title: 'This Month',
            value: '₦85,000',
            change: '-5.3%',
            trend: 'down',
            icon: Activity,
            color: 'from-purple-500 to-pink-600'
        }
    ];

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div>
                <h1 className="text-2xl font-bold text-white">Welcome back, {useStore.getState().user.name.split(' ')[0]}!</h1>
                <p className="text-slate-400 mt-1">Here's your financial overview for today</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, idx) => (
                    <div key={idx} className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                        <div className="flex items-start justify-between mb-4">
                            <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color}`}>
                                <stat.icon className="w-5 h-5 text-white" />
                            </div>
                            <div className={`flex items-center space-x-1 text-sm ${stat.trend === 'up' ? 'text-green-400' : 'text-red-400'
                                }`}>
                                {stat.trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                                <span>{stat.change}</span>
                            </div>
                        </div>
                        <p className="text-slate-400 text-sm mb-1">{stat.title}</p>
                        <p className="text-2xl font-bold text-white">{stat.value}</p>
                    </div>
                ))}
            </div>

            {/* Wallet Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <WalletCard />
                </div>
                <div>
                    <ExchangeRates />
                </div>
            </div>

            {/* Quick Actions */}
            <QuickActions />

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <TransactionList transactions={transactions.slice(0, 5)} />
                    <SpendingAnalytics />
                </div>
                <div>
                    <CryptoPortfolio />
                </div>
            </div>
        </div>
    );
}