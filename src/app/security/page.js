"use client"
import { useState } from 'react';
import {
    Shield,
    Lock,
    Key,
    Smartphone,
    Eye,
    EyeOff,
    Check,
    X,
    AlertTriangle,
    Globe,
    Clock,
    Fingerprint,
    QrCode,
    Download,
    RefreshCw
} from 'lucide-react';
import useStore from '@/store/useStore';
import Layout from '@/components/Layout';

export default function Security() {
    const { user } = useStore();
    const [activeTab, setActiveTab] = useState('overview');
    const [showPassword, setShowPassword] = useState(false);
    const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);
    const [biometricEnabled, setBiometricEnabled] = useState(false);
    const [showQRCode, setShowQRCode] = useState(false);

    const [passwords, setPasswords] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    const securityStatus = [
        {
            title: 'Password Strength',
            status: 'strong',
            description: 'Your password meets security requirements',
            icon: Lock,
            color: 'text-green-400'
        },
        {
            title: 'Two-Factor Authentication',
            status: twoFactorEnabled ? 'enabled' : 'disabled',
            description: twoFactorEnabled ? 'Your account is protected with 2FA' : 'Enable 2FA for better security',
            icon: Smartphone,
            color: twoFactorEnabled ? 'text-green-400' : 'text-yellow-400'
        },
        {
            title: 'Biometric Login',
            status: biometricEnabled ? 'enabled' : 'disabled',
            description: biometricEnabled ? 'Fingerprint/Face ID is enabled' : 'Enable biometric login',
            icon: Fingerprint,
            color: biometricEnabled ? 'text-green-400' : 'text-slate-400'
        },
        {
            title: 'Device Management',
            status: 'active',
            description: '3 devices registered',
            icon: Globe,
            color: 'text-blue-400'
        }
    ];

    const loginHistory = [
        {
            id: 1,
            device: 'MacBook Pro',
            location: 'Lagos, Nigeria',
            ipAddress: '192.168.1.1',
            date: '2024-01-15',
            time: '14:30',
            status: 'success',
            current: true
        },
        {
            id: 2,
            device: 'iPhone 14',
            location: 'Lagos, Nigeria',
            ipAddress: '192.168.1.2',
            date: '2024-01-15',
            time: '09:15',
            status: 'success',
            current: false
        },
        {
            id: 3,
            device: 'Chrome Browser',
            location: 'Abuja, Nigeria',
            ipAddress: '41.203.72.1',
            date: '2024-01-14',
            time: '18:45',
            status: 'failed',
            current: false
        },
        {
            id: 4,
            device: 'Samsung Galaxy S23',
            location: 'Port Harcourt, Nigeria',
            ipAddress: '197.210.85.2',
            date: '2024-01-13',
            time: '11:20',
            status: 'success',
            current: false
        }
    ];

    const trustedDevices = [
        {
            id: 1,
            name: 'MacBook Pro',
            type: 'Computer',
            lastUsed: '2024-01-15 14:30',
            location: 'Lagos, Nigeria',
            current: true
        },
        {
            id: 2,
            name: 'iPhone 14',
            type: 'Mobile',
            lastUsed: '2024-01-15 09:15',
            location: 'Lagos, Nigeria',
            current: false
        },
        {
            id: 3,
            name: 'Samsung Galaxy S23',
            type: 'Mobile',
            lastUsed: '2024-01-13 11:20',
            location: 'Port Harcourt, Nigeria',
            current: false
        }
    ];

    const handlePasswordChange = (e) => {
        e.preventDefault();
        if (passwords.newPassword !== passwords.confirmPassword) {
            alert('Passwords do not match');
            return;
        }
        // Handle password change logic
        alert('Password changed successfully!');
        setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
    };

    const toggle2FA = () => {
        if (!twoFactorEnabled) {
            setShowQRCode(true);
        } else {
            setTwoFactorEnabled(false);
        }
    };

    const enable2FA = () => {
        setTwoFactorEnabled(true);
        setShowQRCode(false);
    };

    const removeDevice = (deviceId) => {
        // Handle device removal logic
        alert('Device removed successfully');
    };

    const tabs = [
        { id: 'overview', name: 'Security Overview', icon: Shield },
        { id: 'password', name: 'Password & 2FA', icon: Lock },
        { id: 'devices', name: 'Trusted Devices', icon: Smartphone },
        { id: 'activity', name: 'Login Activity', icon: Clock }
    ];

    return (
        <Layout>
            <div className="p-6 space-y-6">
                {/* Header */}
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold text-white">Security Settings</h1>
                        <p className="text-slate-400">Manage your account security and privacy</p>
                    </div>
                    <div className="flex items-center space-x-2 px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-lg">
                        <Shield className="w-5 h-5 text-green-400" />
                        <span className="text-green-400 font-medium">Account Secure</span>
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

                {/* Security Overview Tab */}
                {activeTab === 'overview' && (
                    <div className="space-y-6">
                        {/* Security Status Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {securityStatus.map((item, index) => (
                                <div key={index} className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                                    <div className="flex items-start justify-between mb-4">
                                        <div className={`p-3 rounded-xl bg-gradient-to-br from-slate-600 to-slate-700`}>
                                            <item.icon className={`w-5 h-5 ${item.color}`} />
                                        </div>
                                        <div className="flex items-center space-x-1">
                                            {item.status === 'strong' || item.status === 'enabled' || item.status === 'active' ? (
                                                <Check className="w-4 h-4 text-green-400" />
                                            ) : (
                                                <AlertTriangle className="w-4 h-4 text-yellow-400" />
                                            )}
                                        </div>
                                    </div>
                                    <h3 className="font-semibold text-white mb-2">{item.title}</h3>
                                    <p className="text-sm text-slate-400">{item.description}</p>
                                </div>
                            ))}
                        </div>

                        {/* Security Recommendations */}
                        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                            <h3 className="text-lg font-semibold text-white mb-4">Security Recommendations</h3>
                            <div className="space-y-4">
                                <div className="flex items-start space-x-4 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                                    <AlertTriangle className="w-5 h-5 text-yellow-400 mt-0.5" />
                                    <div>
                                        <h4 className="font-medium text-white">Enable Biometric Login</h4>
                                        <p className="text-sm text-slate-400 mt-1">
                                            Add an extra layer of security by enabling fingerprint or face recognition.
                                        </p>
                                        <button className="mt-2 px-3 py-1 bg-yellow-500 hover:bg-yellow-600 text-black text-sm rounded-lg font-medium transition-colors">
                                            Enable Now
                                        </button>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4 p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                                    <Shield className="w-5 h-5 text-blue-400 mt-0.5" />
                                    <div>
                                        <h4 className="font-medium text-white">Review Login Activity</h4>
                                        <p className="text-sm text-slate-400 mt-1">
                                            Check your recent login activity and remove any unrecognized devices.
                                        </p>
                                        <button
                                            onClick={() => setActiveTab('activity')}
                                            className="mt-2 px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white text-sm rounded-lg font-medium transition-colors"
                                        >
                                            Review Activity
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Password & 2FA Tab */}
                {activeTab === 'password' && (
                    <div className="space-y-6">
                        {/* Change Password */}
                        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                            <h3 className="text-lg font-semibold text-white mb-6">Change Password</h3>
                            <form onSubmit={handlePasswordChange} className="space-y-4 max-w-md">
                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-2">Current Password</label>
                                    <div className="relative">
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            value={passwords.currentPassword}
                                            onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })}
                                            className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 pr-10 text-white focus:border-indigo-500 focus:outline-none"
                                            required
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3 top-2.5 text-slate-400 hover:text-white"
                                        >
                                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                        </button>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-2">New Password</label>
                                    <input
                                        type="password"
                                        value={passwords.newPassword}
                                        onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
                                        className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-2">Confirm New Password</label>
                                    <input
                                        type="password"
                                        value={passwords.confirmPassword}
                                        onChange={(e) => setPasswords({ ...passwords, confirmPassword: e.target.value })}
                                        className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none"
                                        required
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                                >
                                    Update Password
                                </button>
                            </form>
                        </div>

                        {/* Two-Factor Authentication */}
                        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                            <div className="flex items-center justify-between mb-4">
                                <div>
                                    <h3 className="text-lg font-semibold text-white">Two-Factor Authentication</h3>
                                    <p className="text-sm text-slate-400 mt-1">
                                        Add an extra layer of security to your account
                                    </p>
                                </div>
                                <button
                                    onClick={toggle2FA}
                                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${twoFactorEnabled
                                        ? 'bg-red-500 hover:bg-red-600 text-white'
                                        : 'bg-green-500 hover:bg-green-600 text-white'
                                        }`}
                                >
                                    {twoFactorEnabled ? 'Disable 2FA' : 'Enable 2FA'}
                                </button>
                            </div>

                            {twoFactorEnabled && (
                                <div className="mt-4 p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                                    <div className="flex items-center space-x-2">
                                        <Check className="w-4 h-4 text-green-400" />
                                        <span className="text-green-400 font-medium">Two-Factor Authentication is enabled</span>
                                    </div>
                                    <p className="text-sm text-slate-400 mt-1">
                                        Your account is protected with authenticator app verification.
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* Biometric Authentication */}
                        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                            <div className="flex items-center justify-between mb-4">
                                <div>
                                    <h3 className="text-lg font-semibold text-white">Biometric Authentication</h3>
                                    <p className="text-sm text-slate-400 mt-1">
                                        Use fingerprint or face recognition to sign in
                                    </p>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={biometricEnabled}
                                        onChange={(e) => setBiometricEnabled(e.target.checked)}
                                        className="sr-only peer"
                                    />
                                    <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-500/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-500"></div>
                                </label>
                            </div>

                            {biometricEnabled && (
                                <div className="mt-4 p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-lg">
                                    <div className="flex items-center space-x-2">
                                        <Fingerprint className="w-4 h-4 text-indigo-400" />
                                        <span className="text-indigo-400 font-medium">Biometric login is enabled</span>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* Trusted Devices Tab */}
                {activeTab === 'devices' && (
                    <div className="bg-slate-800 rounded-xl border border-slate-700">
                        <div className="p-6 border-b border-slate-700">
                            <h3 className="text-lg font-semibold text-white">Trusted Devices</h3>
                            <p className="text-sm text-slate-400 mt-1">
                                Devices you've used to sign in to your account
                            </p>
                        </div>
                        <div className="divide-y divide-slate-700">
                            {trustedDevices.map((device) => (
                                <div key={device.id} className="p-6 flex items-center justify-between">
                                    <div className="flex items-center space-x-4">
                                        <div className="w-12 h-12 bg-indigo-500/10 rounded-xl flex items-center justify-center">
                                            <Smartphone className="w-6 h-6 text-indigo-400" />
                                        </div>
                                        <div>
                                            <div className="flex items-center space-x-2">
                                                <h4 className="font-medium text-white">{device.name}</h4>
                                                {device.current && (
                                                    <span className="px-2 py-1 bg-green-500/10 text-green-400 text-xs rounded-full">
                                                        Current
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-sm text-slate-400">{device.type} • {device.location}</p>
                                            <p className="text-xs text-slate-500">Last used: {device.lastUsed}</p>
                                        </div>
                                    </div>
                                    {!device.current && (
                                        <button
                                            onClick={() => removeDevice(device.id)}
                                            className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white text-sm rounded-lg transition-colors"
                                        >
                                            Remove
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Login Activity Tab */}
                {activeTab === 'activity' && (
                    <div className="bg-slate-800 rounded-xl border border-slate-700">
                        <div className="p-6 border-b border-slate-700">
                            <h3 className="text-lg font-semibold text-white">Login Activity</h3>
                            <p className="text-sm text-slate-400 mt-1">
                                Recent sign-in attempts and locations
                            </p>
                        </div>
                        <div className="divide-y divide-slate-700">
                            {loginHistory.map((login) => (
                                <div key={login.id} className="p-6 flex items-center justify-between">
                                    <div className="flex items-center space-x-4">
                                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${login.status === 'success'
                                            ? 'bg-green-500/10 text-green-400'
                                            : 'bg-red-500/10 text-red-400'
                                            }`}>
                                            {login.status === 'success' ? (
                                                <Check className="w-6 h-6" />
                                            ) : (
                                                <X className="w-6 h-6" />
                                            )}
                                        </div>
                                        <div>
                                            <div className="flex items-center space-x-2">
                                                <h4 className="font-medium text-white">{login.device}</h4>
                                                {login.current && (
                                                    <span className="px-2 py-1 bg-blue-500/10 text-blue-400 text-xs rounded-full">
                                                        Current session
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-sm text-slate-400">{login.location} • {login.ipAddress}</p>
                                            <p className="text-xs text-slate-500">
                                                {login.date} at {login.time}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <span className={`px-2 py-1 text-xs rounded-full ${login.status === 'success'
                                            ? 'bg-green-500/10 text-green-400'
                                            : 'bg-red-500/10 text-red-400'
                                            }`}>
                                            {login.status === 'success' ? 'Successful' : 'Failed'}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* 2FA Setup Modal */}
                {showQRCode && (
                    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                        <div className="bg-slate-800 rounded-xl p-6 max-w-md w-full border border-slate-700">
                            <div className="text-center mb-6">
                                <div className="w-16 h-16 bg-indigo-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <QrCode className="w-8 h-8 text-indigo-400" />
                                </div>
                                <h3 className="text-xl font-semibold text-white mb-2">Setup Two-Factor Authentication</h3>
                                <p className="text-slate-400">Scan this QR code with your authenticator app</p>
                            </div>

                            <div className="bg-white rounded-lg p-4 mb-6">
                                <div className="w-48 h-48 bg-slate-200 rounded-lg mx-auto flex items-center justify-center">
                                    <QrCode className="w-32 h-32 text-slate-600" />
                                </div>
                            </div>

                            <div className="text-center mb-6">
                                <p className="text-sm text-slate-400 mb-2">Or enter this code manually:</p>
                                <div className="bg-slate-700 rounded-lg p-3 font-mono text-sm text-white">
                                    ABCD EFGH IJKL MNOP QRST UVWX
                                </div>
                            </div>

                            <div className="flex space-x-3">
                                <button
                                    onClick={() => setShowQRCode(false)}
                                    className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-lg font-medium transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={enable2FA}
                                    className="flex-1 bg-indigo-500 hover:bg-indigo-600 text-white py-3 rounded-lg font-medium transition-colors"
                                >
                                    Enable 2FA
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </Layout>
    );
}