import { PieChart, TrendingDown, Calendar } from 'lucide-react';

export default function SpendingAnalytics() {
    const categories = [
        { name: 'Bills & Utilities', amount: 45000, percentage: 35, color: 'bg-indigo-500' },
        { name: 'Transfer', amount: 30000, percentage: 23, color: 'bg-purple-500' },
        { name: 'Shopping', amount: 25000, percentage: 19, color: 'bg-pink-500' },
        { name: 'Transport', amount: 15000, percentage: 12, color: 'bg-blue-500' },
        { name: 'Others', amount: 14000, percentage: 11, color: 'bg-slate-500' }
    ];

    const totalSpent = categories.reduce((sum, cat) => sum + cat.amount, 0);

    return (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-white">Spending Analytics</h2>
                <div className="flex items-center space-x-2 text-sm text-slate-400">
                    <Calendar className="w-4 h-4" />
                    <span>This Month</span>
                </div>
            </div>

            <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                    <p className="text-slate-400 text-sm">Total Spent</p>
                    <div className="flex items-center space-x-1 text-red-400 text-sm">
                        <TrendingDown className="w-3 h-3" />
                        <span>-5.3%</span>
                    </div>
                </div>
                <p className="text-2xl font-bold text-white">₦{totalSpent.toLocaleString()}</p>
            </div>

            <div className="space-y-3">
                {categories.map((category) => (
                    <div key={category.name}>
                        <div className="flex items-center justify-between mb-1">
                            <div className="flex items-center space-x-2">
                                <div className={`w-3 h-3 rounded-full ${category.color}`} />
                                <span className="text-sm text-slate-300">{category.name}</span>
                            </div>
                            <span className="text-sm font-medium text-white">₦{category.amount.toLocaleString()}</span>
                        </div>
                        <div className="w-full bg-slate-800 rounded-full h-2">
                            <div
                                className={`h-2 rounded-full ${category.color}`}
                                style={{ width: `${category.percentage}%` }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}