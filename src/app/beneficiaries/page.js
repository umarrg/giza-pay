"use client"
import { useState } from 'react';
import {
    Users,
    Plus,
    Search,
    MoreHorizontal,
    Edit,
    Trash2,
    Send,
    Star,
    Building,
    CreditCard,
    Wallet,
    User,
    Mail,
    Phone,
    Check,
    X
} from 'lucide-react';
import useStore from '@/store/useStore';
import Layout from '@/components/Layout';

export default function Beneficiaries() {
    const { user } = useStore();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [showAddModal, setShowAddModal] = useState(false);
    const [editingBeneficiary, setEditingBeneficiary] = useState(null);

    const [beneficiaries, setBeneficiaries] = useState([
        {
            id: 1,
            name: 'Sarah Johnson',
            email: 'sarah.johnson@email.com',
            phone: '+234 801 234 5678',
            accountNumber: '0123456789',
            bankName: 'First Bank Nigeria',
            type: 'bank',
            favorite: true,
            lastTransactionDate: '2024-01-15',
            totalSent: 250000,
            avatar: 'SJ'
        },
        {
            id: 2,
            name: 'Michael Chen',
            email: 'michael.chen@email.com',
            phone: '+234 802 345 6789',
            walletAddress: 'GizoPay@michael.chen',
            type: 'wallet',
            favorite: true,
            lastTransactionDate: '2024-01-12',
            totalSent: 180000,
            avatar: 'MC'
        },
        {
            id: 3,
            name: 'Emma Davis',
            email: 'emma.davis@email.com',
            phone: '+234 803 456 7890',
            cardNumber: '**** **** **** 1234',
            type: 'card',
            favorite: false,
            lastTransactionDate: '2024-01-10',
            totalSent: 75000,
            avatar: 'ED'
        },
        {
            id: 4,
            name: 'James Wilson',
            email: 'james.wilson@email.com',
            phone: '+234 804 567 8901',
            accountNumber: '9876543210',
            bankName: 'GTBank',
            type: 'bank',
            favorite: false,
            lastTransactionDate: '2024-01-08',
            totalSent: 320000,
            avatar: 'JW'
        },
        {
            id: 5,
            name: 'Lisa Anderson',
            email: 'lisa.anderson@email.com',
            phone: '+234 805 678 9012',
            walletAddress: 'GizoPay@lisa.anderson',
            type: 'wallet',
            favorite: true,
            lastTransactionDate: '2024-01-05',
            totalSent: 150000,
            avatar: 'LA'
        }
    ]);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        type: 'bank',
        accountNumber: '',
        bankName: '',
        walletAddress: '',
        cardNumber: ''
    });

    const categories = [
        { id: 'all', name: 'All', count: beneficiaries.length },
        { id: 'favorites', name: 'Favorites', count: beneficiaries.filter(b => b.favorite).length },
        { id: 'bank', name: 'Bank Transfer', count: beneficiaries.filter(b => b.type === 'bank').length },
        { id: 'wallet', name: 'GizoPay Wallet', count: beneficiaries.filter(b => b.type === 'wallet').length },
        { id: 'card', name: 'Debit Card', count: beneficiaries.filter(b => b.type === 'card').length }
    ];

    const filteredBeneficiaries = beneficiaries.filter(beneficiary => {
        const matchesSearch = beneficiary.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            beneficiary.email.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesCategory = selectedCategory === 'all' ||
            (selectedCategory === 'favorites' && beneficiary.favorite) ||
            beneficiary.type === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    const handleAddBeneficiary = () => {
        const newBeneficiary = {
            id: Date.now(),
            ...formData,
            favorite: false,
            lastTransactionDate: new Date().toISOString().split('T')[0],
            totalSent: 0,
            avatar: formData.name.split(' ').map(n => n[0]).join('').toUpperCase()
        };

        setBeneficiaries([...beneficiaries, newBeneficiary]);
        setShowAddModal(false);
        resetForm();
    };

    const handleEditBeneficiary = (beneficiary) => {
        setEditingBeneficiary(beneficiary);
        setFormData(beneficiary);
        setShowAddModal(true);
    };

    const handleUpdateBeneficiary = () => {
        setBeneficiaries(beneficiaries.map(b =>
            b.id === editingBeneficiary.id ? { ...formData, id: editingBeneficiary.id } : b
        ));
        setShowAddModal(false);
        setEditingBeneficiary(null);
        resetForm();
    };

    const handleDeleteBeneficiary = (id) => {
        setBeneficiaries(beneficiaries.filter(b => b.id !== id));
    };

    const toggleFavorite = (id) => {
        setBeneficiaries(beneficiaries.map(b =>
            b.id === id ? { ...b, favorite: !b.favorite } : b
        ));
    };

    const resetForm = () => {
        setFormData({
            name: '',
            email: '',
            phone: '',
            type: 'bank',
            accountNumber: '',
            bankName: '',
            walletAddress: '',
            cardNumber: ''
        });
    };

    const getTypeIcon = (type) => {
        switch (type) {
            case 'bank': return Building;
            case 'wallet': return Wallet;
            case 'card': return CreditCard;
            default: return User;
        }
    };

    const getTypeColor = (type) => {
        switch (type) {
            case 'bank': return 'text-blue-400 bg-blue-500/10';
            case 'wallet': return 'text-indigo-400 bg-indigo-500/10';
            case 'card': return 'text-green-400 bg-green-500/10';
            default: return 'text-slate-400 bg-slate-500/10';
        }
    };

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-NG', {
            style: 'currency',
            currency: 'NGN'
        }).format(amount);
    };

    return (
        <Layout>
            <div className="p-6 space-y-6">
                {/* Header */}
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold text-white">Beneficiaries</h1>
                        <p className="text-slate-400">Manage your saved recipients</p>
                    </div>
                    <button
                        onClick={() => setShowAddModal(true)}
                        className="flex items-center space-x-2 px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg transition-colors"
                    >
                        <Plus className="w-4 h-4" />
                        <span>Add Beneficiary</span>
                    </button>
                </div>

                {/* Search and Filter */}
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search beneficiaries..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-4 py-3 text-white placeholder-slate-400 focus:border-indigo-500 focus:outline-none"
                        />
                    </div>
                    <div className="flex space-x-2 overflow-x-auto">
                        {categories.map((category) => (
                            <button
                                key={category.id}
                                onClick={() => setSelectedCategory(category.id)}
                                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${selectedCategory === category.id
                                    ? 'bg-indigo-500 text-white'
                                    : 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700'
                                    }`}
                            >
                                {category.name} ({category.count})
                            </button>
                        ))}
                    </div>
                </div>

                {/* Beneficiaries Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredBeneficiaries.map((beneficiary) => {
                        const TypeIcon = getTypeIcon(beneficiary.type);
                        return (
                            <div key={beneficiary.id} className="bg-slate-800 rounded-xl p-6 border border-slate-700 hover:border-slate-600 transition-colors">
                                <div className="flex items-start justify-between mb-4">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-12 h-12 bg-indigo-500 rounded-xl flex items-center justify-center">
                                            <span className="text-white font-medium">{beneficiary.avatar}</span>
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-white">{beneficiary.name}</h3>
                                            <p className="text-sm text-slate-400">{beneficiary.email}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-1">
                                        <button
                                            onClick={() => toggleFavorite(beneficiary.id)}
                                            className={`p-1 rounded transition-colors ${beneficiary.favorite ? 'text-yellow-400 hover:text-yellow-500' : 'text-slate-500 hover:text-slate-400'
                                                }`}
                                        >
                                            <Star className={`w-4 h-4 ${beneficiary.favorite ? 'fill-current' : ''}`} />
                                        </button>
                                        <div className="relative group">
                                            <button className="p-1 text-slate-400 hover:text-white transition-colors">
                                                <MoreHorizontal className="w-4 h-4" />
                                            </button>
                                            <div className="absolute right-0 top-8 bg-slate-700 border border-slate-600 rounded-lg py-1 px-1 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                                                <button
                                                    onClick={() => handleEditBeneficiary(beneficiary)}
                                                    className="flex items-center space-x-2 px-3 py-2 text-sm text-white hover:bg-slate-600 rounded"
                                                >
                                                    <Edit className="w-3 h-3" />
                                                    <span>Edit</span>
                                                </button>
                                                <button
                                                    onClick={() => handleDeleteBeneficiary(beneficiary.id)}
                                                    className="flex items-center space-x-2 px-3 py-2 text-sm text-red-400 hover:bg-slate-600 rounded"
                                                >
                                                    <Trash2 className="w-3 h-3" />
                                                    <span>Delete</span>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex items-center space-x-2">
                                        <div className={`p-1 rounded ${getTypeColor(beneficiary.type)}`}>
                                            <TypeIcon className="w-3 h-3" />
                                        </div>
                                        <span className="text-xs text-slate-400 uppercase font-medium">
                                            {beneficiary.type === 'bank' ? 'Bank Transfer' :
                                                beneficiary.type === 'wallet' ? 'GizoPay' :
                                                    'Debit Card'}
                                        </span>
                                    </div>

                                    <div className="text-sm text-slate-400">
                                        {beneficiary.type === 'bank' && (
                                            <p>{beneficiary.bankName} • {beneficiary.accountNumber}</p>
                                        )}
                                        {beneficiary.type === 'wallet' && (
                                            <p>{beneficiary.walletAddress}</p>
                                        )}
                                        {beneficiary.type === 'card' && (
                                            <p>Card ending in {beneficiary.cardNumber}</p>
                                        )}
                                    </div>

                                    <div className="flex justify-between text-xs">
                                        <span className="text-slate-500">Total sent</span>
                                        <span className="text-slate-300">{formatCurrency(beneficiary.totalSent)}</span>
                                    </div>
                                    <div className="flex justify-between text-xs">
                                        <span className="text-slate-500">Last transaction</span>
                                        <span className="text-slate-300">{beneficiary.lastTransactionDate}</span>
                                    </div>
                                </div>

                                <button className="w-full mt-4 bg-indigo-500 hover:bg-indigo-600 text-white py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center space-x-2">
                                    <Send className="w-4 h-4" />
                                    <span>Send Money</span>
                                </button>
                            </div>
                        );
                    })}
                </div>

                {filteredBeneficiaries.length === 0 && (
                    <div className="text-center py-12">
                        <Users className="w-16 h-16 text-slate-500 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-white mb-2">No beneficiaries found</h3>
                        <p className="text-slate-400 mb-4">
                            {searchTerm ? 'Try adjusting your search terms' : 'Add your first beneficiary to get started'}
                        </p>
                        <button
                            onClick={() => setShowAddModal(true)}
                            className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg transition-colors"
                        >
                            Add Beneficiary
                        </button>
                    </div>
                )}

                {/* Add/Edit Modal */}
                {showAddModal && (
                    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                        <div className="bg-slate-800 rounded-xl p-6 max-w-md w-full border border-slate-700 max-h-[90vh] overflow-y-auto">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-xl font-semibold text-white">
                                    {editingBeneficiary ? 'Edit Beneficiary' : 'Add New Beneficiary'}
                                </h3>
                                <button
                                    onClick={() => {
                                        setShowAddModal(false);
                                        setEditingBeneficiary(null);
                                        resetForm();
                                    }}
                                    className="p-1 text-slate-400 hover:text-white transition-colors"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <form onSubmit={(e) => {
                                e.preventDefault();
                                editingBeneficiary ? handleUpdateBeneficiary() : handleAddBeneficiary();
                            }} className="space-y-4">
                                {/* Basic Info */}
                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-2">Full Name</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
                                    <input
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-2">Phone Number</label>
                                    <input
                                        type="tel"
                                        required
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none"
                                    />
                                </div>

                                {/* Transfer Type */}
                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-2">Transfer Type</label>
                                    <select
                                        value={formData.type}
                                        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                        className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none"
                                    >
                                        <option value="bank">Bank Transfer</option>
                                        <option value="wallet">GizoPay Wallet</option>
                                        <option value="card">Debit Card</option>
                                    </select>
                                </div>

                                {/* Dynamic Fields Based on Type */}
                                {formData.type === 'bank' && (
                                    <>
                                        <div>
                                            <label className="block text-sm font-medium text-slate-300 mb-2">Bank Name</label>
                                            <input
                                                type="text"
                                                required
                                                value={formData.bankName}
                                                onChange={(e) => setFormData({ ...formData, bankName: e.target.value })}
                                                className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-slate-300 mb-2">Account Number</label>
                                            <input
                                                type="text"
                                                required
                                                value={formData.accountNumber}
                                                onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })}
                                                className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none"
                                            />
                                        </div>
                                    </>
                                )}

                                {formData.type === 'wallet' && (
                                    <div>
                                        <label className="block text-sm font-medium text-slate-300 mb-2">Wallet Address</label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.walletAddress}
                                            onChange={(e) => setFormData({ ...formData, walletAddress: e.target.value })}
                                            placeholder="GizoPay@username"
                                            className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none"
                                        />
                                    </div>
                                )}

                                {formData.type === 'card' && (
                                    <div>
                                        <label className="block text-sm font-medium text-slate-300 mb-2">Card Number</label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.cardNumber}
                                            onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                                            placeholder="**** **** **** 1234"
                                            className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none"
                                        />
                                    </div>
                                )}

                                <div className="flex space-x-3 pt-4">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setShowAddModal(false);
                                            setEditingBeneficiary(null);
                                            resetForm();
                                        }}
                                        className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-lg font-medium transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="flex-1 bg-indigo-500 hover:bg-indigo-600 text-white py-3 rounded-lg font-medium transition-colors"
                                    >
                                        {editingBeneficiary ? 'Update' : 'Add'} Beneficiary
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </Layout>
    );
}