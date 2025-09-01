import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import useStore from '../store/useStore';
import {
    Home,
    CreditCard,
    Send,
    Receipt,
    TrendingUp,
    Users,
    Settings,
    HelpCircle,
    LogOut,
    Wallet,
    Bitcoin,
    DollarSign,
    Zap,
    PieChart,
    Shield,
    Gift,
    Bell,
    ChevronDown,
    X
} from 'lucide-react';

export default function Sidebar({ isOpen, setIsOpen }) {
    const router = useRouter();
    const user = useStore((state) => state.user);
    const [expandedMenu, setExpandedMenu] = useState(null);

    const menuItems = [
        {
            title: 'Main',
            items: [
                { icon: Home, label: 'Dashboard', href: '/' },
                { icon: Wallet, label: 'Wallets', href: '/wallets' },
                { icon: CreditCard, label: 'Cards', href: '/cards' },
            ]
        },
        {
            title: 'Transactions',
            items: [
                { icon: Send, label: 'Send Money', href: '/send' },
                { icon: Receipt, label: 'Receive', href: '/receive' },
                { icon: DollarSign, label: 'Exchange', href: '/exchange' },
                { icon: Bitcoin, label: 'Crypto', href: '/crypto' },
                { icon: Zap, label: 'Pay Bills', href: '/bills' },
            ]
        },

        {
            title: 'Account',
            items: [
                { icon: Users, label: 'Beneficiaries', href: '/beneficiaries' },
                { icon: Bell, label: 'Notifications', href: '/notifications' },
                { icon: Shield, label: 'Security', href: '/security' },
                { icon: Settings, label: 'Settings', href: '/settings' },
                { icon: Gift, label: 'Rewards', href: '/rewards' },
                { icon: HelpCircle, label: 'Help & Support', href: '/support' },
            ]
        },
    ];

    return (
        <>
            {/* Mobile Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside className={`
        fixed top-0 left-0 h-full w-64 bg-slate-900 border-r border-slate-800
        transform transition-transform duration-300 z-50
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
                <div className="flex flex-col h-full">
                    {/* Logo */}
                    <div className="p-6 border-b border-slate-800">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                                    <Wallet className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-xl font-bold text-white">GizoPay</h1>
                                    <p className="text-xs text-slate-400">Digital Banking</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="lg:hidden p-1 rounded-lg hover:bg-slate-800"
                            >
                                <X className="w-5 h-5 text-slate-400" />
                            </button>
                        </div>
                    </div>



                    {/* Navigation */}
                    <nav className="flex-1 overflow-y-auto p-4">
                        {menuItems.map((section, idx) => (
                            <div key={idx} className="mb-6">
                                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                                    {section.title}
                                </h3>
                                <div className="space-y-1">
                                    {section.items.map((item, itemIdx) => {
                                        const isActive = router.pathname === item.href;
                                        const Icon = item.icon;

                                        return (
                                            <Link key={itemIdx} href={item.href}>
                                                <div className={`
                          flex items-center space-x-3 px-3 py-2.5 rounded-lg
                          transition-all duration-200
                          ${isActive
                                                        ? 'bg-indigo-500/10 text-indigo-400 border-l-2 border-indigo-400'
                                                        : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                                                    }
                        `}>
                                                    <Icon className="w-5 h-5" />
                                                    <span className="text-sm font-medium">{item.label}</span>
                                                </div>
                                            </Link>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}
                    </nav>

                    {/* Logout */}
                    <div className="p-4 border-t border-slate-800">
                        <button className="flex items-center space-x-3 px-3 py-2.5 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-all duration-200 w-full">
                            <LogOut className="w-5 h-5" />
                            <span className="text-sm font-medium">Logout</span>
                        </button>
                    </div>
                </div>
            </aside>
        </>
    );
}