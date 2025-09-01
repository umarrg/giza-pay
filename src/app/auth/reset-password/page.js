"use client"
import { useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
    Lock,
    Eye,
    EyeOff,
    CheckCircle,
    AlertCircle,
    Loader,
    Wallet,
    Check,
    X
} from 'lucide-react';

export default function ResetPassword() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const token = searchParams.get('token') || '';
    const email = searchParams.get('email') || '';

    const [formData, setFormData] = useState({
        password: '',
        confirmPassword: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [isSuccess, setIsSuccess] = useState(false);

    const passwordRequirements = [
        { id: 'length', text: 'At least 8 characters', test: (pwd) => pwd.length >= 8 },
        { id: 'uppercase', text: 'One uppercase letter', test: (pwd) => /[A-Z]/.test(pwd) },
        { id: 'lowercase', text: 'One lowercase letter', test: (pwd) => /[a-z]/.test(pwd) },
        { id: 'number', text: 'One number', test: (pwd) => /\d/.test(pwd) },
        { id: 'special', text: 'One special character', test: (pwd) => /[!@#$%^&*(),.?":{}|<>]/.test(pwd) }
    ];

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        setError(''); // Clear error when user types
    };

    const getPasswordStrength = () => {
        const passedRequirements = passwordRequirements.filter(req => req.test(formData.password)).length;
        if (passedRequirements <= 1) return { strength: 'weak', color: 'bg-red-500', width: '25%' };
        if (passedRequirements <= 3) return { strength: 'medium', color: 'bg-yellow-500', width: '50%' };
        if (passedRequirements <= 4) return { strength: 'good', color: 'bg-blue-500', width: '75%' };
        return { strength: 'strong', color: 'bg-green-500', width: '100%' };
    };

    const validateForm = () => {
        if (!formData.password) {
            setError('Password is required');
            return false;
        }

        // Check password requirements
        const failedRequirements = passwordRequirements.filter(req => !req.test(formData.password));
        if (failedRequirements.length > 0) {
            setError('Password does not meet security requirements');
            return false;
        }

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return false;
        }

        if (!token) {
            setError('Invalid or expired reset link');
            return false;
        }

        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        setIsLoading(true);
        setError('');

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 2000));

            // For demo purposes, any valid password works
            setIsSuccess(true);

            // Redirect to login after 3 seconds
            setTimeout(() => {
                router.push('/auth/login?message=password-reset-success');
            }, 3000);

        } catch (err) {
            setError('Failed to reset password. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const passwordStrength = getPasswordStrength();

    // Success state
    if (isSuccess) {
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

                            <h2 className="text-2xl font-bold text-white mb-4">Password Reset Successful!</h2>

                            <p className="text-slate-400 mb-6">
                                Your password has been successfully updated. You can now sign in with your new password.
                            </p>

                            <div className="space-y-4">
                                <Link
                                    href="/auth/login"
                                    className="block w-full bg-indigo-500 hover:bg-indigo-600 text-white py-3 rounded-lg font-medium transition-colors text-center"
                                >
                                    Sign In Now
                                </Link>

                                <p className="text-sm text-slate-400">
                                    Redirecting to sign in page in 3 seconds...
                                </p>
                            </div>
                        </div>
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
                        <div className="w-16 h-16 bg-indigo-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Lock className="w-8 h-8 text-indigo-400" />
                        </div>
                        <h2 className="text-2xl font-bold text-white mb-2">Set new password</h2>
                        <p className="text-slate-400">
                            Create a strong password for your account
                        </p>
                        {email && (
                            <p className="text-indigo-400 text-sm mt-2">for {email}</p>
                        )}
                    </div>

                    {/* Reset Form */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <div className="flex items-center space-x-2 p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                                <AlertCircle className="w-5 h-5 text-red-400" />
                                <span className="text-red-400 text-sm">{error}</span>
                            </div>
                        )}

                        {/* New Password */}
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">New Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleInputChange}
                                    placeholder="Create a strong password"
                                    className="w-full bg-slate-700 border border-slate-600 rounded-lg pl-10 pr-12 py-3 text-white placeholder-slate-400 focus:border-indigo-500 focus:outline-none transition-colors"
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

                            {/* Password Strength Indicator */}
                            {formData.password && (
                                <div className="mt-3">
                                    <div className="flex items-center space-x-2 mb-2">
                                        <div className="flex-1 h-1 bg-slate-600 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full ${passwordStrength.color} transition-all duration-300`}
                                                style={{ width: passwordStrength.width }}
                                            />
                                        </div>
                                        <span className="text-xs text-slate-400 capitalize">{passwordStrength.strength}</span>
                                    </div>
                                </div>
                            )}

                            {/* Password Requirements */}
                            <div className="mt-3 space-y-1">
                                {passwordRequirements.map((req) => (
                                    <div key={req.id} className="flex items-center space-x-2">
                                        {req.test(formData.password) ? (
                                            <Check className="w-3 h-3 text-green-400" />
                                        ) : (
                                            <X className="w-3 h-3 text-slate-500" />
                                        )}
                                        <span className={`text-xs ${req.test(formData.password) ? 'text-green-400' : 'text-slate-500'
                                            }`}>
                                            {req.text}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">Confirm New Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                                <input
                                    type={showConfirmPassword ? 'text' : 'password'}
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleInputChange}
                                    placeholder="Confirm your password"
                                    className="w-full bg-slate-700 border border-slate-600 rounded-lg pl-10 pr-12 py-3 text-white placeholder-slate-400 focus:border-indigo-500 focus:outline-none transition-colors"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute right-3 top-3 text-slate-400 hover:text-white transition-colors"
                                >
                                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                            </div>

                            {/* Password Match Indicator */}
                            {formData.confirmPassword && (
                                <div className="mt-2 flex items-center space-x-2">
                                    {formData.password === formData.confirmPassword ? (
                                        <>
                                            <Check className="w-4 h-4 text-green-400" />
                                            <span className="text-sm text-green-400">Passwords match</span>
                                        </>
                                    ) : (
                                        <>
                                            <X className="w-4 h-4 text-red-400" />
                                            <span className="text-sm text-red-400">Passwords don't match</span>
                                        </>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-indigo-500 hover:bg-indigo-600 disabled:bg-indigo-400 text-white py-3 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                        >
                            {isLoading ? (
                                <>
                                    <Loader className="w-4 h-4 animate-spin" />
                                    <span>Updating Password...</span>
                                </>
                            ) : (
                                <>
                                    <Lock className="w-4 h-4" />
                                    <span>Update Password</span>
                                </>
                            )}
                        </button>

                        {/* Back to Login */}
                        <div className="text-center">
                            <Link
                                href="/auth/login"
                                className="text-slate-400 hover:text-white transition-colors text-sm"
                            >
                                Back to Sign In
                            </Link>
                        </div>
                    </form>
                </div>

                {/* Security Tips */}
                <div className="mt-6 p-4 bg-slate-800/50 border border-slate-700 rounded-lg">
                    <h4 className="text-sm font-medium text-slate-300 mb-2">Password Security Tips:</h4>
                    <ul className="text-xs text-slate-400 space-y-1">
                        <li>• Use a unique password you haven't used before</li>
                        <li>• Consider using a password manager</li>
                        <li>• Don't share your password with anyone</li>
                        <li>• Enable two-factor authentication for extra security</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}