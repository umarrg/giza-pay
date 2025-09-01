"use client"
import { useState } from 'react';
import { Plus, CreditCard, Lock, Unlock, Trash2, Eye, EyeOff, Copy, Settings } from 'lucide-react';
import Layout from '@/components/Layout';
import useStore from '@/store/useStore';

export default function Cards() {
    const { cards, toggleCardLock, deleteCard, addCard } = useStore();
    const [showCardDetails, setShowCardDetails] = useState({});
    const [showCreateModal, setShowCreateModal] = useState(false);

    return (
        <Layout>
            <div className="space-y-6">
                {/* Page Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-white">Cards</h1>
                        <p className="text-slate-400 mt-1">Manage your virtual and physical cards</p>
                    </div>
                    <button
                        onClick={() => setShowCreateModal(true)}
                        className="flex items-center space-x-2 px-4 py-2 bg-indigo-500 hover:bg-indigo-600 rounded-lg transition-colors"
                    >
                        <Plus className="w-4 h-4 text-white" />
                        <span className="text-white text-sm font-medium">Create Card</span>
                    </button>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {cards.map((card) => (
                        <div key={card.id} className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                            {/* Card Visual */}
                            <div className={`relative h-48 rounded-xl ${card.color} p-6 mb-4`}>
                                <div className="flex justify-between items-start mb-8">
                                    <div>
                                        <p className="text-white/80 text-sm">GizoPay</p>
                                        <p className="text-white/60 text-xs capitalize">{card.category} Card</p>
                                    </div>
                                    <CreditCard className="w-8 h-8 text-white/80" />
                                </div>

                                <div className="mb-4">
                                    <p className="text-white/60 text-xs mb-1">Card Number</p>
                                    <p className="text-lg font-mono text-white">
                                        {showCardDetails[card.id] ? card.cardNumber : '**** **** **** ' + card.cardNumber.slice(-4)}
                                    </p>
                                </div>

                                <div className="flex justify-between">
                                    <div>
                                        <p className="text-white/60 text-xs mb-1">Valid Thru</p>
                                        <p className="text-sm font-mono text-white">{card.expiryDate}</p>
                                    </div>
                                    <div>
                                        <p className="text-white/60 text-xs mb-1">CVV</p>
                                        <p className="text-sm font-mono text-white">
                                            {showCardDetails[card.id] ? '123' : '***'}
                                        </p>
                                    </div>
                                </div>

                                {card.isLocked && (
                                    <div className="absolute inset-0 bg-black/50 rounded-xl flex items-center justify-center">
                                        <Lock className="w-12 h-12 text-white/50" />
                                    </div>
                                )}
                            </div>

                            {/* Card Info */}
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-slate-400">Balance</span>
                                    {/* <span className="text-sm font-semibold text-white">
                                        {card.type === 'naira' ? '₦' : '}{card.balance.toLocaleString()}
                  </span> */}
                                </div>

                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-slate-400">Status</span>
                                    <span className={`text-xs px-2 py-1 rounded-full ${card.isActive ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                                        }`}>
                                        {card.isActive ? 'Active' : 'Inactive'}
                                    </span>
                                </div>

                                {/* Card Actions */}
                                <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-800">
                                    <button
                                        onClick={() => setShowCardDetails({
                                            ...showCardDetails,
                                            [card.id]: !showCardDetails[card.id]
                                        })}
                                        className="flex flex-col items-center space-y-1 p-2 rounded-lg hover:bg-slate-800 transition-colors"
                                    >
                                        {showCardDetails[card.id] ? <EyeOff className="w-4 h-4 text-slate-400" /> : <Eye className="w-4 h-4 text-slate-400" />}
                                        <span className="text-xs text-slate-400">View</span>
                                    </button>

                                    <button
                                        onClick={() => toggleCardLock(card.id)}
                                        className="flex flex-col items-center space-y-1 p-2 rounded-lg hover:bg-slate-800 transition-colors"
                                    >
                                        {card.isLocked ? <Unlock className="w-4 h-4 text-slate-400" /> : <Lock className="w-4 h-4 text-slate-400" />}
                                        <span className="text-xs text-slate-400">{card.isLocked ? 'Unlock' : 'Lock'}</span>
                                    </button>

                                    <button
                                        onClick={() => deleteCard(card.id)}
                                        className="flex flex-col items-center space-y-1 p-2 rounded-lg hover:bg-slate-800 transition-colors"
                                    >
                                        <Trash2 className="w-4 h-4 text-red-400" />
                                        <span className="text-xs text-slate-400">Delete</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}

                    {/* Add New Card */}
                    <button
                        onClick={() => setShowCreateModal(true)}
                        className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col items-center justify-center space-y-4 hover:bg-slate-800 transition-colors min-h-[380px]"
                    >
                        <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center">
                            <Plus className="w-8 h-8 text-slate-400" />
                        </div>
                        <div className="text-center">
                            <p className="text-white font-medium">Create New Card</p>
                            <p className="text-slate-400 text-sm mt-1">Virtual or Physical</p>
                        </div>
                    </button>
                </div>

                {/* Features */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
                        <div className="flex items-center space-x-3">
                            <div className="p-2 rounded-lg bg-indigo-500/20">
                                <CreditCard className="w-5 h-5 text-indigo-400" />
                            </div>
                            <div>
                                <p className="text-white font-medium">Virtual Cards</p>
                                <p className="text-slate-400 text-sm">Create unlimited virtual cards</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
                        <div className="flex items-center space-x-3">
                            <div className="p-2 rounded-lg bg-green-500/20">
                                <Lock className="w-5 h-5 text-green-400" />
                            </div>
                            <div>
                                <p className="text-white font-medium">Secure & Safe</p>
                                <p className="text-slate-400 text-sm">Advanced security features</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
                        <div className="flex items-center space-x-3">
                            <div className="p-2 rounded-lg bg-purple-500/20">
                                <Settings className="w-5 h-5 text-purple-400" />
                            </div>
                            <div>
                                <p className="text-white font-medium">Full Control</p>
                                <p className="text-slate-400 text-sm">Manage spending limits</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}