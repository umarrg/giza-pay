import { ArrowUpRight, ArrowDownLeft, Bitcoin, DollarSign, ShoppingBag, Zap } from 'lucide-react';

export default function TransactionList({ transactions }) {
    const getIcon = (category) => {
        const icons = {
            transfer: ArrowUpRight,
            receive: ArrowDownLeft,
            crypto: Bitcoin,
            exchange: DollarSign,
            shopping: ShoppingBag,
            bills: Zap
        };
        return icons[category] || ArrowUpRight;
    };

    const getIconColor = (type) => {
        return type === 'credit' ? 'text-green-400' : 'text-red-400';
    };

    return (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-white">Recent Transactions</h2>
                <button className="text-sm text-indigo-400 hover:text-indigo-300">View all</button>
            </div>

            <div className="space-y-3">
                {transactions.map((transaction) => {
                    const Icon = getIcon(transaction.category);
                    return (
                        <div key={transaction.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-800 transition-colors">
                            <div className="flex items-center space-x-3">
                                <div className={`p-2 rounded-lg bg-slate-800 ${getIconColor(transaction.type)}`}>
                                    <Icon className="w-4 h-4" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-white">{transaction.description}</p>
                                    <p className="text-xs text-slate-400">
                                        {new Date(transaction.date).toLocaleDateString()} • {transaction.reference}
                                    </p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p
                                    className={`text-sm font-semibold ${transaction.type === 'credit' ? 'text-green-400' : 'text-red-400'
                                        }`}
                                >
                                    {transaction.type === 'credit' ? '+' : '-'}
                                    {transaction.currency === 'NGN'
                                        ? '₦'
                                        : transaction.currency === 'USD'
                                            ? '$'
                                            : ''}
                                    {transaction.amount.toLocaleString()}
                                    {transaction.currency === 'BTC' ? ' BTC' : ''}
                                </p>

                                <p className="text-xs text-slate-500">{transaction.status}</p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}