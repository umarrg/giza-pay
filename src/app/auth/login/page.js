"use client"
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
    Eye,
    EyeOff,
    Lock,
    Mail,
    Smartphone,
    Fingerprint,
    Wallet,
    CheckCircle,
    AlertCircle,
    Loader
} from 'lucide-react';

export default function Login() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [loginMethod, setLoginMethod] = useState('email'); // email, phone, biometric

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        setError(''); // Clear error when user types
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 2000));

            // Mock validation
            if (formData.email === 'demo@GizoPay.com' && formData.password === 'password123') {
                router.push('/');
            } else {
                setError('Invalid email or password');
            }
        } catch (err) {
            setError('Login failed. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleBiometricLogin = () => {
        // Handle biometric authentication
        alert('Biometric login would be implemented here');
    };

    const handleSocialLogin = (provider) => {
        // Handle social media login
        alert(`${provider} login would be implemented here`);
    };

    return (
        <div className="min-h-screen bg-slate-900 flex">
            {/* Left Side - Branding */}
            <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-800 p-12 items-center justify-center">
                <div className="max-w-md text-white">
                    <div className="flex items-center space-x-3 mb-8">
                        <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                            <Wallet className="w-8 h-8 text-white" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold">GizoPay</h1>
                            <p className="text-indigo-200">Digital Banking</p>
                        </div>
                    </div>

                    <h2 className="text-4xl font-bold mb-6">
                        Welcome back to the future of banking
                    </h2>

                    <p className="text-xl text-indigo-100 mb-8">
                        Send money, pay bills, trade crypto, and manage your finances all in one secure platform.
                    </p>

                    <div className="space-y-4">
                        <div className="flex items-center space-x-3">
                            <CheckCircle className="w-5 h-5 text-green-300" />
                            <span>Bank-level security with 2FA protection</span>
                        </div>
                        <div className="flex items-center space-x-3">
                            <CheckCircle className="w-5 h-5 text-green-300" />
                            <span>Instant transfers to any Nigerian bank</span>
                        </div>
                        <div className="flex items-center space-x-3">
                            <CheckCircle className="w-5 h-5 text-green-300" />
                            <span>Crypto trading with real-time rates</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Side - Login Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
                <div className="w-full max-w-md">
                    {/* Mobile Logo */}
                    <div className="lg:hidden flex items-center justify-center space-x-3 mb-8">
                        <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                            <Wallet className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-white">GizoPay</h1>
                            <p className="text-xs text-slate-400">Digital Banking</p>
                        </div>
                    </div>

                    <div className="text-center mb-8">
                        <h2 className="text-2xl font-bold text-white mb-2">Sign in to your account</h2>
                        <p className="text-slate-400">Welcome back! Please enter your details</p>
                    </div>

                    {/* Login Method Tabs */}
                    <div className="flex bg-slate-800 rounded-lg p-1 mb-6">
                        <button
                            onClick={() => setLoginMethod('email')}
                            className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-md text-sm font-medium transition-colors ${loginMethod === 'email'
                                ? 'bg-indigo-500 text-white'
                                : 'text-slate-400 hover:text-white'
                                }`}
                        >
                            <Mail className="w-4 h-4" />
                            <span>Email</span>
                        </button>
                        <button
                            onClick={() => setLoginMethod('phone')}
                            className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-md text-sm font-medium transition-colors ${loginMethod === 'phone'
                                ? 'bg-indigo-500 text-white'
                                : 'text-slate-400 hover:text-white'
                                }`}
                        >
                            <Smartphone className="w-4 h-4" />
                            <span>Phone</span>
                        </button>
                        <button
                            onClick={() => setLoginMethod('biometric')}
                            className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-md text-sm font-medium transition-colors ${loginMethod === 'biometric'
                                ? 'bg-indigo-500 text-white'
                                : 'text-slate-400 hover:text-white'
                                }`}
                        >
                            <Fingerprint className="w-4 h-4" />
                            <span>Biometric</span>
                        </button>
                    </div>

                    {/* Email/Phone Login Form */}
                    {(loginMethod === 'email' || loginMethod === 'phone') && (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {error && (
                                <div className="flex items-center space-x-2 p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                                    <AlertCircle className="w-5 h-5 text-red-400" />
                                    <span className="text-red-400 text-sm">{error}</span>
                                </div>
                            )}

                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">
                                    {loginMethod === 'email' ? 'Email Address' : 'Phone Number'}
                                </label>
                                <div className="relative">
                                    {loginMethod === 'email' ? (
                                        <Mail className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                                    ) : (
                                        <Smartphone className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                                    )}
                                    <input
                                        type={loginMethod === 'email' ? 'email' : 'tel'}
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        placeholder={loginMethod === 'email' ? 'Enter your email' : '+234 801 234 5678'}
                                        className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-4 py-3 text-white placeholder-slate-400 focus:border-indigo-500 focus:outline-none transition-colors"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        name="password"
                                        value={formData.password}
                                        onChange={handleInputChange}
                                        placeholder="Enter your password"
                                        className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-12 py-3 text-white placeholder-slate-400 focus:border-indigo-500 focus:outline-none transition-colors"
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-3 text-slate-400 hover:text-white transition-colors"
                                    >
                                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                    </button>
                                </div>
                            </div>

                            <div className="flex items-center justify-between">
                                <label className="flex items-center space-x-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={rememberMe}
                                        onChange={(e) => setRememberMe(e.target.checked)}
                                        className="w-4 h-4 text-indigo-500 bg-slate-800 border-slate-600 rounded focus:ring-indigo-500 focus:ring-2"
                                    />
                                    <span className="text-sm text-slate-300">Remember me</span>
                                </label>
                                <Link
                                    href="/auth/forgot-password"
                                    className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
                                >
                                    Forgot password?
                                </Link>
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full bg-indigo-500 hover:bg-indigo-600 disabled:bg-indigo-400 text-white py-3 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                            >
                                {isLoading ? (
                                    <>
                                        <Loader className="w-4 h-4 animate-spin" />
                                        <span>Signing in...</span>
                                    </>
                                ) : (
                                    <span>Sign in</span>
                                )}
                            </button>
                        </form>
                    )}

                    {/* Biometric Login */}
                    {loginMethod === 'biometric' && (
                        <div className="text-center space-y-6">
                            <div className="w-24 h-24 bg-indigo-500/10 rounded-full flex items-center justify-center mx-auto">
                                <Fingerprint className="w-12 h-12 text-indigo-400" />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-white mb-2">Use Biometric Authentication</h3>
                                <p className="text-slate-400 mb-6">Touch the fingerprint sensor or look at the camera to sign in</p>
                            </div>
                            <button
                                onClick={handleBiometricLogin}
                                className="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-3 rounded-lg font-medium transition-colors"
                            >
                                Authenticate with Biometrics
                            </button>
                            <button
                                onClick={() => setLoginMethod('email')}
                                className="w-full bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-lg font-medium transition-colors"
                            >
                                Use Email/Password Instead
                            </button>
                        </div>
                    )}

                    {/* Divider */}
                    {(loginMethod === 'email' || loginMethod === 'phone') && (
                        <div className="my-6">
                            <div className="relative">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-slate-700"></div>
                                </div>
                                <div className="relative flex justify-center text-sm">
                                    <span className="px-2 bg-slate-900 text-slate-400">Or continue with</span>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Social Login */}
                    {(loginMethod === 'email' || loginMethod === 'phone') && (
                        <div className="grid grid-cols-2 gap-3 mb-6">
                            <button
                                onClick={() => handleSocialLogin('Google')}
                                className="flex items-center justify-center space-x-2 px-4 py-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-white transition-colors"
                            >
                                <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center">
                                    <span className="text-xs font-bold text-slate-900">G</span>
                                </div>
                                <span>Google</span>
                            </button>
                            <button
                                onClick={() => handleSocialLogin('Apple')}
                                className="flex items-center justify-center space-x-2 px-4 py-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-white transition-colors"
                            >
                                <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center">
                                    <span className="text-xs font-bold text-slate-900">🍎</span>
                                </div>
                                <span>Apple</span>
                            </button>
                        </div>
                    )}

                    {/* Sign Up Link */}
                    <p className="text-center text-slate-400">
                        Don't have an account?{' '}
                        <Link href="/auth/signup" className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
                            Sign up for free
                        </Link>
                    </p>


                </div>
            </div>
        </div>
    );
}