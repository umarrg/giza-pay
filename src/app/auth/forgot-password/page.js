"use client"
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
    Mail,
    ArrowLeft,
    CheckCircle,
    AlertCircle,
    Loader,
    Wallet,
    Smartphone,
    Lock
} from 'lucide-react';

export default function ForgotPassword() {
    const router = useRouter();
    const [step, setStep] = useState(1); // 1: email input, 2: success message
    const [resetMethod, setResetMethod] = useState('email'); // email or phone
    const [formData, setFormData] = useState({
        email: '',
        phone: ''
    });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        setError(''); // Clear error when user types
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        const identifier = resetMethod === 'email' ? formData.email : formData.phone;

        if (!identifier.trim()) {
            setError(`Please enter your ${resetMethod === 'email' ? 'email address' : 'phone number'}`);
            setIsLoading(false);
            return;
        }

        // Validate email format
        if (resetMethod === 'email' && !/\S+@\S+\.\S+/.test(identifier)) {
            setError('Please enter a valid email address');
            setIsLoading(false);
            return;
        }

        // Validate phone format (Nigerian numbers)
        if (resetMethod === 'phone' && !/^(\+234|234|0)[789][01]\d{8}$/.test(identifier.replace(/\s/g, ''))) {
            setError('Please enter a valid Nigerian phone number');
            setIsLoading(false);
            return;
        }

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 2000));

            // Move to success step
            setStep(2);
        } catch (err) {
            setError('Failed to send reset instructions. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleResend = async () => {
        setIsLoading(true);
        setError('');

        try {
            await new Promise(resolve => setTimeout(resolve, 1500));
            alert('Reset instructions sent again!');
        } catch (err) {
            setError('Failed to resend. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    if (step === 2) {
        const identifier = resetMethod === 'email' ? formData.email : formData.phone;

        return (
            <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
                <div className="w-full max-w-md">
                    {/* Logo */}
                    <div className="flex items-center justify-center space-x-3 mb-8">
                        <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                            <Wallet className="w-8 h-8 text-white" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-white">GizoPay</h1>
                            <p className="text-sm text-slate-400">Digital Banking</p>
                        </div>
                    </div>

                    {/* Success Message */}
                    <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                                <CheckCircle className="w-8 h-8 text-green-400" />
                            </div>

                            <h2 className="text-2xl font-bold text-white mb-4">Check your {resetMethod === 'email' ? 'email' : 'phone'}</h2>

                            <p className="text-slate-400 mb-6">
                                We've sent password reset instructions to
                            </p>

                            <div className="bg-slate-700 rounded-lg p-4 mb-6">
                                <div className="flex items-center justify-center space-x-2">
                                    {resetMethod === 'email' ? (
                                        <Mail className="w-5 h-5 text-indigo-400" />
                                    ) : (
                                        <Smartphone className="w-5 h-5 text-green-400" />
                                    )}
                                    <span className="font-medium text-white">{identifier}</span>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <button
                                    onClick={handleResend}
                                    disabled={isLoading}
                                    className="w-full bg-indigo-500 hover:bg-indigo-600 disabled:bg-indigo-400 text-white py-3 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                                >
                                    {isLoading ? (
                                        <>
                                            <Loader className="w-4 h-4 animate-spin" />
                                            <span>Resending...</span>
                                        </>
                                    ) : (
                                        <>
                                            {resetMethod === 'email' ? <Mail className="w-4 h-4" /> : <Smartphone className="w-4 h-4" />}
                                            <span>Resend Instructions</span>
                                        </>
                                    )}
                                </button>

                                <Link
                                    href="/auth/login"
                                    className="block w-full bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-lg font-medium transition-colors text-center"
                                >
                                    Back to Sign In
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Instructions */}
                    <div className="mt-6 p-4 bg-slate-800/50 border border-slate-700 rounded-lg">
                        <h4 className="text-sm font-medium text-slate-300 mb-2">Next steps:</h4>
                        <ul className="text-xs text-slate-400 space-y-1">
                            {resetMethod === 'email' ? (
                                <>
                                    <li>• Check your inbox and spam folder</li>
                                    <li>• Click the reset link in the email</li>
                                    <li>• Create your new password</li>
                                    <li>• The link expires in 30 minutes</li>
                                </>
                            ) : (
                                <>
                                    <li>• Check for SMS on your phone</li>
                                    <li>• Enter the verification code</li>
                                    <li>• Create your new password</li>
                                    <li>• The code expires in 10 minutes</li>
                                </>
                            )}
                        </ul>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                {/* Logo */}
                <div className="flex items-center justify-center space-x-3 mb-8">
                    <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                        <Wallet className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-white">GizoPay</h1>
                        <p className="text-sm text-slate-400">Digital Banking</p>
                    </div>
                </div>

                {/* Main Content */}
                <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <div className="w-16 h-16 bg-orange-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Lock className="w-8 h-8 text-orange-400" />
                        </div>
                        <h2 className="text-2xl font-bold text-white mb-2">Forgot your password?</h2>
                        <p className="text-slate-400">
                            No worries, we'll send you reset instructions
                        </p>
                    </div>

                    {/* Reset Method Selection */}
                    <div className="mb-6">
                        <div className="flex bg-slate-700 rounded-lg p-1">
                            <button
                                onClick={() => setResetMethod('email')}
                                className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-md text-sm font-medium transition-colors ${resetMethod === 'email'
                                    ? 'bg-indigo-500 text-white'
                                    : 'text-slate-400 hover:text-white'
                                    }`}
                            >
                                <Mail className="w-4 h-4" />
                                <span>Email</span>
                            </button>
                            <button
                                onClick={() => setResetMethod('phone')}
                                className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-md text-sm font-medium transition-colors ${resetMethod === 'phone'
                                    ? 'bg-indigo-500 text-white'
                                    : 'text-slate-400 hover:text-white'
                                    }`}
                            >
                                <Smartphone className="w-4 h-4" />
                                <span>Phone</span>
                            </button>
                        </div>
                    </div>

                    {/* Reset Form */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <div className="flex items-center space-x-2 p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                                <AlertCircle className="w-5 h-5 text-red-400" />
                                <span className="text-red-400 text-sm">{error}</span>
                            </div>
                        )}

                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">
                                {resetMethod === 'email' ? 'Email Address' : 'Phone Number'}
                            </label>
                            <div className="relative">
                                {resetMethod === 'email' ? (
                                    <Mail className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                                ) : (
                                    <Smartphone className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                                )}
                                <input
                                    type={resetMethod === 'email' ? 'email' : 'tel'}
                                    name={resetMethod}
                                    value={resetMethod === 'email' ? formData.email : formData.phone}
                                    onChange={handleInputChange}
                                    placeholder={resetMethod === 'email' ? 'Enter your email address' : '+234 801 234 5678'}
                                    className="w-full bg-slate-700 border border-slate-600 rounded-lg pl-10 pr-4 py-3 text-white placeholder-slate-400 focus:border-indigo-500 focus:outline-none transition-colors"
                                    required
                                />
                            </div>
                            <p className="text-xs text-slate-400 mt-2">
                                {resetMethod === 'email'
                                    ? 'We\'ll send a reset link to this email address'
                                    : 'We\'ll send a verification code to this phone number'
                                }
                            </p>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-indigo-500 hover:bg-indigo-600 disabled:bg-indigo-400 text-white py-3 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                        >
                            {isLoading ? (
                                <>
                                    <Loader className="w-4 h-4 animate-spin" />
                                    <span>Sending...</span>
                                </>
                            ) : (
                                <>
                                    {resetMethod === 'email' ? <Mail className="w-4 h-4" /> : <Smartphone className="w-4 h-4" />}
                                    <span>Send Reset Instructions</span>
                                </>
                            )}
                        </button>

                        <Link
                            href="/auth/login"
                            className="flex items-center justify-center space-x-2 text-slate-400 hover:text-white transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            <span>Back to Sign In</span>
                        </Link>
                    </form>
                </div>

                {/* Security Note */}
                <div className="mt-6 p-4 bg-slate-800/50 border border-slate-700 rounded-lg">
                    <div className="flex items-start space-x-2">
                        <Lock className="w-4 h-4 text-indigo-400 mt-0.5" />
                        <div>
                            <h4 className="text-sm font-medium text-slate-300">Security Note</h4>
                            <p className="text-xs text-slate-400 mt-1">
                                For your security, reset links expire after 30 minutes and can only be used once.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Help Link */}
                <div className="text-center mt-6">
                    <Link href="/support" className="text-slate-400 hover:text-white transition-colors text-sm">
                        Still having trouble? Contact our support team
                    </Link>
                </div>
            </div>
        </div>
    );
}