import useStore from '@/store/useStore';
import { Bell, Search, Menu, Globe, Sun, Moon } from 'lucide-react';

export default function Header({ toggleSidebar }) {
    const user = useStore((state) => state.user);

    return (
        <header className=" top-0 right-0 left-0 lg:left-64 bg-slate-900/80 backdrop-blur-xl border-b border-slate-800 z-30">
            <div className="flex items-center justify-between p-4">
                <div className="flex items-center space-x-4">
                    <button
                        onClick={toggleSidebar}
                        className="lg:hidden p-2 rounded-lg hover:bg-slate-800"
                    >
                        <Menu className="w-5 h-5 text-slate-400" />
                    </button>

                    <div className="hidden md:flex items-center space-x-2 bg-slate-800 rounded-lg px-3 py-2 w-96">
                        <Search className="w-4 h-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search transactions, cards, or features..."
                            className="bg-transparent text-sm text-white placeholder-slate-500 outline-none flex-1"
                        />
                    </div>
                </div>

                <div className="flex items-center space-x-4">
                    <button className="p-2 rounded-lg hover:bg-slate-800 relative">
                        <Globe className="w-5 h-5 text-slate-400" />
                    </button>

                    <button className="p-2 rounded-lg hover:bg-slate-800 relative">
                        <Bell className="w-5 h-5 text-slate-400" />
                        <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                    </button>

                    <div className="flex items-center space-x-3 pl-4 border-l border-slate-800">
                        <div className="text-right hidden md:block">
                            <p className="text-sm font-medium text-white">{user?.name}</p>
                            <p className="text-xs text-slate-400">Premium Account</p>
                        </div>
                        <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center">
                            <span className="text-white font-semibold text-sm">
                                {user?.name?.split(' ').map(n => n[0]).join('')}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
