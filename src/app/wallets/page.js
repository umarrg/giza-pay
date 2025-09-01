"use client"
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
    Wallet,
    Plus,
    Eye,
    EyeOff,
    TrendingUp,
    TrendingDown,
    MoreHorizontal,
    ArrowUpRight,
    ArrowDownLeft,
    CreditCard,
    Banknote,
    Bitcoin,
    Copy,
    Check,
    ExternalLink,
    QrCode,
    Send,
    Download,
    X,
    Info
} from 'lucide-react';
import Layout from '@/components/Layout';
import useStore from '@/store/useStore';

export default function Wallets() {
    const router = useRouter();
    const { wallets, exchangeRates, user } = useStore();
    const [showBalance, setShowBalance] = useState(true);
    const [selectedWallet, setSelectedWallet] = useState(null);
    const [copiedField, setCopiedField] = useState('');

    const walletData = [
        {
            id: 'naira',
            name: 'Naira Wallet',
            currency: 'NGN',
            symbol: '₦',
            balance: wallets.naira.balance,
            type: 'fiat',
            gradient: 'from-green-600 to-emerald-700',
            accountNumber: '1234567890',
            bankName: 'NairaPay Digital Bank',
            sortCode: '999999',
            iban: 'NG12NAIR1234567890123456',
            description: 'Your primary Nigerian Naira wallet'
        },
        {
            id: 'dollar',
            name: 'Dollar Wallet',
            currency: 'USD',
            symbol: '$',
            balance: wallets.dollar.balance,
            type: 'fiat',
            gradient: 'from-blue-600 to-indigo-700',
            accountNumber: '2345678901',
            bankName: 'NairaPay USD Account',
            swiftCode: 'NAIRNGLA',
            routingNumber: '021000021',
            description: 'US Dollar wallet for international transactions'
        },
        {
            id: 'pounds',
            name: 'Pounds Wallet',
            currency: 'GBP',
            symbol: '£',
            balance: 850.75,
            type: 'fiat',
            gradient: 'from-purple-600 to-violet-700',
            accountNumber: '3456789012',
            bankName: 'NairaPay GBP Account',
            sortCode: '12-34-56',
            iban: 'GB12NAIR12345678901234',
            description: 'British Pound wallet for UK transactions'
        },

    ];

    const recentTransactions = [
        {
            id: 1,
            type: 'received',
            amount: 25000,
            currency: 'NGN',
            description: 'Payment from John Doe',
            date: '2 hours ago',
            wallet: 'Naira Wallet'
        },
        {
            id: 2,
            type: 'sent',
            amount: 5000,
            currency: 'NGN',
            description: 'Transfer to Savings',
            date: '5 hours ago',
            wallet: 'Naira Wallet'
        },
        {
            id: 3,
            type: 'received',
            amount: 100,
            currency: 'USD',
            description: 'Freelance payment',
            date: '1 day ago',
            wallet: 'Dollar Wallet'
        },
        {
            id: 4,
            type: 'sent',
            amount: 50,
            currency: 'GBP',
            description: 'Online purchase',
            date: '2 days ago',
            wallet: 'Pounds Wallet'
        }
    ];

    const getTotalBalance = () => {
        const ngnValue = wallets.naira.balance;
        const usdValue = wallets.dollar.balance * 750; // Mock exchange rate
        const gbpValue = 850.75 * 950; // Mock exchange rate
        const cryptoValue = (wallets.crypto.BTC * 45000) + (wallets.crypto.ETH * 2800); // Mock crypto values

        return formatCurrency(ngnValue + usdValue + gbpValue + cryptoValue, 'NGN');
    };

    const formatCurrency = (amount, currency) => {
        if (currency === 'NGN') {
            return new Intl.NumberFormat('en-NG', {
                style: 'currency',
                currency: 'NGN'
            }).format(amount);
        } else if (currency === 'USD') {
            return new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD'
            }).format(amount);
        } else if (currency === 'GBP') {
            return new Intl.NumberFormat('en-GB', {
                style: 'currency',
                currency: 'GBP'
            }).format(amount);
        } else if (currency === 'BTC' || currency === 'CRYPTO') {
            return `₿${parseFloat(amount).toFixed(6)}`;
        }
        return amount.toLocaleString();
    };

    const handleCopy = async (text, field) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopiedField(field);
            setTimeout(() => setCopiedField(''), 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    };

    const handleWalletClick = (wallet) => {
        if (wallet.type === 'crypto') {
            router.push('/crypto');
        } else {
            setSelectedWallet(wallet);
        }
    };

    const getWalletIcon = (type, currency) => {
        if (type === 'crypto') return Bitcoin;
        if (currency === 'NGN') return Banknote;
        if (currency === 'USD') return CreditCard;
        if (currency === 'GBP') return Wallet;
        return Wallet;
    };

    return (
        <Layout>
            <div className="p-6 space-y-6">
                {/* Header */}
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold text-white">My Wallets</h1>
                        <p className="text-slate-400">Manage your multi-currency digital wallets</p>
                    </div>
                    <button className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors shadow-lg">
                        <Plus className="w-4 h-4" />
                        <span>Add Wallet</span>
                    </button>
                </div>

                {/* Total Balance Card */}
                <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-800 rounded-2xl p-8 text-white shadow-2xl">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-indigo-100 text-sm font-medium">Total Portfolio Value</p>
                            <div className="flex items-center space-x-3 mt-3">
                                <h2 className="text-4xl font-bold">
                                    {showBalance ? getTotalBalance() : '••••••••'}
                                </h2>
                                <button
                                    onClick={() => setShowBalance(!showBalance)}
                                    className="p-2 hover:bg-white/20 rounded-xl transition-colors"
                                >
                                    {showBalance ? <EyeOff className="w-6 h-6" /> : <Eye className="w-6 h-6" />}
                                </button>
                            </div>
                            <p className="text-indigo-200 text-sm mt-2">Across all currencies</p>
                        </div>
                        <div className="text-right">
                            <div className="flex items-center space-x-1 text-green-300 mb-1">
                                <TrendingUp className="w-5 h-5" />
                                <span className="text-lg font-semibold">+18.7%</span>
                            </div>
                            <p className="text-indigo-200 text-xs">This month</p>
                        </div>
                    </div>
                </div>

                {/* Wallets Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {walletData.map((wallet) => {
                        const IconComponent = getWalletIcon(wallet.type, wallet.currency);
                        return (
                            <div
                                key={wallet.id}
                                className="bg-slate-800 rounded-2xl p-6 border border-slate-700 hover:border-slate-600 transition-all duration-300 hover:shadow-xl cursor-pointer group"
                                onClick={() => handleWalletClick(wallet)}
                            >
                                <div className="flex justify-between items-start mb-6">
                                    <div className={`w-14 h-14 bg-gradient-to-br ${wallet.gradient} rounded-2xl flex items-center justify-center shadow-lg`}>
                                        <IconComponent className="w-7 h-7 text-white" />
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        {wallet.type === 'crypto' && (
                                            <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-indigo-400 transition-colors" />
                                        )}
                                        <button className="p-1 text-slate-400 hover:text-white opacity-0 group-hover:opacity-100 transition-all">
                                            <MoreHorizontal className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <h3 className="font-semibold text-white text-lg">{wallet.name}</h3>
                                        <span className="text-xs text-slate-400 uppercase font-medium bg-slate-700 px-2 py-1 rounded-full">
                                            {wallet.currency}
                                        </span>
                                    </div>

                                    <p className="text-2xl font-bold text-white">
                                        {showBalance ? formatCurrency(wallet.balance, wallet.currency) : '••••••••'}
                                    </p>

                                    <div className="flex items-center justify-between">
                                        <p className="text-xs text-slate-400">{wallet.description}</p>
                                        <div className="flex items-center space-x-1 text-green-400">
                                            <TrendingUp className="w-3 h-3" />
                                            <span className="text-xs font-medium">+5.2%</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex space-x-2 mt-6">
                                    <button
                                        className="flex-1 bg-indigo-500 hover:bg-indigo-600 text-white py-2.5 px-4 rounded-xl text-sm font-medium transition-colors shadow-md"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            // Handle send action
                                        }}
                                    >
                                        <Send className="w-4 h-4 inline mr-1" />
                                        Send
                                    </button>
                                    <button
                                        className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-2.5 px-4 rounded-xl text-sm font-medium transition-colors"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            if (wallet.type !== 'crypto') {
                                                setSelectedWallet(wallet);
                                            }
                                        }}
                                    >
                                        <QrCode className="w-4 h-4 inline mr-1" />
                                        Receive
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <button className="bg-slate-800 hover:bg-slate-700 p-4 rounded-xl border border-slate-700 transition-colors group">
                        <ArrowUpRight className="w-6 h-6 text-indigo-400 mb-2 group-hover:text-indigo-300" />
                        <p className="text-sm font-medium text-white">Send Money</p>
                        <p className="text-xs text-slate-400">Transfer funds</p>
                    </button>

                    <button className="bg-slate-800 hover:bg-slate-700 p-4 rounded-xl border border-slate-700 transition-colors group">
                        <ArrowDownLeft className="w-6 h-6 text-green-400 mb-2 group-hover:text-green-300" />
                        <p className="text-sm font-medium text-white">Receive</p>
                        <p className="text-xs text-slate-400">Get paid</p>
                    </button>

                    <button className="bg-slate-800 hover:bg-slate-700 p-4 rounded-xl border border-slate-700 transition-colors group">
                        <TrendingUp className="w-6 h-6 text-purple-400 mb-2 group-hover:text-purple-300" />
                        <p className="text-sm font-medium text-white">Exchange</p>
                        <p className="text-xs text-slate-400">Convert currency</p>
                    </button>

                    <button className="bg-slate-800 hover:bg-slate-700 p-4 rounded-xl border border-slate-700 transition-colors group">
                        <Download className="w-6 h-6 text-blue-400 mb-2 group-hover:text-blue-300" />
                        <p className="text-sm font-medium text-white">Statement</p>
                        <p className="text-xs text-slate-400">Download</p>
                    </button>
                </div>

                {/* Recent Transactions */}
                <div className="bg-slate-800 rounded-2xl border border-slate-700 shadow-lg">
                    <div className="p-6 border-b border-slate-700">
                        <div className="flex justify-between items-center">
                            <h3 className="text-xl font-semibold text-white">Recent Transactions</h3>
                            <button className="text-indigo-400 hover:text-indigo-300 text-sm font-medium transition-colors">
                                View all
                            </button>
                        </div>
                    </div>
                    <div className="p-6 space-y-4">
                        {recentTransactions.map((transaction) => (
                            <div key={transaction.id} className="flex items-center justify-between p-4 hover:bg-slate-700/50 rounded-xl transition-colors">
                                <div className="flex items-center space-x-4">
                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${transaction.type === 'received'
                                        ? 'bg-green-500/10 text-green-400'
                                        : 'bg-red-500/10 text-red-400'
                                        }`}>
                                        {transaction.type === 'received'
                                            ? <ArrowDownLeft className="w-6 h-6" />
                                            : <ArrowUpRight className="w-6 h-6" />
                                        }
                                    </div>
                                    <div>
                                        <p className="font-medium text-white">{transaction.description}</p>
                                        <p className="text-sm text-slate-400">{transaction.wallet} • {transaction.date}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className={`font-semibold text-lg ${transaction.type === 'received' ? 'text-green-400' : 'text-red-400'
                                        }`}>
                                        {transaction.type === 'received' ? '+' : '-'}
                                        {formatCurrency(transaction.amount, transaction.currency)}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Wallet Details Modal */}
                {selectedWallet && (
                    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                        <div className="bg-slate-800 rounded-2xl p-6 max-w-md w-full border border-slate-700 shadow-2xl">
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center space-x-3">
                                    <div className={`w-12 h-12 bg-gradient-to-br ${selectedWallet.gradient} rounded-xl flex items-center justify-center`}>
                                        {React.createElement(getWalletIcon(selectedWallet.type, selectedWallet.currency), {
                                            className: "w-6 h-6 text-white"
                                        })}
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-semibold text-white">{selectedWallet.name}</h3>
                                        <p className="text-sm text-slate-400">{selectedWallet.description}</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setSelectedWallet(null)}
                                    className="p-2 text-slate-400 hover:text-white transition-colors"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <div className="space-y-4">
                                <div className="bg-slate-700 rounded-xl p-4">
                                    <p className="text-sm text-slate-400 mb-2">Current Balance</p>
                                    <p className="text-2xl font-bold text-white">
                                        {formatCurrency(selectedWallet.balance, selectedWallet.currency)}
                                    </p>
                                </div>

                                {/* Account Details */}
                                <div className="space-y-3">
                                    <h4 className="text-lg font-semibold text-white">Account Details</h4>

                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between bg-slate-700 rounded-lg p-3">
                                            <div>
                                                <p className="text-xs text-slate-400">Account Number</p>
                                                <p className="text-white font-mono">{selectedWallet.accountNumber}</p>
                                            </div>
                                            <button
                                                onClick={() => handleCopy(selectedWallet.accountNumber, 'accountNumber')}
                                                className="p-2 text-slate-400 hover:text-white transition-colors"
                                            >
                                                {copiedField === 'accountNumber' ?
                                                    <Check className="w-4 h-4 text-green-400" /> :
                                                    <Copy className="w-4 h-4" />
                                                }
                                            </button>
                                        </div>

                                        <div className="flex items-center justify-between bg-slate-700 rounded-lg p-3">
                                            <div>
                                                <p className="text-xs text-slate-400">Bank Name</p>
                                                <p className="text-white">{selectedWallet.bankName}</p>
                                            </div>
                                            <button
                                                onClick={() => handleCopy(selectedWallet.bankName, 'bankName')}
                                                className="p-2 text-slate-400 hover:text-white transition-colors"
                                            >
                                                {copiedField === 'bankName' ?
                                                    <Check className="w-4 h-4 text-green-400" /> :
                                                    <Copy className="w-4 h-4" />
                                                }
                                            </button>
                                        </div>

                                        <div className="flex items-center justify-between bg-slate-700 rounded-lg p-3">
                                            <div>
                                                <p className="text-xs text-slate-400">Account Holder</p>
                                                <p className="text-white">{user?.name || 'John Adebayo'}</p>
                                            </div>
                                            <button
                                                onClick={() => handleCopy(user?.name || 'John Adebayo', 'accountHolder')}
                                                className="p-2 text-slate-400 hover:text-white transition-colors"
                                            >
                                                {copiedField === 'accountHolder' ?
                                                    <Check className="w-4 h-4 text-green-400" /> :
                                                    <Copy className="w-4 h-4" />
                                                }
                                            </button>
                                        </div>

                                        {selectedWallet.sortCode && (
                                            <div className="flex items-center justify-between bg-slate-700 rounded-lg p-3">
                                                <div>
                                                    <p className="text-xs text-slate-400">Sort Code</p>
                                                    <p className="text-white font-mono">{selectedWallet.sortCode}</p>
                                                </div>
                                                <button
                                                    onClick={() => handleCopy(selectedWallet.sortCode, 'sortCode')}
                                                    className="p-2 text-slate-400 hover:text-white transition-colors"
                                                >
                                                    {copiedField === 'sortCode' ?
                                                        <Check className="w-4 h-4 text-green-400" /> :
                                                        <Copy className="w-4 h-4" />
                                                    }
                                                </button>
                                            </div>
                                        )}

                                        {selectedWallet.iban && (
                                            <div className="flex items-center justify-between bg-slate-700 rounded-lg p-3">
                                                <div>
                                                    <p className="text-xs text-slate-400">IBAN</p>
                                                    <p className="text-white font-mono text-sm">{selectedWallet.iban}</p>
                                                </div>
                                                <button
                                                    onClick={() => handleCopy(selectedWallet.iban, 'iban')}
                                                    className="p-2 text-slate-400 hover:text-white transition-colors"
                                                >
                                                    {copiedField === 'iban' ?
                                                        <Check className="w-4 h-4 text-green-400" /> :
                                                        <Copy className="w-4 h-4" />
                                                    }
                                                </button>
                                            </div>
                                        )}

                                        {selectedWallet.swiftCode && (
                                            <div className="flex items-center justify-between bg-slate-700 rounded-lg p-3">
                                                <div>
                                                    <p className="text-xs text-slate-400">SWIFT Code</p>
                                                    <p className="text-white font-mono">{selectedWallet.swiftCode}</p>
                                                </div>
                                                <button
                                                    onClick={() => handleCopy(selectedWallet.swiftCode, 'swiftCode')}
                                                    className="p-2 text-slate-400 hover:text-white transition-colors"
                                                >
                                                    {copiedField === 'swiftCode' ?
                                                        <Check className="w-4 h-4 text-green-400" /> :
                                                        <Copy className="w-4 h-4" />
                                                    }
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3">
                                    <div className="flex items-start space-x-2">
                                        <Info className="w-4 h-4 text-blue-400 mt-0.5" />
                                        <p className="text-xs text-blue-300">
                                            Share these details with people who want to send you money. All transfers are secure and monitored.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex space-x-3">
                                    <button
                                        onClick={() => {
                                            const details = `Account: ${selectedWallet.accountNumber}\nBank: ${selectedWallet.bankName}\nName: ${user?.name || 'John Adebayo'}`;
                                            handleCopy(details, 'allDetails');
                                        }}
                                        className="flex-1 bg-indigo-500 hover:bg-indigo-600 text-white py-3 rounded-xl font-medium transition-colors flex items-center justify-center space-x-2"
                                    >
                                        {copiedField === 'allDetails' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                                        <span>Copy All Details</span>
                                    </button>
                                    <button className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-xl font-medium transition-colors">
                                        Generate QR
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </Layout>
    );
}