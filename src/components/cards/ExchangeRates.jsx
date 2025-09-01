import useStore from '@/store/useStore';
import { RefreshCw, TrendingUp, TrendingDown } from 'lucide-react';

export default function ExchangeRates() {
    const { exchangeRates } = useStore();

    const rates = [
        { from: 'USD', to: 'NGN', rate: exchangeRates.USD_NGN, change: '+0.5%', trend: 'up' },
        { from: 'EUR', to: 'NGN', rate: exchangeRates.EUR_NGN, change: '+0.3%', trend: 'up' },
        { from: 'GBP', to: 'NGN', rate: exchangeRates.GBP_NGN, change: '-0.2%', trend: 'down' },
    ];

    return (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-white">Exchange Rates</h2>
                <button className="p-2 rounded-lg hover:bg-slate-800 transition-colors">
                    <RefreshCw className="w-4 h-4 text-slate-400" />
                </button>
            </div>

            <div className="space-y-3">
                {rates.map((rate) => (
                    <div key={`${rate.from}-${rate.to}`} className="flex items-center justify-between p-3 rounded-lg bg-slate-800">
                        <div className="flex items-center space-x-3">
                            <div className="flex items-center space-x-1">
                                <span className="text-sm font-medium text-white">{rate.from}</span>
                                <span className="text-slate-500">→</span>
                                <span className="text-sm font-medium text-white">{rate.to}</span>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-sm font-semibold text-white">₦{rate.rate.toLocaleString()}</p>
                            <div className={`flex items-center justify-end space-x-1 text-xs ${rate.trend === 'up' ? 'text-green-400' : 'text-red-400'
                                }`}>
                                {rate.trend === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                                <span>{rate.change}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <button className="w-full mt-4 py-2 rounded-lg bg-indigo-500/20 text-indigo-400 border border-indigo-500/50 hover:bg-indigo-500/30 transition-colors text-sm font-medium">
                Exchange Currency
            </button>
        </div>
    );
}
