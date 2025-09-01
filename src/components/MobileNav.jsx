import { useRouter } from 'next/navigation';
import { Home, CreditCard, Send, Bitcoin, User } from 'lucide-react';

export default function MobileNav() {
    const router = useRouter();

    const navItems = [
        { icon: Home, label: 'Home', href: '/' },
        { icon: CreditCard, label: 'Cards', href: '/cards' },
        { icon: Send, label: 'Send', href: '/send' },
        { icon: Bitcoin, label: 'Crypto', href: '/crypto' },
        { icon: User, label: 'Profile', href: '/profile' }
    ];

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 lg:hidden z-20">
            <div className="flex items-center justify-around py-2">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = router.pathname === item.href;

                    return (
                        <button
                            key={item.href}
                            onClick={() => router.push(item.href)}
                            className={`flex flex-col items-center space-y-1 p-2 rounded-lg transition-colors ${isActive ? 'text-indigo-400' : 'text-slate-400'
                                }`}
                        >
                            <Icon className="w-5 h-5" />
                            <span className="text-xs">{item.label}</span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}