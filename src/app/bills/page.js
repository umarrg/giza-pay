"use client"
import { useState } from 'react';
import { Zap, Smartphone, Wifi, Tv, Globe, GraduationCap } from 'lucide-react';
import useStore from '@/store/useStore';
import Layout from '@/components/Layout';

export default function PayBills() {
    const { wallets, addTransaction, updateWallet } = useStore();
    const [selectedCategory, setSelectedCategory] = useState('electricity');
    const [provider, setProvider] = useState('');
    const [customerInfo, setCustomerInfo] = useState('');
    const [amount, setAmount] = useState('');
    const [phone, setPhone] = useState('');

    const categories = [
        { id: 'electricity', label: 'Electricity', icon: Zap, color: 'from-yellow-500 to-orange-500' },
        { id: 'airtime', label: 'Airtime', icon: Smartphone, color: 'from-blue-500 to-cyan-500' },
        { id: 'data', label: 'Data', icon: Wifi, color: 'from-green-500 to-emerald-500' },
        { id: 'cable', label: 'Cable TV', icon: Tv, color: 'from-purple-500 to-pink-500' },
        { id: 'internet', label: 'Internet', icon: Globe, color: 'from-red-500 to-rose-500' },
        { id: 'education', label: 'Education', icon: GraduationCap, color: 'from-indigo-500 to-blue-500' },
    ];

    const providers = {
        electricity: ['EKEDC', 'IKEDC', 'AEDC', 'BEDC', 'JED', 'KAEDCO'],
        airtime: ['MTN', 'Glo', 'Airtel', '9mobile'],
        data: ['MTN Data', 'Glo Data', 'Airtel Data', '9mobile Data'],
        cable: ['DSTV', 'GOTV', 'Startimes', 'ShowMax'],
        internet: ['Spectranet', 'Smile', 'Swift', 'ntel'],
        education: ['WAEC', 'JAMB', 'NECO', 'NABTEB'],
    };

    const dataBundles = [
        { size: '1GB', price: 500, validity: '1 day' },
        { size: '2GB', price: 1000, validity: '3 days' },
        { size: '5GB', price: 2000, validity: '7 days' },
        { size: '10GB', price: 3500, validity: '30 days' },
        { size: '20GB', price: 5000, validity: '30 days' },
        { size: '50GB', price: 10000, validity: '30 days' },
    ];

    const handlePayment = async () => {
        const transaction = {
            id: `TXN${Date.now()}`,
            type: 'debit',
            category: 'bills',
            amount: parseFloat(amount),
            currency: 'NGN',
            description: `${provider} - ${selectedCategory}`,
            from: 'John Doe',
            to: provider,
            status: 'completed',
            date: new Date().toISOString(),
            reference: `BILL-${Date.now()}`
        };

        addTransaction(transaction);
        updateWallet('naira', { balance: wallets.naira.balance - parseFloat(amount) });

        // Reset form
        setAmount('');
        setCustomerInfo('');
        setPhone('');
    };

    return (
        <Layout>
            <div className="max-w-4xl mx-auto space-y-6">
                {/* Page Header */}
                <div>
                    <h1 className="text-2xl font-bold text-white">Pay Bills</h1>
                    <p className="text-slate-400 mt-1">Quick and secure bill payments</p>
                </div>

                {/* Categories */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                    {categories.map((category) => {
                        const Icon = category.icon;
                        return (
                            <button
                                key={category.id}
                                onClick={() => setSelectedCategory(category.id)}
                                className={`p-4 rounded-xl border transition-all ${selectedCategory === category.id
                                    ? 'bg-indigo-500/10 border-indigo-500 text-white'
                                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                                    }`}
                            >
                                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center mx-auto mb-2`}>
                                    <Icon className="w-5 h-5 text-white" />
                                </div>
                                <p className="text-xs font-medium">{category.label}</p>
                            </button>
                        );
                    })}
                </div>

                {/* Payment Form */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                    <h2 className="text-lg font-semibold text-white mb-4">
                        Pay {categories.find(c => c.id === selectedCategory)?.label}
                    </h2>

                    <div className="space-y-4">
                        {/* Provider Selection */}
                        <div>
                            <label className="text-sm text-slate-400 mb-2 block">Select Provider</label>
                            <select
                                value={provider}
                                onChange={(e) => setProvider(e.target.value)}
                                className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:border-indigo-500 focus:outline-none"
                            >
                                <option value="">Choose provider</option>
                                {providers[selectedCategory]?.map((p) => (
                                    <option key={p} value={p}>{p}</option>
                                ))}
                            </select>
                        </div>

                        {/* Customer Info */}
                        {(selectedCategory === 'electricity' || selectedCategory === 'cable') && (
                            <div>
                                <label className="text-sm text-slate-400 mb-2 block">
                                    {selectedCategory === 'electricity' ? 'Meter Number' : 'Decoder Number'}
                                </label>
                                <input
                                    type="text"
                                    value={customerInfo}
                                    onChange={(e) => setCustomerInfo(e.target.value)}
                                    placeholder={selectedCategory === 'electricity' ? 'Enter meter number' : 'Enter decoder number'}
                                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
                                />
                            </div>
                        )}

                        {/* Phone Number for Airtime/Data */}
                        {(selectedCategory === 'airtime' || selectedCategory === 'data') && (
                            <div>
                                <label className="text-sm text-slate-400 mb-2 block">Phone Number</label>
                                <input
                                    type="tel"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    placeholder="080XXXXXXXX"
                                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
                                />
                            </div>
                        )}

                        {/* Data Bundles */}
                        {selectedCategory === 'data' && (
                            <div>
                                <label className="text-sm text-slate-400 mb-2 block">Select Bundle</label>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                    {dataBundles.map((bundle) => (
                                        <button
                                            key={bundle.size}
                                            onClick={() => setAmount(bundle.price.toString())}
                                            className="p-3 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors text-left"
                                        >
                                            <p className="text-white font-medium">{bundle.size}</p>
                                            <p className="text-indigo-400 text-sm">₦{bundle.price}</p>
                                            <p className="text-slate-500 text-xs">{bundle.validity}</p>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Amount */}
                        <div>
                            <label className="text-sm text-slate-400 mb-2 block">Amount</label>
                            <div className="relative">
                                <span className="absolute left-4 top-3.5 text-slate-400">₦</span>
                                <input
                                    type="number"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                    placeholder="0.00"
                                    className="w-full pl-10 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
                                />
                            </div>

                            {/* Quick Amounts for Airtime */}
                            {selectedCategory === 'airtime' && (
                                <div className="grid grid-cols-4 gap-2 mt-2">
                                    {[100, 200, 500, 1000].map((amt) => (
                                        <button
                                            key={amt}
                                            onClick={() => setAmount(amt.toString())}
                                            className="py-2 rounded-lg bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white transition-colors text-sm"
                                        >
                                            ₦{amt}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        <button
                            onClick={handlePayment}
                            disabled={!provider || !amount || (selectedCategory === 'airtime' || selectedCategory === 'data' ? !phone : false)}
                            className="w-full py-3 rounded-lg bg-indigo-500 text-white hover:bg-indigo-600 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Pay ₦{amount || '0'}
                        </button>
                    </div>
                </div>

                {/* Recent Bills */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                    <h2 className="text-lg font-semibold text-white mb-4">Recent Payments</h2>
                    <div className="space-y-3">
                        {[
                            { provider: 'EKEDC', amount: 15000, date: '2024-03-17', type: 'Electricity' },
                            { provider: 'MTN', amount: 2000, date: '2024-03-16', type: 'Airtime' },
                            { provider: 'DSTV', amount: 8900, date: '2024-03-15', type: 'Cable TV' },
                        ].map((bill, idx) => (
                            <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-slate-800">
                                <div>
                                    <p className="text-white font-medium">{bill.provider}</p>
                                    <p className="text-slate-400 text-sm">{bill.type} • {bill.date}</p>
                                </div>
                                <p className="text-white font-medium">₦{bill.amount.toLocaleString()}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </Layout>
    );
}
