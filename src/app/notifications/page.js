"use client"
import { useState } from 'react';
import {
    Bell,
    Check,
    CheckCircle,
    X,
    Trash2,
    Settings,
    Filter,
    Search,
    ArrowUpRight,
    ArrowDownLeft,
    CreditCard,
    Shield,
    Gift,
    TrendingUp,
    AlertCircle,
    Info,
    Zap,
    Calendar
} from 'lucide-react';
import useStore from '@/store/useStore';
import Layout from '@/components/Layout';

export default function Notifications() {
    const { user } = useStore();
    const [filter, setFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [showSettings, setShowSettings] = useState(false);

    const [notifications, setNotifications] = useState([
        {
            id: 1,
            title: 'Payment Received',
            message: 'You received ₦25,000 from Sarah Johnson',
            type: 'transaction',
            category: 'received',
            amount: 25000,
            time: '2 hours ago',
            read: false,
            icon: ArrowDownLeft,
            color: 'text-green-400',
            bgColor: 'bg-green-500/10'
        },
        {
            id: 2,
            title: 'Security Alert',
            message: 'New device logged into your account from Lagos',
            type: 'security',
            time: '4 hours ago',
            read: false,
            icon: Shield,
            color: 'text-yellow-400',
            bgColor: 'bg-yellow-500/10'
        },
        {
            id: 3,
            title: 'Bill Payment Successful',
            message: 'Your DSTV subscription has been renewed successfully',
            type: 'bill',
            amount: 8500,
            time: '1 day ago',
            read: true,
            icon: CheckCircle,
            color: 'text-blue-400',
            bgColor: 'bg-blue-500/10'
        },
        {
            id: 4,
            title: 'Crypto Price Alert',
            message: 'Bitcoin has increased by 5.2% in the last 24 hours',
            type: 'crypto',
            time: '1 day ago',
            read: true,
            icon: TrendingUp,
            color: 'text-orange-400',
            bgColor: 'bg-orange-500/10'
        },
        {
            id: 5,
            title: 'Reward Earned',
            message: 'You earned 100 points for completing your weekly challenge',
            type: 'reward',
            points: 100,
            time: '2 days ago',
            read: true,
            icon: Gift,
            color: 'text-purple-400',
            bgColor: 'bg-purple-500/10'
        },
        {
            id: 6,
            title: 'Card Transaction',
            message: 'Card transaction of ₦15,750 at Shoprite Lagos',
            type: 'transaction',
            category: 'sent',
            amount: 15750,
            time: '2 days ago',
            read: true,
            icon: CreditCard,
            color: 'text-indigo-400',
            bgColor: 'bg-indigo-500/10'
        },
        {
            id: 7,
            title: 'Account Verification',
            message: 'Your BVN verification was successful',
            type: 'account',
            time: '3 days ago',
            read: true,
            icon: CheckCircle,
            color: 'text-green-400',
            bgColor: 'bg-green-500/10'
        },
        {
            id: 8,
            title: 'Maintenance Notice',
            message: 'System maintenance scheduled for tonight from 2:00 AM - 4:00 AM',
            type: 'system',
            time: '3 days ago',
            read: true,
            icon: AlertCircle,
            color: 'text-slate-400',
            bgColor: 'bg-slate-500/10'
        }
    ]);

    const [notificationSettings, setNotificationSettings] = useState({
        transactions: { email: true, push: true, sms: false },
        security: { email: true, push: true, sms: true },
        marketing: { email: false, push: false, sms: false },
        rewards: { email: true, push: true, sms: false },
        system: { email: true, push: false, sms: false }
    });

    const filters = [
        { id: 'all', name: 'All', count: notifications.length },
        { id: 'unread', name: 'Unread', count: notifications.filter(n => !n.read).length },
        { id: 'transaction', name: 'Transactions', count: notifications.filter(n => n.type === 'transaction').length },
        { id: 'security', name: 'Security', count: notifications.filter(n => n.type === 'security').length },
        { id: 'reward', name: 'Rewards', count: notifications.filter(n => n.type === 'reward').length }
    ];

    const filteredNotifications = notifications.filter(notification => {
        const matchesFilter = filter === 'all' ||
            (filter === 'unread' && !notification.read) ||
            notification.type === filter;

        const matchesSearch = notification.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            notification.message.toLowerCase().includes(searchTerm.toLowerCase());

        return matchesFilter && matchesSearch;
    });

    const markAsRead = (id) => {
        setNotifications(notifications.map(n =>
            n.id === id ? { ...n, read: true } : n
        ));
    };

    const markAllAsRead = () => {
        setNotifications(notifications.map(n => ({ ...n, read: true })));
    };

    const deleteNotification = (id) => {
        setNotifications(notifications.filter(n => n.id !== id));
    };

    const clearAll = () => {
        setNotifications([]);
    };

    const updateNotificationSetting = (category, type, value) => {
        setNotificationSettings(prev => ({
            ...prev,
            [category]: {
                ...prev[category],
                [type]: value
            }
        }));
    };

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-NG', {
            style: 'currency',
            currency: 'NGN'
        }).format(amount);
    };

    const unreadCount = notifications.filter(n => !n.read).length;

    return (
        <Layout>
            <div className="p-6 space-y-6">
                {/* Header */}
                <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-4">
                        <div>
                            <h1 className="text-2xl font-bold text-white">Notifications</h1>
                            <p className="text-slate-400">Stay updated with your account activities</p>
                        </div>
                        {unreadCount > 0 && (
                            <div className="flex items-center space-x-2 px-3 py-1 bg-red-500/10 border border-red-500/20 rounded-full">
                                <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                                <span className="text-red-400 text-sm font-medium">{unreadCount} unread</span>
                            </div>
                        )}
                    </div>

                    <div className="flex items-center space-x-3">
                        <button
                            onClick={markAllAsRead}
                            className="flex items-center space-x-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors"
                        >
                            <CheckCircle className="w-4 h-4" />
                            <span>Mark All Read</span>
                        </button>
                        <button
                            onClick={() => setShowSettings(true)}
                            className="p-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors"
                        >
                            <Settings className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Search and Filter */}
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search notifications..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-4 py-3 text-white placeholder-slate-400 focus:border-indigo-500 focus:outline-none"
                        />
                    </div>

                    <div className="flex space-x-2 overflow-x-auto">
                        {filters.map((filterItem) => (
                            <button
                                key={filterItem.id}
                                onClick={() => setFilter(filterItem.id)}
                                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${filter === filterItem.id
                                    ? 'bg-indigo-500 text-white'
                                    : 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700'
                                    }`}
                            >
                                {filterItem.name} ({filterItem.count})
                            </button>
                        ))}
                    </div>
                </div>

                {/* Notifications List */}
                <div className="space-y-3">
                    {filteredNotifications.length === 0 ? (
                        <div className="text-center py-12">
                            <Bell className="w-16 h-16 text-slate-500 mx-auto mb-4" />
                            <h3 className="text-lg font-medium text-white mb-2">No notifications found</h3>
                            <p className="text-slate-400">
                                {searchTerm ? 'Try adjusting your search terms' : 'You\'re all caught up!'}
                            </p>
                        </div>
                    ) : (
                        filteredNotifications.map((notification) => (
                            <div
                                key={notification.id}
                                className={`bg-slate-800 rounded-xl p-6 border transition-colors ${notification.read ? 'border-slate-700' : 'border-indigo-500/50 bg-indigo-500/5'
                                    }`}
                            >
                                <div className="flex items-start space-x-4">
                                    <div className={`w-12 h-12 ${notification.bgColor} rounded-xl flex items-center justify-center flex-shrink-0`}>
                                        <notification.icon className={`w-6 h-6 ${notification.color}`} />
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start justify-between mb-2">
                                            <h3 className={`font-semibold ${notification.read ? 'text-white' : 'text-indigo-300'}`}>
                                                {notification.title}
                                            </h3>
                                            <div className="flex items-center space-x-2 flex-shrink-0">
                                                <span className="text-sm text-slate-400">{notification.time}</span>
                                                {!notification.read && (
                                                    <div className="w-2 h-2 bg-indigo-400 rounded-full"></div>
                                                )}
                                            </div>
                                        </div>

                                        <p className="text-slate-400 mb-3">{notification.message}</p>

                                        {/* Additional Info */}
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center space-x-4">
                                                {notification.amount && (
                                                    <div className="flex items-center space-x-1">
                                                        <span className="text-sm text-slate-500">Amount:</span>
                                                        <span className="text-sm font-medium text-white">
                                                            {formatCurrency(notification.amount)}
                                                        </span>
                                                    </div>
                                                )}
                                                {notification.points && (
                                                    <div className="flex items-center space-x-1">
                                                        <span className="text-sm text-slate-500">Points:</span>
                                                        <span className="text-sm font-medium text-yellow-400">
                                                            +{notification.points}
                                                        </span>
                                                    </div>
                                                )}
                                            </div>

                                            <div className="flex items-center space-x-2">
                                                {!notification.read && (
                                                    <button
                                                        onClick={() => markAsRead(notification.id)}
                                                        className="p-1 text-slate-400 hover:text-indigo-400 transition-colors"
                                                    >
                                                        <Check className="w-4 h-4" />
                                                    </button>
                                                )}
                                                <button
                                                    onClick={() => deleteNotification(notification.id)}
                                                    className="p-1 text-slate-400 hover:text-red-400 transition-colors"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Clear All Button */}
                {filteredNotifications.length > 0 && (
                    <div className="text-center">
                        <button
                            onClick={clearAll}
                            className="px-6 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-colors"
                        >
                            Clear All Notifications
                        </button>
                    </div>
                )}

                {/* Settings Modal */}
                {showSettings && (
                    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                        <div className="bg-slate-800 rounded-xl p-6 max-w-2xl w-full border border-slate-700 max-h-[90vh] overflow-y-auto">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-xl font-semibold text-white">Notification Settings</h3>
                                <button
                                    onClick={() => setShowSettings(false)}
                                    className="p-1 text-slate-400 hover:text-white transition-colors"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <div className="space-y-6">
                                {Object.entries(notificationSettings).map(([category, settings]) => (
                                    <div key={category} className="bg-slate-700 rounded-lg p-4">
                                        <h4 className="font-medium text-white mb-3 capitalize">
                                            {category === 'system' ? 'System Updates' : category}
                                        </h4>

                                        <div className="grid grid-cols-3 gap-4">
                                            <div className="space-y-2">
                                                <label className="flex items-center space-x-2">
                                                    <input
                                                        type="checkbox"
                                                        checked={settings.email}
                                                        onChange={(e) => updateNotificationSetting(category, 'email', e.target.checked)}
                                                        className="rounded border-slate-500 text-indigo-500 focus:ring-indigo-500"
                                                    />
                                                    <span className="text-sm text-white">Email</span>
                                                </label>
                                            </div>

                                            <div className="space-y-2">
                                                <label className="flex items-center space-x-2">
                                                    <input
                                                        type="checkbox"
                                                        checked={settings.push}
                                                        onChange={(e) => updateNotificationSetting(category, 'push', e.target.checked)}
                                                        className="rounded border-slate-500 text-indigo-500 focus:ring-indigo-500"
                                                    />
                                                    <span className="text-sm text-white">Push</span>
                                                </label>
                                            </div>

                                            <div className="space-y-2">
                                                <label className="flex items-center space-x-2">
                                                    <input
                                                        type="checkbox"
                                                        checked={settings.sms}
                                                        onChange={(e) => updateNotificationSetting(category, 'sms', e.target.checked)}
                                                        className="rounded border-slate-500 text-indigo-500 focus:ring-indigo-500"
                                                    />
                                                    <span className="text-sm text-white">SMS</span>
                                                </label>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="flex justify-end space-x-3 mt-6">
                                <button
                                    onClick={() => setShowSettings(false)}
                                    className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={() => {
                                        setShowSettings(false);
                                        alert('Notification settings updated!');
                                    }}
                                    className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg transition-colors"
                                >
                                    Save Settings
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </Layout>
    );
}