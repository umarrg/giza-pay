"use client"
import { useState } from 'react';
import {
    User,
    Bell,
    Shield,
    CreditCard,
    Globe,
    Moon,
    Sun,
    Palette,
    Download,
    Upload,
    Trash2,
    Edit,
    Check,
    X,
    Eye,
    EyeOff,
    Camera,
    Mail,
    Phone,
    MapPin,
    Calendar,
    Building,
    Briefcase
} from 'lucide-react';
import useStore from '@/store/useStore';
import Layout from '@/components/Layout';

export default function Settings() {
    const { user } = useStore();
    const [activeTab, setActiveTab] = useState('profile');
    const [isDarkMode, setIsDarkMode] = useState(true);
    const [showPasswordChange, setShowPasswordChange] = useState(false);
    const [editingField, setEditingField] = useState(null);

    const [profileData, setProfileData] = useState({
        name: user?.name || 'John Adebayo',
        email: user?.email || 'john.adebayo@email.com',
        phone: '+234 801 234 5678',
        dateOfBirth: '1990-05-15',
        gender: 'Male',
        address: 'Lagos, Nigeria',
        occupation: 'Software Developer',
        bvn: '12345678901'
    });

    const [preferences, setPreferences] = useState({
        theme: 'dark',
        language: 'en',
        currency: 'NGN',
        timezone: 'Africa/Lagos',
        notifications: {
            email: true,
            push: true,
            sms: false,
            marketing: false
        },
        privacy: {
            profileVisibility: 'friends',
            transactionHistory: 'private',
            onlineStatus: true
        },
        security: {
            twoFactor: true,
            biometric: false,
            sessionTimeout: '30'
        }
    });

    const [passwordData, setPasswordData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    const tabs = [
        { id: 'profile', name: 'Profile', icon: User },
        { id: 'preferences', name: 'Preferences', icon: Palette },
        { id: 'notifications', name: 'Notifications', icon: Bell },
        { id: 'privacy', name: 'Privacy', icon: Shield },
        { id: 'account', name: 'Account', icon: CreditCard }
    ];

    const languages = [
        { code: 'en', name: 'English' },
        { code: 'ha', name: 'Hausa' },
        { code: 'yo', name: 'Yoruba' },
        { code: 'ig', name: 'Igbo' },
        { code: 'fr', name: 'French' }
    ];

    const currencies = [
        { code: 'NGN', name: 'Nigerian Naira (₦)' },
        { code: 'USD', name: 'US Dollar ($)' },
        { code: 'EUR', name: 'Euro (€)' },
        { code: 'GBP', name: 'British Pound (£)' }
    ];

    const timezones = [
        { code: 'Africa/Lagos', name: 'Lagos, Nigeria (WAT)' },
        { code: 'Africa/Abuja', name: 'Abuja, Nigeria (WAT)' },
        { code: 'GMT', name: 'Greenwich Mean Time (GMT)' },
        { code: 'UTC', name: 'Coordinated Universal Time (UTC)' }
    ];

    const handleProfileUpdate = (field, value) => {
        setProfileData(prev => ({ ...prev, [field]: value }));
        setEditingField(null);
    };

    const handlePreferenceUpdate = (category, field, value) => {
        setPreferences(prev => ({
            ...prev,
            [category]: typeof prev[category] === 'object'
                ? { ...prev[category], [field]: value }
                : value
        }));
    };

    const handlePasswordChange = (e) => {
        e.preventDefault();
        if (passwordData.newPassword !== passwordData.confirmPassword) {
            alert('New passwords do not match');
            return;
        }
        // Handle password change logic
        alert('Password changed successfully!');
        setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
        setShowPasswordChange(false);
    };

    const exportData = () => {
        // Handle data export
        alert('Data export started. You will receive an email when ready.');
    };

    const deleteAccount = () => {
        if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
            // Handle account deletion
            alert('Account deletion request submitted.');
        }
    };

    return (
        <Layout>
            <div className="p-6 space-y-6">
                {/* Header */}
                <div>
                    <h1 className="text-2xl font-bold text-white">Settings</h1>
                    <p className="text-slate-400">Manage your account preferences and security</p>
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

                {/* Profile Tab */}
                {activeTab === 'profile' && (
                    <div className="space-y-6">
                        {/* Profile Picture */}
                        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                            <h3 className="text-lg font-semibold text-white mb-4">Profile Picture</h3>
                            <div className="flex items-center space-x-6">
                                <div className="relative">
                                    <div className="w-24 h-24 bg-indigo-500 rounded-full flex items-center justify-center">
                                        <span className="text-white text-2xl font-bold">
                                            {profileData.name.split(' ').map(n => n[0]).join('')}
                                        </span>
                                    </div>
                                    <button className="absolute -bottom-2 -right-2 p-2 bg-indigo-500 hover:bg-indigo-600 rounded-full text-white transition-colors">
                                        <Camera className="w-4 h-4" />
                                    </button>
                                </div>
                                <div>
                                    <h4 className="font-medium text-white mb-1">{profileData.name}</h4>
                                    <p className="text-sm text-slate-400 mb-3">{profileData.email}</p>
                                    <button className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg text-sm transition-colors">
                                        Upload New Picture
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Personal Information */}
                        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                            <h3 className="text-lg font-semibold text-white mb-6">Personal Information</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {Object.entries(profileData).map(([field, value]) => (
                                    <div key={field}>
                                        <label className="block text-sm font-medium text-slate-300 mb-2 capitalize">
                                            {field === 'dateOfBirth' ? 'Date of Birth' : field === 'bvn' ? 'BVN' : field}
                                        </label>
                                        {editingField === field ? (
                                            <div className="flex space-x-2">
                                                <input
                                                    type={field === 'dateOfBirth' ? 'date' : field === 'email' ? 'email' : 'text'}
                                                    value={value}
                                                    onChange={(e) => handleProfileUpdate(field, e.target.value)}
                                                    className="flex-1 bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none"
                                                />
                                                <button
                                                    onClick={() => setEditingField(null)}
                                                    className="p-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
                                                >
                                                    <Check className="w-4 h-4" />
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="flex items-center justify-between bg-slate-700 rounded-lg px-3 py-2">
                                                <span className="text-white">
                                                    {field === 'bvn' ? '***********' + value.slice(-2) : value}
                                                </span>
                                                <button
                                                    onClick={() => setEditingField(field)}
                                                    className="p-1 text-slate-400 hover:text-white transition-colors"
                                                >
                                                    <Edit className="w-4 h-4" />
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* Preferences Tab */}
                {activeTab === 'preferences' && (
                    <div className="space-y-6">
                        {/* Theme */}
                        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                            <h3 className="text-lg font-semibold text-white mb-4">Appearance</h3>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h4 className="font-medium text-white">Dark Mode</h4>
                                        <p className="text-sm text-slate-400">Toggle between light and dark theme</p>
                                    </div>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={isDarkMode}
                                            onChange={(e) => setIsDarkMode(e.target.checked)}
                                            className="sr-only peer"
                                        />
                                        <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-500/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-500"></div>
                                    </label>
                                </div>
                            </div>
                        </div>

                        {/* Language & Region */}
                        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                            <h3 className="text-lg font-semibold text-white mb-4">Language & Region</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-2">Language</label>
                                    <select
                                        value={preferences.language}
                                        onChange={(e) => handlePreferenceUpdate('language', null, e.target.value)}
                                        className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none"
                                    >
                                        {languages.map((lang) => (
                                            <option key={lang.code} value={lang.code}>{lang.name}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-2">Currency</label>
                                    <select
                                        value={preferences.currency}
                                        onChange={(e) => handlePreferenceUpdate('currency', null, e.target.value)}
                                        className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none"
                                    >
                                        {currencies.map((curr) => (
                                            <option key={curr.code} value={curr.code}>{curr.name}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-slate-300 mb-2">Timezone</label>
                                    <select
                                        value={preferences.timezone}
                                        onChange={(e) => handlePreferenceUpdate('timezone', null, e.target.value)}
                                        className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none"
                                    >
                                        {timezones.map((tz) => (
                                            <option key={tz.code} value={tz.code}>{tz.name}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Notifications Tab */}
                {activeTab === 'notifications' && (
                    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                        <h3 className="text-lg font-semibold text-white mb-6">Notification Preferences</h3>
                        <div className="space-y-6">
                            {Object.entries(preferences.notifications).map(([key, value]) => (
                                <div key={key} className="flex items-center justify-between">
                                    <div>
                                        <h4 className="font-medium text-white capitalize">
                                            {key === 'sms' ? 'SMS Notifications' : key + ' Notifications'}
                                        </h4>
                                        <p className="text-sm text-slate-400">
                                            {key === 'email' ? 'Receive notifications via email' :
                                                key === 'push' ? 'Receive push notifications on your device' :
                                                    key === 'sms' ? 'Receive SMS notifications on your phone' :
                                                        'Receive marketing and promotional notifications'}
                                        </p>
                                    </div>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={value}
                                            onChange={(e) => handlePreferenceUpdate('notifications', key, e.target.checked)}
                                            className="sr-only peer"
                                        />
                                        <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-500/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-500"></div>
                                    </label>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Privacy Tab */}
                {activeTab === 'privacy' && (
                    <div className="space-y-6">
                        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                            <h3 className="text-lg font-semibold text-white mb-6">Privacy Settings</h3>
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-2">Profile Visibility</label>
                                    <select
                                        value={preferences.privacy.profileVisibility}
                                        onChange={(e) => handlePreferenceUpdate('privacy', 'profileVisibility', e.target.value)}
                                        className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none"
                                    >
                                        <option value="public">Public</option>
                                        <option value="friends">Friends Only</option>
                                        <option value="private">Private</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-2">Transaction History</label>
                                    <select
                                        value={preferences.privacy.transactionHistory}
                                        onChange={(e) => handlePreferenceUpdate('privacy', 'transactionHistory', e.target.value)}
                                        className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none"
                                    >
                                        <option value="private">Private</option>
                                        <option value="friends">Friends Only</option>
                                        <option value="public">Public</option>
                                    </select>
                                </div>

                                <div className="flex items-center justify-between">
                                    <div>
                                        <h4 className="font-medium text-white">Show Online Status</h4>
                                        <p className="text-sm text-slate-400">Let others see when you're online</p>
                                    </div>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={preferences.privacy.onlineStatus}
                                            onChange={(e) => handlePreferenceUpdate('privacy', 'onlineStatus', e.target.checked)}
                                            className="sr-only peer"
                                        />
                                        <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-500/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-500"></div>
                                    </label>
                                </div>
                            </div>
                        </div>

                        {/* Data Management */}
                        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                            <h3 className="text-lg font-semibold text-white mb-6">Data Management</h3>
                            <div className="space-y-4">
                                <button
                                    onClick={exportData}
                                    className="flex items-center space-x-2 px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg transition-colors"
                                >
                                    <Download className="w-4 h-4" />
                                    <span>Export My Data</span>
                                </button>

                                <p className="text-sm text-slate-400">
                                    Download a copy of your personal data including transactions, profile information, and settings.
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Account Tab */}
                {activeTab === 'account' && (
                    <div className="space-y-6">
                        {/* Security Settings */}
                        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                            <h3 className="text-lg font-semibold text-white mb-6">Security</h3>
                            <div className="space-y-4">
                                <button
                                    onClick={() => setShowPasswordChange(true)}
                                    className="flex items-center space-x-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors"
                                >
                                    <Shield className="w-4 h-4" />
                                    <span>Change Password</span>
                                </button>

                                <div className="flex items-center justify-between">
                                    <div>
                                        <h4 className="font-medium text-white">Session Timeout</h4>
                                        <p className="text-sm text-slate-400">Automatically log out after inactivity</p>
                                    </div>
                                    <select
                                        value={preferences.security.sessionTimeout}
                                        onChange={(e) => handlePreferenceUpdate('security', 'sessionTimeout', e.target.value)}
                                        className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none"
                                    >
                                        <option value="15">15 minutes</option>
                                        <option value="30">30 minutes</option>
                                        <option value="60">1 hour</option>
                                        <option value="never">Never</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Danger Zone */}
                        <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-6">
                            <h3 className="text-lg font-semibold text-red-400 mb-4">Danger Zone</h3>
                            <div className="space-y-4">
                                <button
                                    onClick={deleteAccount}
                                    className="flex items-center space-x-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
                                >
                                    <Trash2 className="w-4 h-4" />
                                    <span>Delete Account</span>
                                </button>
                                <p className="text-sm text-red-300">
                                    Once you delete your account, there is no going back. Please be certain.
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Password Change Modal */}
                {showPasswordChange && (
                    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                        <div className="bg-slate-800 rounded-xl p-6 max-w-md w-full border border-slate-700">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-xl font-semibold text-white">Change Password</h3>
                                <button
                                    onClick={() => setShowPasswordChange(false)}
                                    className="p-1 text-slate-400 hover:text-white transition-colors"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <form onSubmit={handlePasswordChange} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-2">Current Password</label>
                                    <input
                                        type="password"
                                        required
                                        value={passwordData.currentPassword}
                                        onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                                        className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-2">New Password</label>
                                    <input
                                        type="password"
                                        required
                                        value={passwordData.newPassword}
                                        onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                                        className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-2">Confirm New Password</label>
                                    <input
                                        type="password"
                                        required
                                        value={passwordData.confirmPassword}
                                        onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                                        className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none"
                                    />
                                </div>

                                <div className="flex space-x-3 pt-4">
                                    <button
                                        type="button"
                                        onClick={() => setShowPasswordChange(false)}
                                        className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-lg font-medium transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="flex-1 bg-indigo-500 hover:bg-indigo-600 text-white py-3 rounded-lg font-medium transition-colors"
                                    >
                                        Update Password
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </Layout>
    );
}