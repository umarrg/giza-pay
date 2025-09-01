"use client"
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
    Smartphone,
    CheckCircle,
    Clock,
    RefreshCw,
    AlertCircle,
    ArrowLeft,
    Wallet,
    MessageCircle,
    Phone
} from 'lucide-react';

export default function VerifyPhone() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const email = searchParams.get('email') || '';
    const phone = searchParams.get('phone') || '+234 801 234 5678'; // Mock phone number

    const [verificationCode, setVerificationCode] = useState(['', '', '', '', '', '']);
    const [isLoading, setIsLoading] = useState(false);
    const [isResending, setIsResending] = useState(false);
    const [error, setError] = useState('');
    const [timeLeft, setTimeLeft] = useState(120); // 2 minutes for SMS
    const [canResend, setCanResend] = useState(false);
    const [verificationMethod, setVerificationMethod] = useState('sms'); // sms or call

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
        if (value.length > 1) return;

        const newCode = [...verificationCode];
        newCode[index] = value;
        setVerificationCode(newCode);
        setError('');

        // Auto-focus next input
        if (value && index < 5) {
            const nextInput = document.getElementById(`phone-code-input-${index + 1}`);
            nextInput?.focus();
        }

        // Auto-submit when all fields are filled
        if (newCode.every(digit => digit !== '') && newCode.join('').length === 6) {
            handleVerify(newCode.join(''));
        }
    };

    const handleKeyDown = (index, e) => {
        if (e.key === 'Backspace' && !verificationCode[index] && index > 0) {
            const prevInput = document.getElementById(`phone-code-input-${index - 1}`);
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
            await new Promise(resolve => setTimeout(resolve, 2000));

            // For demo, any 6-digit code works
            router.push('/auth/setup-complete?email=' + encodeURIComponent(email));
        } catch (err) {
            setError('Verification failed. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleResendCode = async (method = verificationMethod) => {
        setIsResending(true);
        setError('');

        try {
            await new Promise(resolve => setTimeout(resolve, 1500));

            setTimeLeft(method === 'call' ? 60 : 120); // 1 minute for call, 2 for SMS
            setCanResend(false);
            setVerificationMethod(method);

            const methodText = method === 'call' ? 'call' : 'SMS';
            alert(`Verification code sent via ${methodText}!`);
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
                        <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Smartphone className="w-8 h-8 text-green-400" />
                        </div>
                        <h2 className="text-2xl font-bold text-white mb-2">Verify your phone</h2>
                        <p className="text-slate-400">
                            We've sent a 6-digit verification code via {verificationMethod.toUpperCase()} to
                        </p>
                        <p className="text-green-400 font-medium mt-1">{phone}</p>
                    </div>

                    {/* Progress Indicator */}
                    <div className="flex items-center justify-center mb-8">
                        <div className="flex items-center space-x-2 text-sm">
                            <div className="flex items-center space-x-1">
                                <CheckCircle className="w-4 h-4 text-green-400" />
                                <span className="text-green-400">Email verified</span>
                            </div>
                            <div className="w-8 h-0.5 bg-slate-600"></div>
                            <div className="flex items-center space-x-1">
                                <div className="w-4 h-4 bg-indigo-500 rounded-full flex items-center justify-center">
                                    <div className="w-2 h-2 bg-white rounded-full"></div>
                                </div>
                                <span className="text-white">Phone verification</span>
                            </div>
                        </div>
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
                                        id={`phone-code-input-${index}`}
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
                                    <span>Verify Phone</span>
                                </>
                            )}
                        </button>

                        {/* Resend Options */}
                        <div className="text-center space-y-3">
                            <p className="text-slate-400 text-sm">Didn't receive the code?</p>

                            <div className="flex space-x-3">
                                <button
                                    onClick={() => handleResendCode('sms')}
                                    disabled={!canResend || isResending}
                                    className="flex-1 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-600 disabled:cursor-not-allowed text-white py-2 px-3 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                                >
                                    {isResending && verificationMethod === 'sms' ? (
                                        <RefreshCw className="w-4 h-4 animate-spin" />
                                    ) : (
                                        <MessageCircle className="w-4 h-4" />
                                    )}
                                    <span>Resend SMS</span>
                                </button>

                                <button
                                    onClick={() => handleResendCode('call')}
                                    disabled={!canResend || isResending}
                                    className="flex-1 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-600 disabled:cursor-not-allowed text-white py-2 px-3 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                                >
                                    {isResending && verificationMethod === 'call' ? (
                                        <RefreshCw className="w-4 h-4 animate-spin" />
                                    ) : (
                                        <Phone className="w-4 h-4" />
                                    )}
                                    <span>Call Me</span>
                                </button>
                            </div>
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
                                <span>Use different phone number</span>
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
                        Phone verification helps secure your account and enables SMS notifications.
                    </p>
                </div>

                {/* Instructions */}
                <div className="mt-6 p-4 bg-slate-800/50 border border-slate-700 rounded-lg">
                    <h4 className="text-sm font-medium text-slate-300 mb-2">Troubleshooting tips:</h4>
                    <ul className="text-xs text-slate-400 space-y-1">
                        <li>• Make sure your phone has signal</li>
                        <li>• Check if {phone} is correct</li>
                        <li>• Try requesting a call instead of SMS</li>
                        <li>• Wait a few minutes between resend attempts</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}