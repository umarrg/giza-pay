import { useState } from 'react';
import { Eye, EyeOff, Copy, ArrowUpRight, ArrowDownLeft, RefreshCw } from 'lucide-react';
import useStore from '@/store/useStore';

export default function WalletCard() {
    const { wallets } = useStore();
    const [selectedWallet, setSelectedWallet] = useState('naira');
    const [showBalance, setShowBalance] = useState(true);

    const walletTypes = [
        { id: 'naira', label: 'Naira', symbol: '₦', flag: '🇳🇬' },
        { id: 'dollar', label: 'Dollar', symbol: '$', flag: '🇺🇸' },
        { id: 'crypto', label: 'Crypto', symbol: '₿', flag: '🌐' }
    ];

    const getCurrentWalletBalance = () => {
        if (selectedWallet === 'naira') {
            return '₦' + wallets.naira.balance.toLocaleString();
        } else if (selectedWallet === 'dollar') {
            return '$' + wallets.dollar.balance.toLocaleString();
        } else {
            return '$' + Object.entries(wallets.crypto)
                .reduce((total, [coin, amount]) => {
                    const rate = coin === 'USDT' ? 1 : coin === 'BTC' ? 65000 : coin === 'ETH' ? 3200 : 600;
                    return total + (amount * rate);
                }, 0).toFixed(2);
        }
    };

    return (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-white">Wallets</h2>
                <div className="flex items-center space-x-2">
                    {walletTypes.map((type) => (
                        <button
                            key={type.id}
                            onClick={() => setSelectedWallet(type.id)}
                            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${selectedWallet === type.id
                                ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/50'
                                : 'text-slate-400 hover:text-white hover:bg-slate-800'
                                }`}
                        >
                            <span className="mr-1">{type.flag}</span>
                            {type.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 mb-6">
                <div className="flex items-start justify-between mb-4">
                    <div>
                        <p className="text-slate-400 text-sm mb-2">Available Balance</p>
                        <div className="flex items-center space-x-3">
                            <h3 className="text-3xl font-bold text-white">
                                {showBalance ? getCurrentWalletBalance() : '****'}
                            </h3>
                            <button
                                onClick={() => setShowBalance(!showBalance)}
                                className="p-2 rounded-lg hover:bg-slate-700 transition-colors"
                            >
                                {showBalance ? <EyeOff className="w-4 h-4 text-slate-400" /> : <Eye className="w-4 h-4 text-slate-400" />}
                            </button>
                        </div>
                    </div>
                    <button className="p-2 rounded-lg hover:bg-slate-700 transition-colors">
                        <RefreshCw className="w-4 h-4 text-slate-400" />
                    </button>
                </div>

                {selectedWallet !== 'crypto' && (
                    <div className="pt-4 border-t border-slate-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-slate-500 text-xs mb-1">Account Number</p>
                                <div className="flex items-center space-x-2">
                                    <p className="text-sm font-medium text-white">
                                        {selectedWallet === 'naira' ? wallets.naira.accountNumber : wallets.dollar.accountNumber}
                                    </p>
                                    <button className="p-1 rounded hover:bg-slate-700">
                                        <Copy className="w-3 h-3 text-slate-400" />
                                    </button>
                                </div>
                            </div>
                            <div>
                                <p className="text-slate-500 text-xs mb-1">Bank</p>
                                <p className="text-sm font-medium text-white">
                                    {selectedWallet === 'naira' ? 'GizoPay Bank' : 'GizoPay USD'}
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            <div className="grid grid-cols-3 gap-3">
                <button className="flex flex-col items-center space-y-2 p-3 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors">
                    <ArrowUpRight className="w-5 h-5 text-indigo-400" />
                    <span className="text-xs text-slate-300">Send</span>
                </button>
                <button className="flex flex-col items-center space-y-2 p-3 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors">
                    <ArrowDownLeft className="w-5 h-5 text-green-400" />
                    <span className="text-xs text-slate-300">Receive</span>
                </button>
                <button className="flex flex-col items-center space-y-2 p-3 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors">
                    <RefreshCw className="w-5 h-5 text-purple-400" />
                    <span className="text-xs text-slate-300">Exchange</span>
                </button>
            </div>
        </div>
    );
}