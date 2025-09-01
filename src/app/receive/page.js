"use client"
import { useState } from 'react';
import {
    QrCode,
    Copy,
    Check,
    Share2,
    Download,
    Wallet,
    Mail,
    MessageSquare,
    Link as LinkIcon,
    User
} from 'lucide-react';
import useStore from '@/store/useStore';
import Layout from '@/components/Layout';

export default function Receive() {
    const { wallets, user } = useStore();
    const [selectedWallet, setSelectedWallet] = useState('naira');
    const [amount, setAmount] = useState('');
    const [description, setDescription] = useState('');
    const [copied, setCopied] = useState('');
    const [activeTab, setActiveTab] = useState('qr');

    const walletOptions = [
        { id: 'naira', name: 'Main Wallet', currency: 'NGN', address: `GizoPay@${user.email.split('@')[0]}` },
        { id: 'dollar', name: 'USD Wallet', currency: 'USD', address: `usd@${user.email.split('@')[0]}` }
    ];

    const selectedWalletData = walletOptions.find(w => w.id === selectedWallet);

    const handleCopy = async (text, type) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(type);
            setTimeout(() => setCopied(''), 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    };

    const paymentLink = `https://GizoPay.app/pay/${selectedWalletData?.address}${amount ? `?amount=${amount}` : ''}${description ? `&desc=${encodeURIComponent(description)}` : ''}`;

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

    const shareOptions = [
        {
            id: 'whatsapp',
            name: 'WhatsApp',
            icon: MessageSquare,
            color: 'text-green-400',
            action: () => {
                const text = `Please send me ${amount ? formatCurrency(parseFloat(amount)) : 'money'} to my GizoPay wallet: ${paymentLink}`;
                window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
            }
        },
        {
            id: 'email',
            name: 'Email',
            icon: Mail,
            color: 'text-blue-400',
            action: () => {
                const subject = 'Payment Request - GizoPay';
                const body = `Hi,\n\nPlease send me ${amount ? formatCurrency(parseFloat(amount)) : 'money'} to my GizoPay wallet.\n\nPayment Link: ${paymentLink}\n\nThanks!`;
                window.open(`mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`, '_blank');
            }
        },
        {
            id: 'copy',
            name: 'Copy Link',
            icon: LinkIcon,
            color: 'text-indigo-400',
            action: () => handleCopy(paymentLink, 'link')
        }
    ];

    return (
        <Layout>
            <div className="p-6 max-w-2xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-white mb-2">Receive Money</h1>
                    <p className="text-slate-400">Generate payment requests and QR codes</p>
                </div>

                {/* Wallet Selection */}
                <div className="mb-6">
                    <h3 className="text-lg font-semibold text-white mb-4">Select Wallet</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {walletOptions.map((wallet) => (
                            <button
                                key={wallet.id}
                                onClick={() => setSelectedWallet(wallet.id)}
                                className={`p-4 rounded-xl border text-left transition-all ${selectedWallet === wallet.id
                                    ? 'border-indigo-500 bg-indigo-500/10'
                                    : 'border-slate-700 bg-slate-800 hover:border-slate-600'
                                    }`}
                            >
                                <div className="flex items-center space-x-3">
                                    <div className={`w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center`}>
                                        <Wallet className="w-5 h-5 text-white" />
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-white">{wallet.name}</h4>
                                        <p className="text-sm text-slate-400">{wallet.currency}</p>
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Amount and Description */}
                <div className="mb-8 space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                            Amount (Optional)
                        </label>
                        <div className="relative">
                            <span className="absolute left-3 top-3 text-slate-400">₦</span>
                            <input
                                type="text"
                                value={amount}
                                onChange={(e) => {
                                    const value = e.target.value;
                                    if (value === '' || /^\d*\.?\d*$/.test(value)) {
                                        setAmount(value);
                                    }
                                }}
                                placeholder="0.00"
                                className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-8 pr-4 py-3 text-white placeholder-slate-400 focus:border-indigo-500 focus:outline-none"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                            Description (Optional)
                        </label>
                        <input
                            type="text"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Payment for..."
                            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:border-indigo-500 focus:outline-none"
                        />
                    </div>
                </div>

                {/* Tabs */}
                <div className="mb-6">
                    <div className="flex space-x-1 bg-slate-800 rounded-lg p-1">
                        <button
                            onClick={() => setActiveTab('qr')}
                            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${activeTab === 'qr'
                                ? 'bg-indigo-500 text-white'
                                : 'text-slate-400 hover:text-white'
                                }`}
                        >
                            QR Code
                        </button>
                        <button
                            onClick={() => setActiveTab('details')}
                            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${activeTab === 'details'
                                ? 'bg-indigo-500 text-white'
                                : 'text-slate-400 hover:text-white'
                                }`}
                        >
                            Wallet Details
                        </button>
                    </div>
                </div>

                {/* QR Code Tab */}
                {activeTab === 'qr' && (
                    <div className="space-y-6">
                        <div className="bg-slate-800 rounded-xl p-8 text-center">
                            <div className="w-48 h-48 bg-white rounded-xl mx-auto mb-4 flex items-center justify-center">
                                <QrCode className="w-32 h-32 text-slate-900" />
                            </div>
                            <p className="text-slate-400 text-sm">
                                Scan this QR code to send money to your wallet
                            </p>
                            {amount && (
                                <p className="text-white font-semibold mt-2">
                                    Amount: {formatCurrency(parseFloat(amount))}
                                </p>
                            )}
                            {description && (
                                <p className="text-slate-300 text-sm mt-1">{description}</p>
                            )}
                        </div>

                        {/* Share Options */}
                        <div>
                            <h4 className="text-sm font-medium text-slate-300 mb-3">Share Payment Request</h4>
                            <div className="grid grid-cols-3 gap-4">
                                {shareOptions.map((option) => (
                                    <button
                                        key={option.id}
                                        onClick={option.action}
                                        className="p-4 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl transition-colors"
                                    >
                                        <option.icon className={`w-6 h-6 ${option.color} mx-auto mb-2`} />
                                        <p className="text-sm text-white">{option.name}</p>
                                        {copied === 'link' && option.id === 'copy' && (
                                            <p className="text-xs text-green-400 mt-1">Copied!</p>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* Wallet Details Tab */}
                {activeTab === 'details' && (
                    <div className="space-y-6">
                        <div className="bg-slate-800 rounded-xl p-6">
                            <h4 className="font-semibold text-white mb-4">Wallet Information</h4>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm text-slate-400 mb-1">Wallet Address</label>
                                    <div className="flex items-center justify-between bg-slate-900 rounded-lg p-3">
                                        <span className="text-white font-mono text-sm">{selectedWalletData?.address}</span>
                                        <button
                                            onClick={() => handleCopy(selectedWalletData?.address, 'address')}
                                            className="text-indigo-400 hover:text-indigo-300 transition-colors"
                                        >
                                            {copied === 'address' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                                        </button>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm text-slate-400 mb-1">Account Name</label>
                                    <div className="flex items-center justify-between bg-slate-900 rounded-lg p-3">
                                        <span className="text-white">{user.name}</span>
                                        <button
                                            onClick={() => handleCopy(user.name, 'name')}
                                            className="text-indigo-400 hover:text-indigo-300 transition-colors"
                                        >
                                            {copied === 'name' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                                        </button>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm text-slate-400 mb-1">Bank Name</label>
                                    <div className="flex items-center justify-between bg-slate-900 rounded-lg p-3">
                                        <span className="text-white">GizoPay Digital Bank</span>
                                        <button
                                            onClick={() => handleCopy('GizoPay Digital Bank', 'bank')}
                                            className="text-indigo-400 hover:text-indigo-300 transition-colors"
                                        >
                                            {copied === 'bank' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                                        </button>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm text-slate-400 mb-1">Account Number</label>
                                    <div className="flex items-center justify-between bg-slate-900 rounded-lg p-3">
                                        <span className="text-white font-mono">2087456321</span>
                                        <button
                                            onClick={() => handleCopy('2087456321', 'account')}
                                            className="text-indigo-400 hover:text-indigo-300 transition-colors"
                                        >
                                            {copied === 'account' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-6 p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-lg">
                                <p className="text-indigo-300 text-sm">
                                    <strong>Note:</strong> Share these details with people who want to send you money.
                                    They can use any banking app or visit any bank to transfer to your GizoPay wallet.
                                </p>
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="grid grid-cols-2 gap-4">
                            <button
                                onClick={() => handleCopy(`Account Name: John Adebayo\nAccount Number: 2087456321\nBank: GizoPay Digital Bank`, 'all')}
                                className="flex items-center justify-center space-x-2 p-4 bg-indigo-500 hover:bg-indigo-600 rounded-lg text-white transition-colors"
                            >
                                {copied === 'all' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                                <span>Copy All Details</span>
                            </button>
                            <button
                                onClick={() => {
                                    const details = `Send money to:\nJohn Adebayo\n2087456321\nGizoPay Digital Bank`;
                                    navigator.share ? navigator.share({ text: details }) : handleCopy(details, 'share');
                                }}
                                className="flex items-center justify-center space-x-2 p-4 bg-slate-700 hover:bg-slate-600 rounded-lg text-white transition-colors"
                            >
                                <Share2 className="w-4 h-4" />
                                <span>Share Details</span>
                            </button>
                        </div>
                    </div>
                )}
            </div>

        </Layout>
    )
}

