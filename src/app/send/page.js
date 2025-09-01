"use client"

import { useState } from 'react';
import {
    Send,
    Search,
    User,
    Clock,
    ChevronRight,
    Wallet,
    CreditCard,
    Building,
    Phone,
    Mail,
    Check
} from 'lucide-react';
import Layout from '@/components/Layout';
import useStore from '@/store/useStore';

export default function SendMoney() {
    const { wallets } = useStore();
    const [step, setStep] = useState(1);
    const [selectedWallet, setSelectedWallet] = useState('naira');
    const [amount, setAmount] = useState('');
    const [recipient, setRecipient] = useState('');
    const [transferType, setTransferType] = useState('wallet');
    const [searchResults, setSearchResults] = useState([]);

    const walletOptions = [
        { id: 'naira', name: 'Main Wallet', balance: wallets.naira.balance, currency: 'NGN' },
        { id: 'dollar', name: 'USD Wallet', balance: wallets.dollar.balance, currency: 'USD' }
    ];

    const recentRecipients = [
        {
            id: 1,
            name: 'John Adebayo',
            email: 'john.adebayo@email.com',
            type: 'wallet',
            avatar: 'JA',
            lastSent: '2 days ago'
        },
        {
            id: 2,
            name: 'Sarah Johnson',
            phone: '+234 801 234 5678',
            type: 'bank',
            avatar: 'SJ',
            lastSent: '1 week ago'
        },
        {
            id: 3,
            name: 'Michael Chen',
            email: 'michael.chen@email.com',
            type: 'wallet',
            avatar: 'MC',
            lastSent: '3 days ago'
        }
    ];

    const transferTypes = [
        {
            id: 'wallet',
            name: 'GizoPay Wallet',
            description: 'Send to another GizoPay user',
            icon: Wallet,
            fee: 'Free'
        },
        {
            id: 'bank',
            name: 'Bank Transfer',
            description: 'Send to any Nigerian bank',
            icon: Building,
            fee: '₦25'
        },
        {
            id: 'card',
            name: 'Debit Card',
            description: 'Send to debit card number',
            icon: CreditCard,
            fee: '₦50'
        }
    ];

    const formatCurrency = (amount, currency = 'NGN') => {
        if (currency === 'NGN') {
            return new Intl.NumberFormat('en-NG', {
                style: 'currency',
                currency: 'NGN'
            }).format(amount);
        }
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: currency
        }).format(amount);
    };

    const selectedWalletData = walletOptions.find(w => w.id === selectedWallet);

    const handleAmountChange = (e) => {
        const value = e.target.value;
        if (value === '' || /^\d*\.?\d*$/.test(value)) {
            setAmount(value);
        }
    };

    const handleSendMoney = () => {
        // Handle send money logic
        console.log('Sending money:', {
            wallet: selectedWallet,
            amount,
            recipient,
            transferType
        });
        setStep(4); // Success step
    };

    if (step === 4) {
        return (
            <Layout>
                <div className="p-6 max-w-md mx-auto">
                    <div className="text-center space-y-6">
                        <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto">
                            <Check className="w-10 h-10 text-white" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-white mb-2">Transfer Successful!</h2>
                            <p className="text-slate-400">Your money has been sent successfully</p>
                        </div>
                        <div className="bg-slate-800 rounded-xl p-4 space-y-2">
                            <div className="flex justify-between">
                                <span className="text-slate-400">Amount</span>
                                <span className="text-white font-semibold">{formatCurrency(parseFloat(amount))}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-slate-400">Recipient</span>
                                <span className="text-white font-semibold">{recipient}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-slate-400">Transaction Fee</span>
                                <span className="text-white font-semibold">₦25</span>
                            </div>
                        </div>
                        <button
                            onClick={() => { setStep(1); setAmount(''); setRecipient(''); }}
                            className="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-3 rounded-lg font-medium transition-colors"
                        >
                            Send Another
                        </button>
                    </div>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <div className="p-6 max-w-2xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-white mb-2">Send Money</h1>
                    <p className="text-slate-400">Transfer funds quickly and securely</p>
                </div>

                {/* Progress Steps */}
                <div className="flex items-center mb-8">
                    {[1, 2, 3].map((stepNum) => (
                        <div key={stepNum} className="flex items-center">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${step >= stepNum
                                ? 'bg-indigo-500 text-white'
                                : 'bg-slate-700 text-slate-400'
                                }`}>
                                {stepNum}
                            </div>
                            {stepNum < 3 && (
                                <div className={`h-0.5 w-16 mx-2 ${step > stepNum ? 'bg-indigo-500' : 'bg-slate-700'
                                    }`} />
                            )}
                        </div>
                    ))}
                </div>

                {/* Step 1: Choose Transfer Type & Wallet */}
                {step === 1 && (
                    <div className="space-y-6">
                        {/* Transfer Types */}
                        <div>
                            <h3 className="text-lg font-semibold text-white mb-4">Choose Transfer Method</h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {transferTypes.map((type) => (
                                    <button
                                        key={type.id}
                                        onClick={() => setTransferType(type.id)}
                                        className={`p-4 rounded-xl border text-left transition-all ${transferType === type.id
                                            ? 'border-indigo-500 bg-indigo-500/10'
                                            : 'border-slate-700 bg-slate-800 hover:border-slate-600'
                                            }`}
                                    >
                                        <type.icon className={`w-6 h-6 mb-3 ${transferType === type.id ? 'text-indigo-400' : 'text-slate-400'
                                            }`} />
                                        <h4 className="font-medium text-white mb-1">{type.name}</h4>
                                        <p className="text-sm text-slate-400 mb-2">{type.description}</p>
                                        <p className="text-xs text-indigo-400">Fee: {type.fee}</p>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Wallet Selection */}
                        <div>
                            <h3 className="text-lg font-semibold text-white mb-4">Select Wallet</h3>
                            <div className="space-y-3">
                                {walletOptions.map((wallet) => (
                                    <button
                                        key={wallet.id}
                                        onClick={() => setSelectedWallet(wallet.id)}
                                        className={`w-full p-4 rounded-xl border text-left transition-all ${selectedWallet === wallet.id
                                            ? 'border-indigo-500 bg-indigo-500/10'
                                            : 'border-slate-700 bg-slate-800 hover:border-slate-600'
                                            }`}
                                    >
                                        <div className="flex justify-between items-center">
                                            <div>
                                                <h4 className="font-medium text-white">{wallet.name}</h4>
                                                <p className="text-sm text-slate-400">{wallet.currency}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-semibold text-white">
                                                    {formatCurrency(wallet.balance, wallet.currency)}
                                                </p>
                                            </div>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <button
                            onClick={() => setStep(2)}
                            className="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-3 rounded-lg font-medium transition-colors"
                        >
                            Continue
                        </button>
                    </div>
                )}

                {/* Step 2: Select Recipient */}
                {step === 2 && (
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-lg font-semibold text-white mb-4">Select Recipient</h3>

                            {/* Search */}
                            <div className="relative mb-6">
                                <Search className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                                <input
                                    type="text"
                                    placeholder={transferType === 'wallet' ? 'Search by email or username' : transferType === 'bank' ? 'Enter account number' : 'Enter card number'}
                                    value={recipient}
                                    onChange={(e) => setRecipient(e.target.value)}
                                    className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-4 py-3 text-white placeholder-slate-400 focus:border-indigo-500 focus:outline-none"
                                />
                            </div>

                            {/* Recent Recipients */}
                            <div>
                                <h4 className="text-sm font-medium text-slate-300 mb-3">Recent Recipients</h4>
                                <div className="space-y-2">
                                    {recentRecipients
                                        .filter(r => r.type === transferType)
                                        .map((person) => (
                                            <button
                                                key={person.id}
                                                onClick={() => setRecipient(person.email || person.phone)}
                                                className="w-full p-3 bg-slate-800 border border-slate-700 rounded-lg hover:border-slate-600 transition-colors"
                                            >
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center space-x-3">
                                                        <div className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center">
                                                            <span className="text-white text-sm font-medium">{person.avatar}</span>
                                                        </div>
                                                        <div className="text-left">
                                                            <p className="font-medium text-white">{person.name}</p>
                                                            <p className="text-sm text-slate-400">{person.email || person.phone}</p>
                                                        </div>
                                                    </div>
                                                    <ChevronRight className="w-5 h-5 text-slate-400" />
                                                </div>
                                            </button>
                                        ))}
                                </div>
                            </div>
                        </div>

                        <div className="flex space-x-4">
                            <button
                                onClick={() => setStep(1)}
                                className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-lg font-medium transition-colors"
                            >
                                Back
                            </button>
                            <button
                                onClick={() => setStep(3)}
                                disabled={!recipient}
                                className="flex-1 bg-indigo-500 hover:bg-indigo-600 disabled:bg-slate-600 disabled:cursor-not-allowed text-white py-3 rounded-lg font-medium transition-colors"
                            >
                                Continue
                            </button>
                        </div>
                    </div>
                )}

                {/* Step 3: Enter Amount & Review */}
                {step === 3 && (
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-lg font-semibold text-white mb-4">Enter Amount</h3>

                            <div className="text-center mb-6">
                                <div className="inline-flex items-center space-x-2 mb-4">
                                    <span className="text-2xl text-slate-400">₦</span>
                                    <input
                                        type="text"
                                        value={amount}
                                        onChange={handleAmountChange}
                                        placeholder="0.00"
                                        className="text-4xl font-bold text-white bg-transparent border-none outline-none text-center w-48"
                                    />
                                </div>
                                <p className="text-slate-400">
                                    Balance: {formatCurrency(selectedWalletData?.balance, selectedWalletData?.currency)}
                                </p>
                            </div>

                            {/* Quick Amount Buttons */}
                            <div className="grid grid-cols-4 gap-2 mb-6">
                                {[1000, 5000, 10000, 20000].map((quickAmount) => (
                                    <button
                                        key={quickAmount}
                                        onClick={() => setAmount(quickAmount.toString())}
                                        className="py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-sm transition-colors"
                                    >
                                        ₦{quickAmount.toLocaleString()}
                                    </button>
                                ))}
                            </div>

                            {/* Transaction Summary */}
                            <div className="bg-slate-800 rounded-xl p-4 space-y-3">
                                <h4 className="font-medium text-white">Transaction Summary</h4>
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-slate-400">From</span>
                                        <span className="text-white">{selectedWalletData?.name}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-slate-400">To</span>
                                        <span className="text-white">{recipient}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-slate-400">Amount</span>
                                        <span className="text-white">{amount ? formatCurrency(parseFloat(amount)) : '₦0.00'}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-slate-400">Fee</span>
                                        <span className="text-white">₦25</span>
                                    </div>
                                    <div className="border-t border-slate-700 pt-2">
                                        <div className="flex justify-between font-medium">
                                            <span className="text-white">Total</span>
                                            <span className="text-white">
                                                {amount ? formatCurrency(parseFloat(amount) + 25) : '₦25.00'}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex space-x-4">
                            <button
                                onClick={() => setStep(2)}
                                className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-lg font-medium transition-colors"
                            >
                                Back
                            </button>
                            <button
                                onClick={handleSendMoney}
                                disabled={!amount || parseFloat(amount) <= 0}
                                className="flex-1 bg-indigo-500 hover:bg-indigo-600 disabled:bg-slate-600 disabled:cursor-not-allowed text-white py-3 rounded-lg font-medium transition-colors"
                            >
                                Send Money
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </Layout>
    );
}