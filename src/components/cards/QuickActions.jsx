import {
    Send,
    Smartphone,
    Wifi,
    Zap,
    Tv,
    ShoppingBag,
    GraduationCap,
    Car,
    Heart,
    Home,
    Globe,
    Plane
} from 'lucide-react';

export default function QuickActions() {
    const actions = [
        { icon: Send, label: 'Transfer', color: 'from-indigo-500 to-purple-600' },
        { icon: Smartphone, label: 'Airtime', color: 'from-blue-500 to-cyan-600' },
        { icon: Wifi, label: 'Data', color: 'from-green-500 to-emerald-600' },
        { icon: Zap, label: 'Electricity', color: 'from-yellow-500 to-orange-600' },
        { icon: Tv, label: 'Cable TV', color: 'from-purple-500 to-pink-600' },
        { icon: Globe, label: 'Internet', color: 'from-red-500 to-rose-600' },
        { icon: GraduationCap, label: 'Education', color: 'from-teal-500 to-cyan-600' },
        { icon: Car, label: 'Transport', color: 'from-slate-500 to-gray-600' },
        { icon: Heart, label: 'Health', color: 'from-pink-500 to-red-600' },
        { icon: Home, label: 'Rent', color: 'from-amber-500 to-yellow-600' },
        { icon: ShoppingBag, label: 'Shopping', color: 'from-violet-500 to-purple-600' },
        { icon: Plane, label: 'Travel', color: 'from-blue-500 to-indigo-600' }
    ];

    return (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-white">Quick Actions</h2>
                <button className="text-sm text-indigo-400 hover:text-indigo-300">View all</button>
            </div>

            <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-4">
                {actions.map((action, idx) => (
                    <button
                        key={idx}
                        className="flex flex-col items-center space-y-2 p-3 rounded-xl hover:bg-slate-800 transition-all group"
                    >
                        <div className={`p-3 rounded-xl bg-gradient-to-br ${action.color} group-hover:scale-110 transition-transform`}>
                            <action.icon className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-xs text-slate-400 group-hover:text-white">{action.label}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}
