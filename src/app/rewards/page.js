"use client"
import { useState } from 'react';
import {
    Gift,
    Star,
    Trophy,
    Target,
    Zap,
    Calendar,
    Award,
    Coins,
    ShoppingBag,
    Coffee,
    Gamepad2,
    Smartphone,
    Headphones,
    Wallet,
    ArrowRight,
    Clock,
    CheckCircle,
    Lock,
    TrendingUp
} from 'lucide-react';
import useStore from '@/store/useStore';
import Layout from '@/components/Layout';

export default function Rewards() {
    const { user } = useStore();
    const [activeTab, setActiveTab] = useState('overview');
    const [selectedReward, setSelectedReward] = useState(null);

    // Mock user points and level
    const userPoints = 2450;
    const userLevel = 'Gold';
    const nextLevelPoints = 5000;
    const progressPercentage = (userPoints / nextLevelPoints) * 100;

    const rewardCategories = [
        {
            id: 'cashback',
            name: 'Cashback',
            icon: Wallet,
            color: 'text-green-400',
            bgColor: 'bg-green-500/10',
            description: 'Earn money back on transactions'
        },
        {
            id: 'shopping',
            name: 'Shopping',
            icon: ShoppingBag,
            color: 'text-purple-400',
            bgColor: 'bg-purple-500/10',
            description: 'Discounts on popular stores'
        },
        {
            id: 'lifestyle',
            name: 'Lifestyle',
            icon: Coffee,
            color: 'text-orange-400',
            bgColor: 'bg-orange-500/10',
            description: 'Food, drinks, and entertainment'
        },
        {
            id: 'tech',
            name: 'Technology',
            icon: Smartphone,
            color: 'text-blue-400',
            bgColor: 'bg-blue-500/10',
            description: 'Gadgets and tech accessories'
        }
    ];

    const availableRewards = [
        {
            id: 1,
            title: '5% Cashback',
            description: 'Get 5% cashback on your next transaction',
            points: 500,
            category: 'cashback',
            type: 'cashback',
            value: '₦500 max',
            expiry: '7 days',
            available: true
        },
        {
            id: 2,
            title: '₦1,000 Shoprite Voucher',
            description: 'Shopping voucher for Shoprite stores',
            points: 1000,
            category: 'shopping',
            type: 'voucher',
            value: '₦1,000',
            expiry: '30 days',
            available: true
        },
        {
            id: 3,
            title: 'Free Netflix Month',
            description: 'One month Netflix premium subscription',
            points: 2000,
            category: 'lifestyle',
            type: 'subscription',
            value: '₦4,400',
            expiry: '90 days',
            available: true
        },
        {
            id: 4,
            title: 'iPhone 15 Pro',
            description: 'Latest iPhone 15 Pro 128GB',
            points: 50000,
            category: 'tech',
            type: 'product',
            value: '₦1,500,000',
            expiry: 'No expiry',
            available: false
        },
        {
            id: 5,
            title: 'Airpods Pro',
            description: 'Apple AirPods Pro (2nd generation)',
            points: 15000,
            category: 'tech',
            type: 'product',
            value: '₦350,000',
            expiry: 'No expiry',
            available: false
        },
        {
            id: 6,
            title: '₦2,000 Uber Credit',
            description: 'Uber ride credits',
            points: 1500,
            category: 'lifestyle',
            type: 'credit',
            value: '₦2,000',
            expiry: '60 days',
            available: true
        }
    ];

    const redeemedRewards = [
        {
            id: 1,
            title: '₦500 Cashback',
            redeemedDate: '2024-01-10',
            status: 'used',
            points: 250
        },
        {
            id: 2,
            title: 'Dominos Pizza Voucher',
            redeemedDate: '2024-01-05',
            status: 'active',
            points: 800,
            expiry: '2024-02-05'
        },
        {
            id: 3,
            title: '₦1,000 Jumia Voucher',
            redeemedDate: '2023-12-20',
            status: 'expired',
            points: 1000
        }
    ];

    const challenges = [
        {
            id: 1,
            title: 'Weekly Spender',
            description: 'Make 5 transactions this week',
            progress: 3,
            target: 5,
            reward: 100,
            expiry: '3 days',
            completed: false
        },
        {
            id: 2,
            title: 'Big Saver',
            description: 'Save ₦50,000 this month',
            progress: 35000,
            target: 50000,
            reward: 500,
            expiry: '12 days',
            completed: false
        },
        {
            id: 3,
            title: 'Crypto Trader',
            description: 'Make 3 crypto trades',
            progress: 3,
            target: 3,
            reward: 200,
            expiry: 'Completed',
            completed: true
        },
        {
            id: 4,
            title: 'Friend Referral',
            description: 'Refer 2 friends to GizoPay',
            progress: 1,
            target: 2,
            reward: 1000,
            expiry: '30 days',
            completed: false
        }
    ];

    const pointsHistory = [
        { date: '2024-01-15', action: 'Transaction bonus', points: 50, type: 'earned' },
        { date: '2024-01-14', action: 'Weekly challenge completed', points: 100, type: 'earned' },
        { date: '2024-01-12', action: 'Redeemed ₦500 cashback', points: -250, type: 'redeemed' },
        { date: '2024-01-10', action: 'Bill payment bonus', points: 25, type: 'earned' },
        { date: '2024-01-08', action: 'Crypto trade bonus', points: 75, type: 'earned' }
    ];

    const handleRedeemReward = (reward) => {
        if (userPoints >= reward.points && reward.available) {
            setSelectedReward(reward);
        }
    };

    const confirmRedemption = () => {
        alert(`Successfully redeemed ${selectedReward.title}!`);
        setSelectedReward(null);
    };

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-NG', {
            style: 'currency',
            currency: 'NGN'
        }).format(amount);
    };

    const tabs = [
        { id: 'overview', name: 'Overview', icon: Trophy },
        { id: 'rewards', name: 'Rewards', icon: Gift },
        { id: 'challenges', name: 'Challenges', icon: Target },
        { id: 'history', name: 'History', icon: Clock }
    ];

    return (
        <Layout>
            <div className="p-6 space-y-6">
                {/* Header */}
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold text-white">Rewards Program</h1>
                        <p className="text-slate-400">Earn points and redeem amazing rewards</p>
                    </div>
                    <div className="flex items-center space-x-4">
                        <div className="text-right">
                            <p className="text-sm text-slate-400">Your Points</p>
                            <p className="text-2xl font-bold text-yellow-400">{userPoints.toLocaleString()}</p>
                        </div>
                        <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                            <Coins className="w-8 h-8 text-white" />
                        </div>
                    </div>
                </div>

                {/* Level Progress */}
                <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-6 text-white">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <h3 className="text-lg font-semibold">Loyalty Level</h3>
                            <p className="text-indigo-100">Current: {userLevel} Member</p>
                        </div>
                        <div className="text-right">
                            <div className="flex items-center space-x-1 mb-1">
                                <Star className="w-4 h-4 fill-current text-yellow-400" />
                                <span className="font-medium">{userLevel}</span>
                            </div>
                            <p className="text-indigo-100 text-sm">{nextLevelPoints - userPoints} points to Platinum</p>
                        </div>
                    </div>
                    <div className="w-full bg-indigo-400/30 rounded-full h-2">
                        <div
                            className="bg-yellow-400 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${progressPercentage}%` }}
                        ></div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex space-x-1 bg-slate-800 rounded-lg p-1 overflow-x-auto">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${activeTab === tab.id
                                ? 'bg-indigo-500 text-white'
                                : 'text-slate-400 hover:text-white'
                                }`}
                        >
                            <tab.icon className="w-4 h-4" />
                            <span>{tab.name}</span>
                        </button>
                    ))}
                </div>

                {/* Overview Tab */}
                {activeTab === 'overview' && (
                    <div className="space-y-6">
                        {/* Categories */}
                        <div>
                            <h3 className="text-lg font-semibold text-white mb-4">Reward Categories</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                {rewardCategories.map((category) => (
                                    <div key={category.id} className="bg-slate-800 rounded-xl p-6 border border-slate-700 hover:border-slate-600 transition-colors cursor-pointer">
                                        <div className={`w-12 h-12 ${category.bgColor} rounded-xl flex items-center justify-center mb-4`}>
                                            <category.icon className={`w-6 h-6 ${category.color}`} />
                                        </div>
                                        <h4 className="font-semibold text-white mb-2">{category.name}</h4>
                                        <p className="text-sm text-slate-400">{category.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Featured Rewards */}
                        <div>
                            <h3 className="text-lg font-semibold text-white mb-4">Featured Rewards</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {availableRewards.slice(0, 3).map((reward) => {
                                    const category = rewardCategories.find(c => c.id === reward.category);
                                    return (
                                        <div key={reward.id} className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                                            <div className="flex items-start justify-between mb-4">
                                                <div className={`p-2 ${category?.bgColor} rounded-lg`}>
                                                    <category.icon className={`w-5 h-5 ${category?.color}`} />
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-yellow-400 font-bold">{reward.points} pts</p>
                                                    <p className="text-xs text-slate-400">{reward.value}</p>
                                                </div>
                                            </div>
                                            <h4 className="font-semibold text-white mb-2">{reward.title}</h4>
                                            <p className="text-sm text-slate-400 mb-4">{reward.description}</p>
                                            <button
                                                onClick={() => handleRedeemReward(reward)}
                                                disabled={!reward.available || userPoints < reward.points}
                                                className={`w-full py-2 rounded-lg font-medium transition-colors ${reward.available && userPoints >= reward.points
                                                    ? 'bg-indigo-500 hover:bg-indigo-600 text-white'
                                                    : 'bg-slate-600 text-slate-400 cursor-not-allowed'
                                                    }`}
                                            >
                                                {reward.available ? 'Redeem Now' : 'Not Available'}
                                            </button>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Quick Stats */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                                <div className="flex items-center justify-between mb-2">
                                    <h4 className="font-medium text-white">Points This Month</h4>
                                    <TrendingUp className="w-5 h-5 text-green-400" />
                                </div>
                                <p className="text-2xl font-bold text-green-400">+485</p>
                                <p className="text-sm text-slate-400">+12% from last month</p>
                            </div>

                            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                                <div className="flex items-center justify-between mb-2">
                                    <h4 className="font-medium text-white">Rewards Redeemed</h4>
                                    <Gift className="w-5 h-5 text-purple-400" />
                                </div>
                                <p className="text-2xl font-bold text-purple-400">12</p>
                                <p className="text-sm text-slate-400">This year</p>
                            </div>

                            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                                <div className="flex items-center justify-between mb-2">
                                    <h4 className="font-medium text-white">Challenges Completed</h4>
                                    <Award className="w-5 h-5 text-blue-400" />
                                </div>
                                <p className="text-2xl font-bold text-blue-400">8</p>
                                <p className="text-sm text-slate-400">This month</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Rewards Tab */}
                {activeTab === 'rewards' && (
                    <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {availableRewards.map((reward) => {
                                const category = rewardCategories.find(c => c.id === reward.category);
                                const canRedeem = reward.available && userPoints >= reward.points;

                                return (
                                    <div key={reward.id} className={`bg-slate-800 rounded-xl p-6 border transition-colors ${canRedeem ? 'border-slate-700 hover:border-slate-600' : 'border-slate-700/50'
                                        }`}>
                                        <div className="flex items-start justify-between mb-4">
                                            <div className={`p-2 ${category?.bgColor} rounded-lg`}>
                                                <category.icon className={`w-5 h-5 ${category?.color}`} />
                                            </div>
                                            <div className="text-right">
                                                <div className="flex items-center space-x-1">
                                                    {!reward.available && <Lock className="w-3 h-3 text-slate-500" />}
                                                    <p className={`font-bold ${canRedeem ? 'text-yellow-400' : 'text-slate-500'}`}>
                                                        {reward.points} pts
                                                    </p>
                                                </div>
                                                <p className="text-xs text-slate-400">{reward.value}</p>
                                            </div>
                                        </div>

                                        <h4 className={`font-semibold mb-2 ${canRedeem ? 'text-white' : 'text-slate-400'}`}>
                                            {reward.title}
                                        </h4>
                                        <p className="text-sm text-slate-400 mb-3">{reward.description}</p>
                                        <p className="text-xs text-slate-500 mb-4">Expires in {reward.expiry}</p>

                                        <button
                                            onClick={() => handleRedeemReward(reward)}
                                            disabled={!canRedeem}
                                            className={`w-full py-2 rounded-lg font-medium transition-colors ${canRedeem
                                                ? 'bg-indigo-500 hover:bg-indigo-600 text-white'
                                                : 'bg-slate-600 text-slate-400 cursor-not-allowed'
                                                }`}
                                        >
                                            {!reward.available ? 'Not Available' :
                                                userPoints < reward.points ? 'Insufficient Points' :
                                                    'Redeem Now'}
                                        </button>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Redeemed Rewards */}
                        <div className="bg-slate-800 rounded-xl border border-slate-700">
                            <div className="p-6 border-b border-slate-700">
                                <h3 className="text-lg font-semibold text-white">Your Redeemed Rewards</h3>
                            </div>
                            <div className="divide-y divide-slate-700">
                                {redeemedRewards.map((reward) => (
                                    <div key={reward.id} className="p-6 flex items-center justify-between">
                                        <div>
                                            <h4 className="font-medium text-white">{reward.title}</h4>
                                            <p className="text-sm text-slate-400">
                                                Redeemed on {reward.redeemedDate} • {reward.points} points
                                            </p>
                                            {reward.expiry && (
                                                <p className="text-xs text-slate-500">Expires: {reward.expiry}</p>
                                            )}
                                        </div>
                                        <span className={`px-3 py-1 text-xs rounded-full ${reward.status === 'active' ? 'bg-green-500/10 text-green-400' :
                                            reward.status === 'used' ? 'bg-blue-500/10 text-blue-400' :
                                                'bg-red-500/10 text-red-400'
                                            }`}>
                                            {reward.status === 'active' ? 'Active' :
                                                reward.status === 'used' ? 'Used' : 'Expired'}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* Challenges Tab */}
                {activeTab === 'challenges' && (
                    <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {challenges.map((challenge) => {
                                const progressPercentage = (challenge.progress / challenge.target) * 100;
                                return (
                                    <div key={challenge.id} className={`bg-slate-800 rounded-xl p-6 border transition-colors ${challenge.completed ? 'border-green-500/50 bg-green-500/5' : 'border-slate-700'
                                        }`}>
                                        <div className="flex items-start justify-between mb-4">
                                            <div>
                                                <h4 className="font-semibold text-white mb-1">{challenge.title}</h4>
                                                <p className="text-sm text-slate-400">{challenge.description}</p>
                                            </div>
                                            <div className="text-right">
                                                <div className="flex items-center space-x-1">
                                                    <Coins className="w-4 h-4 text-yellow-400" />
                                                    <span className="text-yellow-400 font-bold">+{challenge.reward}</span>
                                                </div>
                                                {challenge.completed ? (
                                                    <CheckCircle className="w-5 h-5 text-green-400 mt-1" />
                                                ) : (
                                                    <p className="text-xs text-slate-500">{challenge.expiry}</p>
                                                )}
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <div className="flex justify-between text-sm">
                                                <span className="text-slate-400">Progress</span>
                                                <span className="text-white">
                                                    {typeof challenge.progress === 'number' && challenge.progress > 1000
                                                        ? formatCurrency(challenge.progress)
                                                        : challenge.progress} / {typeof challenge.target === 'number' && challenge.target > 1000
                                                            ? formatCurrency(challenge.target)
                                                            : challenge.target}
                                                </span>
                                            </div>
                                            <div className="w-full bg-slate-700 rounded-full h-2">
                                                <div
                                                    className={`h-2 rounded-full transition-all duration-300 ${challenge.completed ? 'bg-green-400' : 'bg-indigo-500'
                                                        }`}
                                                    style={{ width: `${Math.min(progressPercentage, 100)}%` }}
                                                ></div>
                                            </div>
                                        </div>

                                        {challenge.completed && (
                                            <div className="mt-4 flex items-center space-x-2 text-green-400">
                                                <CheckCircle className="w-4 h-4" />
                                                <span className="text-sm font-medium">Challenge Completed!</span>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>

                        {/* Daily Bonus */}
                        <div className="bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl p-6 text-white">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="text-lg font-semibold mb-2">Daily Login Bonus</h3>
                                    <p className="text-purple-100">Login every day to earn bonus points</p>
                                </div>
                                <div className="text-right">
                                    <div className="flex items-center space-x-1 mb-1">
                                        <Zap className="w-5 h-5 text-yellow-300" />
                                        <span className="text-xl font-bold">25 pts</span>
                                    </div>
                                    <button className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg font-medium transition-colors">
                                        Claim Daily Bonus
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* History Tab */}
                {activeTab === 'history' && (
                    <div className="bg-slate-800 rounded-xl border border-slate-700">
                        <div className="p-6 border-b border-slate-700">
                            <h3 className="text-lg font-semibold text-white">Points History</h3>
                            <p className="text-sm text-slate-400 mt-1">Track your points earned and spent</p>
                        </div>
                        <div className="divide-y divide-slate-700">
                            {pointsHistory.map((entry, index) => (
                                <div key={index} className="p-6 flex items-center justify-between">
                                    <div className="flex items-center space-x-4">
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${entry.type === 'earned' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'
                                            }`}>
                                            {entry.type === 'earned' ? '+' : '-'}
                                        </div>
                                        <div>
                                            <h4 className="font-medium text-white">{entry.action}</h4>
                                            <p className="text-sm text-slate-400">{entry.date}</p>
                                        </div>
                                    </div>
                                    <div className={`font-bold ${entry.type === 'earned' ? 'text-green-400' : 'text-red-400'
                                        }`}>
                                        {entry.type === 'earned' ? '+' : ''}{entry.points} pts
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Redemption Confirmation Modal */}
                {selectedReward && (
                    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                        <div className="bg-slate-800 rounded-xl p-6 max-w-md w-full border border-slate-700">
                            <div className="text-center mb-6">
                                <div className="w-16 h-16 bg-indigo-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Gift className="w-8 h-8 text-indigo-400" />
                                </div>
                                <h3 className="text-xl font-semibold text-white mb-2">Confirm Redemption</h3>
                                <p className="text-slate-400">Are you sure you want to redeem this reward?</p>
                            </div>

                            <div className="bg-slate-700 rounded-lg p-4 mb-6">
                                <h4 className="font-medium text-white mb-2">{selectedReward.title}</h4>
                                <p className="text-sm text-slate-400 mb-3">{selectedReward.description}</p>
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-400">Points Required</span>
                                    <span className="text-yellow-400 font-medium">{selectedReward.points} pts</span>
                                </div>
                                <div className="flex justify-between text-sm mt-1">
                                    <span className="text-slate-400">Your Balance After</span>
                                    <span className="text-white font-medium">{userPoints - selectedReward.points} pts</span>
                                </div>
                            </div>

                            <div className="flex space-x-3">
                                <button
                                    onClick={() => setSelectedReward(null)}
                                    className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-lg font-medium transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={confirmRedemption}
                                    className="flex-1 bg-indigo-500 hover:bg-indigo-600 text-white py-3 rounded-lg font-medium transition-colors"
                                >
                                    Confirm Redemption
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </Layout>
    );
}