import useStore from '@/store/useStore';
import { Bitcoin, TrendingUp, TrendingDown } from 'lucide-react';

export default function CryptoPortfolio() {
    const { wallets, exchangeRates } = useStore();

    const cryptoData = [
        {
            symbol: 'BTC',
            name: 'Bitcoin',
            amount: wallets.crypto.BTC,
            price: exchangeRates.BTC_USD,
            change: '+5.2%',
            trend: 'up',
            color: 'from-orange-500 to-amber-600'
        },
        {
            symbol: 'ETH',
            name: 'Ethereum',
            amount: wallets.crypto.ETH,
            price: exchangeRates.ETH_USD,
            change: '+3.8%',
            trend: 'up',
            color: 'from-blue-500 to-indigo-600'
        },
        {
            symbol: 'USDT',
            name: 'Tether',
            amount: wallets.crypto.USDT,
            price: 1,
            change: '0.0%',
            trend: 'neutral',
            color: 'from-green-500 to-emerald-600'
        },
        {
            symbol: 'BNB',
            name: 'Binance Coin',
            amount: wallets.crypto.BNB,
            price: 600,
            change: '-1.2%',
            trend: 'down',
            color: 'from-yellow-500 to-orange-600'
        }
    ];

    const totalValue = cryptoData.reduce((sum, crypto) => sum + (crypto.amount * crypto.price), 0);

    return (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-white">Crypto Portfolio</h2>
                <div className="flex items-center space-x-2">
                    <Bitcoin className="w-4 h-4 text-orange-400" />
                    <span className="text-sm font-medium text-white">${totalValue.toFixed(2)}</span>
                </div>
            </div>

            <div className="space-y-3">
                {cryptoData.map((crypto) => (
                    <div key={crypto.symbol} className="p-3 rounded-lg bg-slate-800">
                        <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center space-x-3">
                                <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${crypto.color} flex items-center justify-center`}>
                                    <span className="text-white text-xs font-bold">{crypto.symbol}</span>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-white">{crypto.name}</p>
                                    <p className="text-xs text-slate-400">{crypto.amount} {crypto.symbol}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-sm font-medium text-white">
                                    ${(crypto.amount * crypto.price).toFixed(2)}
                                </p>
                                <div className={`flex items-center justify-end space-x-1 text-xs ${crypto.trend === 'up' ? 'text-green-400' : crypto.trend === 'down' ? 'text-red-400' : 'text-slate-400'
                                    }`}>
                                    {crypto.trend === 'up' && <TrendingUp className="w-3 h-3" />}
                                    {crypto.trend === 'down' && <TrendingDown className="w-3 h-3" />}
                                    <span>{crypto.change}</span>
                                </div>
                            </div>
                        </div>
                        <div className="w-full bg-slate-700 rounded-full h-1.5">
                            <div
                                className={`h-1.5 rounded-full bg-gradient-to-r ${crypto.color}`}
                                style={{ width: `${(crypto.amount * crypto.price / totalValue) * 100}%` }}
                            />
                        </div>
                    </div>
                ))}
            </div>

            <button className="w-full mt-4 py-2 rounded-lg bg-indigo-500/20 text-indigo-400 border border-indigo-500/50 hover:bg-indigo-500/30 transition-colors text-sm font-medium">
                Trade Crypto
            </button>
        </div>
    );
}
