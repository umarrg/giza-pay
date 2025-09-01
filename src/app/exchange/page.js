"use client"
import { useState, useEffect } from 'react';
import {
    ArrowUpDown,
    TrendingUp,
    TrendingDown,
    RefreshCw,
    Clock,
    Info,
    CheckCircle,
    AlertCircle,
    Calculator
} from 'lucide-react';
import useStore from '@/store/useStore';
import Layout from '@/components/Layout';

export default function Exchange() {
    const { wallets, exchangeRates } = useStore();
    const [fromCurrency, setFromCurrency] = useState('NGN');
    const [toCurrency, setToCurrency] = useState('USD');
    const [fromAmount, setFromAmount] = useState('');
    const [toAmount, setToAmount] = useState('');
    const [currentRate, setCurrentRate] = useState(750);
    const [isLoading, setIsLoading] = useState(false);
    const [showConfirmation, setShowConfirmation] = useState(false);

    const currencies = [
        { code: 'NGN', name: 'Nigerian Naira', symbol: '₦', balance: wallets.naira.balance },
        { code: 'USD', name: 'US Dollar', symbol: '$', balance: wallets.dollar.balance },
        { code: 'EUR', name: 'Euro', symbol: '€', balance: 2150.25 },
        { code: 'GBP', name: 'British Pound', symbol: '£', balance: 875.80 },
    ];

    const exchangeHistory = [
        {
            id: 1,
            from: 'NGN',
            to: 'USD',
            fromAmount: 375000,
            toAmount: 500,
            rate: 750,
            date: '2024-01-15',
            time: '14:30',
            status: 'completed',
            fee: 1875
        },
        {
            id: 2,
            from: 'USD',
            to: 'EUR',
            fromAmount: 200,
            toAmount: 184.50,
            rate: 0.9225,
            date: '2024-01-12',
            time: '09:15',
            status: 'completed',
            fee: 2
        },
        {
            id: 3,
            from: 'EUR',
            to: 'GBP',
            fromAmount: 100,
            toAmount: 87.25,
            rate: 0.8725,
            date: '2024-01-10',
            time: '16:45',
            status: 'completed',
            fee: 1.5
        }
    ];

    const liveRates = [
        { pair: 'NGN/USD', rate: 750.50, change: '+0.25%', trend: 'up', high: 752.00, low: 748.25 },
        { pair: 'USD/EUR', rate: 0.9225, change: '-0.15%', trend: 'down', high: 0.9250, low: 0.9200 },
        { pair: 'USD/GBP', rate: 0.7825, change: '+0.08%', trend: 'up', high: 0.7835, low: 0.7810 },
        { pair: 'EUR/GBP', rate: 0.8725, change: '+0.32%', trend: 'up', high: 0.8730, low: 0.8715 },
    ];

    useEffect(() => {
        if (fromAmount && currentRate) {
            if (fromCurrency === 'NGN' && toCurrency === 'USD') {
                setToAmount((parseFloat(fromAmount) / currentRate).toFixed(2));
            } else if (fromCurrency === 'USD' && toCurrency === 'NGN') {
                setToAmount((parseFloat(fromAmount) * currentRate).toFixed(2));
            } else {
                // For other currency pairs, use mock calculations
                setToAmount((parseFloat(fromAmount) * 0.92).toFixed(2));
            }
        } else {
            setToAmount('');
        }
    }, [fromAmount, currentRate, fromCurrency, toCurrency]);

    const getFromCurrency = () => currencies.find(c => c.code === fromCurrency);
    const getToCurrency = () => currencies.find(c => c.code === toCurrency);

    const handleSwapCurrencies = () => {
        const tempCurrency = fromCurrency;
        setFromCurrency(toCurrency);
        setToCurrency(tempCurrency);
        setFromAmount(toAmount);
        setToAmount(fromAmount);
    };

    const handleFromAmountChange = (value) => {
        if (value === '' || /^\d*\.?\d*$/.test(value)) {
            setFromAmount(value);
        }
    };

    const calculateFee = () => {
        if (!fromAmount) return 0;
        return parseFloat(fromAmount) * 0.005; // 0.5% fee
    };

    const handleExchange = () => {
        setShowConfirmation(true);
    };

    const confirmExchange = () => {
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            setShowConfirmation(false);
            setFromAmount('');
            setToAmount('');
            alert('Exchange completed successfully!');
        }, 2000);
    };

    const formatCurrency = (amount, currencyCode) => {
        const currency = currencies.find(c => c.code === currencyCode);
        if (!currency) return amount;

        if (currencyCode === 'NGN') {
            return new Intl.NumberFormat('en-NG', {
                style: 'currency',
                currency: 'NGN'
            }).format(amount);
        }

        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: currencyCode
        }).format(amount);
    };

    return (
        <Layout>
            <div className="p-6 max-w-6xl mx-auto space-y-6">
                {/* Header */}
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold text-white">Currency Exchange</h1>
                        <p className="text-slate-400">Convert between different currencies with live rates</p>
                    </div>
                    <button
                        onClick={() => setCurrentRate(750 + Math.random() * 10 - 5)}
                        className="flex items-center space-x-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors"
                    >
                        <RefreshCw className="w-4 h-4" />
                        <span>Refresh Rates</span>
                    </button>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
                    {/* Exchange Form */}
                    <div className="xl:col-span-2">
                        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                            <div className="flex items-center space-x-2 mb-6">
                                <Calculator className="w-5 h-5 text-indigo-400" />
                                <h3 className="text-lg font-semibold text-white">Currency Converter</h3>
                            </div>

                            {/* From Currency */}
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-slate-300 mb-2">From</label>
                                <div className="flex space-x-3">
                                    <select
                                        value={fromCurrency}
                                        onChange={(e) => setFromCurrency(e.target.value)}
                                        className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-3 text-white focus:border-indigo-500 focus:outline-none min-w-[120px]"
                                    >
                                        {currencies.map((currency) => (
                                            <option key={currency.code} value={currency.code}>
                                                {currency.code}
                                            </option>
                                        ))}
                                    </select>
                                    <div className="flex-1 relative">
                                        <span className="absolute left-3 top-3 text-slate-400 text-sm">
                                            {getFromCurrency()?.symbol}
                                        </span>
                                        <input
                                            type="text"
                                            value={fromAmount}
                                            onChange={(e) => handleFromAmountChange(e.target.value)}
                                            placeholder="0.00"
                                            className="w-full bg-slate-700 border border-slate-600 rounded-lg pl-8 pr-4 py-3 text-white placeholder-slate-400 focus:border-indigo-500 focus:outline-none"
                                        />
                                    </div>
                                </div>
                                <p className="text-xs text-slate-400 mt-2">
                                    Available: {formatCurrency(getFromCurrency()?.balance, fromCurrency)}
                                </p>
                            </div>

                            {/* Swap Button */}
                            <div className="flex justify-center mb-4">
                                <button
                                    onClick={handleSwapCurrencies}
                                    className="p-3 bg-indigo-500 hover:bg-indigo-600 text-white rounded-full transition-colors"
                                >
                                    <ArrowUpDown className="w-4 h-4" />
                                </button>
                            </div>

                            {/* To Currency */}
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-slate-300 mb-2">To</label>
                                <div className="flex space-x-3">
                                    <select
                                        value={toCurrency}
                                        onChange={(e) => setToCurrency(e.target.value)}
                                        className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-3 text-white focus:border-indigo-500 focus:outline-none min-w-[120px]"
                                    >
                                        {currencies.filter(c => c.code !== fromCurrency).map((currency) => (
                                            <option key={currency.code} value={currency.code}>
                                                {currency.code}
                                            </option>
                                        ))}
                                    </select>
                                    <div className="flex-1 relative">
                                        <span className="absolute left-3 top-3 text-slate-400 text-sm">
                                            {getToCurrency()?.symbol}
                                        </span>
                                        <input
                                            type="text"
                                            value={toAmount}
                                            readOnly
                                            placeholder="0.00"
                                            className="w-full bg-slate-600 border border-slate-600 rounded-lg pl-8 pr-4 py-3 text-white placeholder-slate-400 cursor-not-allowed"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Exchange Rate Info */}
                            <div className="bg-slate-700 rounded-lg p-4 mb-6">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center space-x-2">
                                        <Info className="w-4 h-4 text-indigo-400" />
                                        <span className="text-sm text-white">Live Exchange Rate</span>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm text-white font-medium">
                                            1 {fromCurrency} = {(fromCurrency === 'NGN' ? (1 / currentRate).toFixed(6) : currentRate)} {toCurrency}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex justify-between text-xs text-slate-400">
                                    <span>Last updated: 30 seconds ago</span>
                                    <span className="flex items-center space-x-1 text-green-400">
                                        <TrendingUp className="w-3 h-3" />
                                        <span>+0.25%</span>
                                    </span>
                                </div>
                            </div>

                            {/* Transaction Summary */}
                            {fromAmount && toAmount && (
                                <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-lg p-4 mb-6">
                                    <h4 className="text-sm font-medium text-indigo-300 mb-3">Transaction Summary</h4>
                                    <div className="space-y-2 text-sm">
                                        <div className="flex justify-between">
                                            <span className="text-slate-400">You send</span>
                                            <span className="text-white font-medium">{formatCurrency(fromAmount, fromCurrency)}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-slate-400">Exchange fee (0.5%)</span>
                                            <span className="text-white">{formatCurrency(calculateFee(), fromCurrency)}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-slate-400">Exchange rate</span>
                                            <span className="text-white">1:{(fromCurrency === 'NGN' ? (1 / currentRate).toFixed(4) : currentRate)}</span>
                                        </div>
                                        <div className="border-t border-indigo-500/20 pt-2 mt-2">
                                            <div className="flex justify-between">
                                                <span className="text-indigo-300 font-medium">You receive</span>
                                                <span className="text-indigo-300 font-medium">{formatCurrency(toAmount, toCurrency)}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Exchange Button */}
                            <button
                                onClick={handleExchange}
                                disabled={!fromAmount || !toAmount || parseFloat(fromAmount) <= 0}
                                className="w-full bg-indigo-500 hover:bg-indigo-600 disabled:bg-slate-600 disabled:cursor-not-allowed text-white py-3 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                            >
                                <ArrowUpDown className="w-4 h-4" />
                                <span>Exchange Currency</span>
                            </button>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="xl:col-span-2 space-y-6">
                        {/* Live Rates */}
                        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                            <h3 className="text-lg font-semibold text-white mb-4">Live Exchange Rates</h3>
                            <div className="space-y-4">
                                {liveRates.map((rate, index) => (
                                    <div key={index} className="flex items-center justify-between p-3 bg-slate-700 rounded-lg">
                                        <div>
                                            <p className="text-sm font-medium text-white">{rate.pair}</p>
                                            <p className="text-xs text-slate-400">H: {rate.high} L: {rate.low}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm font-medium text-white">{rate.rate}</p>
                                            <div className={`flex items-center space-x-1 text-xs ${rate.trend === 'up' ? 'text-green-400' : 'text-red-400'
                                                }`}>
                                                {rate.trend === 'up' ? (
                                                    <TrendingUp className="w-3 h-3" />
                                                ) : (
                                                    <TrendingDown className="w-3 h-3" />
                                                )}
                                                <span>{rate.change}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Currency Balances */}
                        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                            <h3 className="text-lg font-semibold text-white mb-4">Your Balances</h3>
                            <div className="space-y-3">
                                {currencies.map((currency) => (
                                    <div key={currency.code} className="flex items-center justify-between p-3 bg-slate-700 rounded-lg">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center">
                                                <span className="text-white text-xs font-medium">{currency.symbol}</span>
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-white">{currency.name}</p>
                                                <p className="text-xs text-slate-400">{currency.code}</p>
                                            </div>
                                        </div>
                                        <p className="text-sm font-medium text-white">
                                            {formatCurrency(currency.balance, currency.code)}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Exchange History */}
                <div className="bg-slate-800 rounded-xl border border-slate-700">
                    <div className="p-6 border-b border-slate-700">
                        <h3 className="text-lg font-semibold text-white">Recent Exchanges</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-slate-700">
                                    <th className="text-left p-4 text-slate-400 font-medium">Date</th>
                                    <th className="text-left p-4 text-slate-400 font-medium">Exchange</th>
                                    <th className="text-right p-4 text-slate-400 font-medium">Amount</th>
                                    <th className="text-right p-4 text-slate-400 font-medium">Rate</th>
                                    <th className="text-right p-4 text-slate-400 font-medium">Fee</th>
                                    <th className="text-center p-4 text-slate-400 font-medium">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {exchangeHistory.map((exchange) => (
                                    <tr key={exchange.id} className="border-b border-slate-700 last:border-b-0 hover:bg-slate-700/50">
                                        <td className="p-4">
                                            <div>
                                                <p className="text-sm text-white">{exchange.date}</p>
                                                <p className="text-xs text-slate-400">{exchange.time}</p>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <div className="flex items-center space-x-2">
                                                <span className="text-sm text-white">{exchange.from}</span>
                                                <ArrowUpDown className="w-3 h-3 text-slate-400" />
                                                <span className="text-sm text-white">{exchange.to}</span>
                                            </div>
                                        </td>
                                        <td className="text-right p-4">
                                            <div>
                                                <p className="text-sm text-white">{formatCurrency(exchange.fromAmount, exchange.from)}</p>
                                                <p className="text-xs text-green-400">+{formatCurrency(exchange.toAmount, exchange.to)}</p>
                                            </div>
                                        </td>
                                        <td className="text-right p-4">
                                            <span className="text-sm text-white">{exchange.rate}</span>
                                        </td>
                                        <td className="text-right p-4">
                                            <span className="text-sm text-slate-300">{formatCurrency(exchange.fee, exchange.from)}</span>
                                        </td>
                                        <td className="text-center p-4">
                                            <div className="flex items-center justify-center space-x-1 text-green-400">
                                                <CheckCircle className="w-4 h-4" />
                                                <span className="text-xs capitalize">{exchange.status}</span>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Confirmation Modal */}
                {showConfirmation && (
                    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                        <div className="bg-slate-800 rounded-xl p-6 max-w-md w-full border border-slate-700">
                            <div className="text-center mb-6">
                                <div className="w-16 h-16 bg-indigo-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <ArrowUpDown className="w-8 h-8 text-indigo-400" />
                                </div>
                                <h3 className="text-xl font-semibold text-white mb-2">Confirm Exchange</h3>
                                <p className="text-slate-400">Please review your exchange details</p>
                            </div>

                            <div className="bg-slate-700 rounded-lg p-4 mb-6 space-y-2">
                                <div className="flex justify-between">
                                    <span className="text-slate-400">From</span>
                                    <span className="text-white font-medium">{formatCurrency(fromAmount, fromCurrency)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-400">To</span>
                                    <span className="text-white font-medium">{formatCurrency(toAmount, toCurrency)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-400">Fee</span>
                                    <span className="text-white">{formatCurrency(calculateFee(), fromCurrency)}</span>
                                </div>
                                <div className="flex justify-between border-t border-slate-600 pt-2">
                                    <span className="text-indigo-300 font-medium">Total Deducted</span>
                                    <span className="text-indigo-300 font-medium">
                                        {formatCurrency(parseFloat(fromAmount) + calculateFee(), fromCurrency)}
                                    </span>
                                </div>
                            </div>

                            <div className="flex space-x-3">
                                <button
                                    onClick={() => setShowConfirmation(false)}
                                    className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-lg font-medium transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={confirmExchange}
                                    disabled={isLoading}
                                    className="flex-1 bg-indigo-500 hover:bg-indigo-600 disabled:bg-indigo-400 text-white py-3 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                                >
                                    {isLoading ? (
                                        <>
                                            <RefreshCw className="w-4 h-4 animate-spin" />
                                            <span>Processing...</span>
                                        </>
                                    ) : (
                                        <span>Confirm Exchange</span>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </Layout>
    );
}