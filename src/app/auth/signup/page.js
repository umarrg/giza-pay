"use client"
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
    Eye,
    EyeOff,
    Lock,
    Mail,
    User,
    Phone,
    Wallet,
    CheckCircle,
    AlertCircle,
    Loader,
    Check,
    X
} from 'lucide-react';

export default function Signup() {
    const router = useRouter();
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
        acceptTerms: false,
        acceptMarketing: false
    });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState({});

    const passwordRequirements = [
        { id: 'length', text: 'At least 8 characters', test: (pwd) => pwd.length >= 8 },
        { id: 'uppercase', text: 'One uppercase letter', test: (pwd) => /[A-Z]/.test(pwd) },
        { id: 'lowercase', text: 'One lowercase letter', test: (pwd) => /[a-z]/.test(pwd) },
        { id: 'number', text: 'One number', test: (pwd) => /\d/.test(pwd) },
        { id: 'special', text: 'One special character', test: (pwd) => /[!@#$%^&*(),.?":{}|<>]/.test(pwd) }
    ];

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));

        // Clear specific error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validateStep1 = () => {
        const newErrors = {};

        if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
        if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Email is invalid';
        }
        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone number is required';
        } else if (!/^(\+234|234|0)[789][01]\d{8}$/.test(formData.phone.replace(/\s/g, ''))) {
            newErrors.phone = 'Please enter a valid Nigerian phone number';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const validateStep2 = () => {
        const newErrors = {};

        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else {
            const failedRequirements = passwordRequirements.filter(req => !req.test(formData.password));
            if (failedRequirements.length > 0) {
                newErrors.password = 'Password does not meet requirements';
            }
        }

        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }

        if (!formData.acceptTerms) {
            newErrors.acceptTerms = 'You must accept the terms and conditions';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleNext = () => {
        if (currentStep === 1 && validateStep1()) {
            setCurrentStep(2);
        }
    };

    const handleBack = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateStep2()) return;

        setIsLoading(true);

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 2000));

            // Redirect to email verification
            router.push('/auth/verify-email?email=' + encodeURIComponent(formData.email));
        } catch (err) {
            setErrors({ submit: 'Registration failed. Please try again.' });
        } finally {
            setIsLoading(false);
        }
    };

    const handleSocialSignup = (provider) => {
        alert(`${provider} signup would be implemented here`);
    };

    const getPasswordStrength = () => {
        const passedRequirements = passwordRequirements.filter(req => req.test(formData.password)).length;
        if (passedRequirements <= 1) return { strength: 'weak', color: 'bg-red-500', width: '25%' };
        if (passedRequirements <= 3) return { strength: 'medium', color: 'bg-yellow-500', width: '50%' };
        if (passedRequirements <= 4) return { strength: 'good', color: 'bg-blue-500', width: '75%' };
        return { strength: 'strong', color: 'bg-green-500', width: '100%' };
    };

    const passwordStrength = getPasswordStrength();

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
                        Join millions who trust GizoPay
                    </h2>

                    <p className="text-xl text-indigo-100 mb-8">
                        Create your account in minutes and start enjoying seamless digital banking with world-class security.
                    </p>

                    <div className="space-y-4">
                        <div className="flex items-center space-x-3">
                            <CheckCircle className="w-5 h-5 text-green-300" />
                            <span>Free account setup with no hidden fees</span>
                        </div>
                        <div className="flex items-center space-x-3">
                            <CheckCircle className="w-5 h-5 text-green-300" />
                            <span>Instant virtual debit card</span>
                        </div>
                        <div className="flex items-center space-x-3">
                            <CheckCircle className="w-5 h-5 text-green-300" />
                            <span>24/7 customer support</span>
                        </div>
                        <div className="flex items-center space-x-3">
                            <CheckCircle className="w-5 h-5 text-green-300" />
                            <span>NDIC insured up to ₦500,000</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Side - Signup Form */}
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

                    {/* Progress Indicator */}
                    <div className="flex items-center mb-8">
                        <div className="flex items-center">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${currentStep >= 1 ? 'bg-indigo-500 text-white' : 'bg-slate-700 text-slate-400'
                                }`}>
                                1
                            </div>
                            <div className={`h-0.5 w-16 mx-2 ${currentStep >= 2 ? 'bg-indigo-500' : 'bg-slate-700'
                                }`} />
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${currentStep >= 2 ? 'bg-indigo-500 text-white' : 'bg-slate-700 text-slate-400'
                                }`}>
                                2
                            </div>
                        </div>
                    </div>

                    <div className="text-center mb-8">
                        <h2 className="text-2xl font-bold text-white mb-2">
                            {currentStep === 1 ? 'Create your account' : 'Secure your account'}
                        </h2>
                        <p className="text-slate-400">
                            {currentStep === 1
                                ? 'Enter your personal information to get started'
                                : 'Set a strong password to protect your account'
                            }
                        </p>
                    </div>

                    {/* Step 1: Personal Information */}
                    {currentStep === 1 && (
                        <div className="space-y-6">
                            {errors.submit && (
                                <div className="flex items-center space-x-2 p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                                    <AlertCircle className="w-5 h-5 text-red-400" />
                                    <span className="text-red-400 text-sm">{errors.submit}</span>
                                </div>
                            )}

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-2">First Name</label>
                                    <div className="relative">
                                        <User className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                                        <input
                                            type="text"
                                            name="firstName"
                                            value={formData.firstName}
                                            onChange={handleInputChange}
                                            placeholder="John"
                                            className={`w-full bg-slate-800 border rounded-lg pl-10 pr-4 py-3 text-white placeholder-slate-400 focus:outline-none transition-colors ${errors.firstName ? 'border-red-500 focus:border-red-400' : 'border-slate-700 focus:border-indigo-500'
                                                }`}
                                            required
                                        />
                                    </div>
                                    {errors.firstName && <p className="text-red-400 text-xs mt-1">{errors.firstName}</p>}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-2">Last Name</label>
                                    <div className="relative">
                                        <User className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                                        <input
                                            type="text"
                                            name="lastName"
                                            value={formData.lastName}
                                            onChange={handleInputChange}
                                            placeholder="Doe"
                                            className={`w-full bg-slate-800 border rounded-lg pl-10 pr-4 py-3 text-white placeholder-slate-400 focus:outline-none transition-colors ${errors.lastName ? 'border-red-500 focus:border-red-400' : 'border-slate-700 focus:border-indigo-500'
                                                }`}
                                            required
                                        />
                                    </div>
                                    {errors.lastName && <p className="text-red-400 text-xs mt-1">{errors.lastName}</p>}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        placeholder="john.doe@example.com"
                                        className={`w-full bg-slate-800 border rounded-lg pl-10 pr-4 py-3 text-white placeholder-slate-400 focus:outline-none transition-colors ${errors.email ? 'border-red-500 focus:border-red-400' : 'border-slate-700 focus:border-indigo-500'
                                            }`}
                                        required
                                    />
                                </div>
                                {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">Phone Number</label>
                                <div className="relative">
                                    <Phone className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        placeholder="+234 801 234 5678"
                                        className={`w-full bg-slate-800 border rounded-lg pl-10 pr-4 py-3 text-white placeholder-slate-400 focus:outline-none transition-colors ${errors.phone ? 'border-red-500 focus:border-red-400' : 'border-slate-700 focus:border-indigo-500'
                                            }`}
                                        required
                                    />
                                </div>
                                {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                            </div>

                            {/* Social Signup */}
                            <div className="my-6">
                                <div className="relative">
                                    <div className="absolute inset-0 flex items-center">
                                        <div className="w-full border-t border-slate-700"></div>
                                    </div>
                                    <div className="relative flex justify-center text-sm">
                                        <span className="px-2 bg-slate-900 text-slate-400">Or sign up with</span>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <button
                                    onClick={() => handleSocialSignup('Google')}
                                    className="flex items-center justify-center space-x-2 px-4 py-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-white transition-colors"
                                >
                                    <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center">
                                        <span className="text-xs font-bold text-slate-900">G</span>
                                    </div>
                                    <span>Google</span>
                                </button>
                                <button
                                    onClick={() => handleSocialSignup('Apple')}
                                    className="flex items-center justify-center space-x-2 px-4 py-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-white transition-colors"
                                >
                                    <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center">
                                        <span className="text-xs font-bold text-slate-900">🍎</span>
                                    </div>
                                    <span>Apple</span>
                                </button>
                            </div>

                            <button
                                onClick={handleNext}
                                className="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-3 rounded-lg font-medium transition-colors"
                            >
                                Continue
                            </button>
                        </div>
                    )}

                    {/* Step 2: Password & Terms */}
                    {currentStep === 2 && (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {errors.submit && (
                                <div className="flex items-center space-x-2 p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                                    <AlertCircle className="w-5 h-5 text-red-400" />
                                    <span className="text-red-400 text-sm">{errors.submit}</span>
                                </div>
                            )}

                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        name="password"
                                        value={formData.password}
                                        onChange={handleInputChange}
                                        placeholder="Create a strong password"
                                        className={`w-full bg-slate-800 border rounded-lg pl-10 pr-12 py-3 text-white placeholder-slate-400 focus:outline-none transition-colors ${errors.password ? 'border-red-500 focus:border-red-400' : 'border-slate-700 focus:border-indigo-500'
                                            }`}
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
                                    <div className="mt-2">
                                        <div className="flex items-center space-x-2 mb-2">
                                            <div className="flex-1 h-1 bg-slate-700 rounded-full overflow-hidden">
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
                                {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">Confirm Password</label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                                    <input
                                        type={showConfirmPassword ? 'text' : 'password'}
                                        name="confirmPassword"
                                        value={formData.confirmPassword}
                                        onChange={handleInputChange}
                                        placeholder="Confirm your password"
                                        className={`w-full bg-slate-800 border rounded-lg pl-10 pr-12 py-3 text-white placeholder-slate-400 focus:outline-none transition-colors ${errors.confirmPassword ? 'border-red-500 focus:border-red-400' : 'border-slate-700 focus:border-indigo-500'
                                            }`}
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
                                {errors.confirmPassword && <p className="text-red-400 text-xs mt-1">{errors.confirmPassword}</p>}
                            </div>

                            {/* Terms and Conditions */}
                            <div className="space-y-3">
                                <label className="flex items-start space-x-3 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        name="acceptTerms"
                                        checked={formData.acceptTerms}
                                        onChange={handleInputChange}
                                        className="w-4 h-4 mt-0.5 text-indigo-500 bg-slate-800 border-slate-600 rounded focus:ring-indigo-500 focus:ring-2"
                                        required
                                    />
                                    <span className="text-sm text-slate-300">
                                        I agree to the{' '}
                                        <Link href="/legal/terms" className="text-indigo-400 hover:text-indigo-300 underline">
                                            Terms of Service
                                        </Link>{' '}
                                        and{' '}
                                        <Link href="/legal/privacy" className="text-indigo-400 hover:text-indigo-300 underline">
                                            Privacy Policy
                                        </Link>
                                    </span>
                                </label>
                                {errors.acceptTerms && <p className="text-red-400 text-xs">{errors.acceptTerms}</p>}

                                <label className="flex items-start space-x-3 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        name="acceptMarketing"
                                        checked={formData.acceptMarketing}
                                        onChange={handleInputChange}
                                        className="w-4 h-4 mt-0.5 text-indigo-500 bg-slate-800 border-slate-600 rounded focus:ring-indigo-500 focus:ring-2"
                                    />
                                    <span className="text-sm text-slate-300">
                                        I'd like to receive marketing communications about GizoPay products and services (optional)
                                    </span>
                                </label>
                            </div>

                            <div className="flex space-x-3">
                                <button
                                    type="button"
                                    onClick={handleBack}
                                    className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-lg font-medium transition-colors"
                                >
                                    Back
                                </button>
                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="flex-1 bg-indigo-500 hover:bg-indigo-600 disabled:bg-indigo-400 text-white py-3 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                                >
                                    {isLoading ? (
                                        <>
                                            <Loader className="w-4 h-4 animate-spin" />
                                            <span>Creating Account...</span>
                                        </>
                                    ) : (
                                        <span>Create Account</span>
                                    )}
                                </button>
                            </div>
                        </form>
                    )}

                    {/* Sign In Link */}
                    <p className="text-center text-slate-400 mt-6">
                        Already have an account?{' '}
                        <Link href="/auth/login" className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
                            Sign in
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}