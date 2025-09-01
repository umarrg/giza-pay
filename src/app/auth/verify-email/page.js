"use client"
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
    Mail,
    CheckCircle,
    Clock,
    RefreshCw,
    AlertCircle,
    ArrowLeft,
    Wallet
} from 'lucide-react';

export default function VerifyEmail() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const email = searchParams.get('email') || '';

    const [verificationCode, setVerificationCode] = useState(['', '', '', '', '', '']);
    const [isLoading, setIsLoading] = useState(false);
    const [isResending, setIsResending] = useState(false);
    const [error, setError] = useState('');
    const [timeLeft, setTimeLeft] = useState(300); // 5 minutes
    const [canResend, setCanResend] = useState(false);

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft((prevTime) => {
                if (prevTime <= 1) {
                    setCanResend(true);
                    return 0;
                }
                return prevTime - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const handleInputChange = (index, value) => {
        if (value.length > 1) return; // Prevent multiple characters

        const newCode = [...verificationCode];
        newCode[index] = value;
        setVerificationCode(newCode);
        setError(''); // Clear error when user types

        // Auto-focus next input
        if (value && index < 5) {
            const nextInput = document.getElementById(`code-input-${index + 1}`);
            nextInput?.focus();
        }

        // Auto-submit when all fields are filled
        if (newCode.every(digit => digit !== '') && newCode.join('').length === 6) {
            handleVerify(newCode.join(''));
        }
    };

    const handleKeyDown = (index, e) => {
        // Handle backspace
        if (e.key === 'Backspace' && !verificationCode[index] && index > 0) {
            const prevInput = document.getElementById(`code-input-${index - 1}`);
            prevInput?.focus();
        }
    };

    const handleVerify = async (code = verificationCode.join('')) => {
        if (code.length !== 6) {
            setError('Please enter all 6 digits');
            return;
        }

        setIsLoading(true);
        setError('');

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 2000));

            // Mock validation - accept any 6 digit code for demo
            if (code === '123456') {
                router.push('/auth/verify-phone?email=' + encodeURIComponent(email));
            } else {
                router.push('/auth/verify-phone?email=' + encodeURIComponent(email)); // For demo, any code works
            }
        } catch (err) {
            setError('Verification failed. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleResendCode = async () => {
        setIsResending(true);
        setError('');

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));

            // Reset timer
            setTimeLeft(300);
            setCanResend(false);
            alert('Verification code sent successfully!');
        } catch (err) {
            setError('Failed to resend code. Please try again.');
        } finally {
            setIsResending(false);
        }
    };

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
                            <Mail className="w-8 h-8 text-indigo-400" />
                        </div>
                        <h2 className="text-2xl font-bold text-white mb-2">Verify your email</h2>
                        <p className="text-slate-400">
                            We've sent a 6-digit verification code to
                        </p>
                        <p className="text-indigo-400 font-medium mt-1">{email}</p>
                    </div>

                    {/* Verification Form */}
                    <div className="space-y-6">
                        {error && (
                            <div className="flex items-center space-x-2 p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                                <AlertCircle className="w-5 h-5 text-red-400" />
                                <span className="text-red-400 text-sm">{error}</span>
                            </div>
                        )}

                        {/* Code Input */}
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-4 text-center">
                                Enter verification code
                            </label>
                            <div className="flex justify-center space-x-3">
                                {verificationCode.map((digit, index) => (
                                    <input
                                        key={index}
                                        id={`code-input-${index}`}
                                        type="text"
                                        inputMode="numeric"
                                        pattern="[0-9]"
                                        maxLength="1"
                                        value={digit}
                                        onChange={(e) => handleInputChange(index, e.target.value)}
                                        onKeyDown={(e) => handleKeyDown(index, e)}
                                        className="w-12 h-12 text-center text-xl font-bold bg-slate-700 border border-slate-600 rounded-lg text-white focus:border-indigo-500 focus:outline-none transition-colors"
                                        disabled={isLoading}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Timer */}
                        <div className="text-center">
                            <div className="flex items-center justify-center space-x-2 text-slate-400">
                                <Clock className="w-4 h-4" />
                                <span className="text-sm">
                                    {timeLeft > 0 ? `Code expires in ${formatTime(timeLeft)}` : 'Code expired'}
                                </span>
                            </div>
                        </div>

                        {/* Verify Button */}
                        <button
                            onClick={() => handleVerify()}
                            disabled={isLoading || verificationCode.join('').length !== 6}
                            className="w-full bg-indigo-500 hover:bg-indigo-600 disabled:bg-slate-600 disabled:cursor-not-allowed text-white py-3 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                        >
                            {isLoading ? (
                                <>
                                    <RefreshCw className="w-4 h-4 animate-spin" />
                                    <span>Verifying...</span>
                                </>
                            ) : (
                                <>
                                    <CheckCircle className="w-4 h-4" />
                                    <span>Verify Email</span>
                                </>
                            )}
                        </button>

                        {/* Resend Code */}
                        <div className="text-center">
                            <p className="text-slate-400 text-sm mb-2">Didn't receive the code?</p>
                            <button
                                onClick={handleResendCode}
                                disabled={!canResend || isResending}
                                className="text-indigo-400 hover:text-indigo-300 disabled:text-slate-500 disabled:cursor-not-allowed font-medium transition-colors flex items-center justify-center space-x-2 mx-auto"
                            >
                                {isResending ? (
                                    <>
                                        <RefreshCw className="w-4 h-4 animate-spin" />
                                        <span>Sending...</span>
                                    </>
                                ) : (
                                    <>
                                        <Mail className="w-4 h-4" />
                                        <span>Resend code</span>
                                    </>
                                )}
                            </button>
                        </div>

                        {/* Divider */}
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-slate-700"></div>
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-2 bg-slate-800 text-slate-400">or</span>
                            </div>
                        </div>

                        {/* Alternative Actions */}
                        <div className="space-y-3">
                            <button
                                onClick={() => router.push('/auth/signup')}
                                className="w-full bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                            >
                                <ArrowLeft className="w-4 h-4" />
                                <span>Use different email</span>
                            </button>

                            <Link
                                href="/support"
                                className="block w-full text-center py-3 text-slate-400 hover:text-white transition-colors"
                            >
                                Need help? Contact support
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center mt-6">
                    <p className="text-slate-500 text-sm">
                        By verifying your email, you're helping us keep your account secure.
                    </p>
                </div>

                {/* Instructions */}
                <div className="mt-6 p-4 bg-slate-800/50 border border-slate-700 rounded-lg">
                    <h4 className="text-sm font-medium text-slate-300 mb-2">Troubleshooting tips:</h4>
                    <ul className="text-xs text-slate-400 space-y-1">
                        <li>• Check your spam/junk folder</li>
                        <li>• Make sure {email} is correct</li>
                        <li>• Wait a few minutes for the email to arrive</li>
                        <li>• Check your internet connection</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}