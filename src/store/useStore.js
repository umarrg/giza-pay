import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useStore = create(
    persist(
        (set, get) => ({
            user: {
                id: '1',
                name: 'John Doe',
                email: 'john@example.com',
                phone: '+2348012345678',
                avatar: '/api/placeholder/150/150',
                kycLevel: 3,
                isPremium: true,
                createdAt: '2024-01-15',
            },

            // Wallet Balances
            wallets: {
                naira: {
                    balance: 250000,
                    accountNumber: '0123456789',
                    bankName: 'GizoPay Bank',
                },
                dollar: {
                    balance: 1500,
                    accountNumber: '9876543210',
                    routingNumber: '021000021',
                },
                crypto: {
                    BTC: 0.0125,
                    ETH: 0.85,
                    USDT: 500,
                    BNB: 2.5,
                },
            },

            // Cards
            cards: [
                {
                    id: '1',
                    type: 'naira',
                    category: 'virtual',
                    cardNumber: '**** **** **** 4521',
                    cardHolder: 'JOHN DOE',
                    expiryDate: '12/26',
                    cvv: '***',
                    balance: 150000,
                    isActive: true,
                    isLocked: false,
                    color: 'bg-gradient-to-br from-slate-800 to-slate-900',
                    logo: 'verve',
                },
                {
                    id: '2',
                    type: 'dollar',
                    category: 'virtual',
                    cardNumber: '**** **** **** 7823',
                    cardHolder: 'JOHN DOE',
                    expiryDate: '08/27',
                    cvv: '***',
                    balance: 750,
                    isActive: true,
                    isLocked: false,
                    color: 'bg-gradient-to-br from-blue-900 to-indigo-900',
                    logo: 'visa',
                },
            ],

            // Transactions
            transactions: [
                {
                    id: 'TXN001',
                    type: 'credit',
                    category: 'transfer',
                    amount: 50000,
                    currency: 'NGN',
                    description: 'Salary Payment - Tech Corp',
                    from: 'Tech Corp Ltd',
                    to: 'John Doe',
                    status: 'completed',
                    date: '2024-03-18T10:30:00Z',
                    reference: 'REF-2024-001',
                },
                {
                    id: 'TXN002',
                    type: 'debit',
                    category: 'bills',
                    amount: 15000,
                    currency: 'NGN',
                    description: 'Electricity Bill Payment',
                    from: 'John Doe',
                    to: 'EKEDC',
                    status: 'completed',
                    date: '2024-03-17T14:20:00Z',
                    reference: 'REF-2024-002',
                },
                {
                    id: 'TXN003',
                    type: 'credit',
                    category: 'crypto',
                    amount: 0.001,
                    currency: 'BTC',
                    description: 'Bitcoin Received',
                    from: 'External Wallet',
                    to: 'John Doe',
                    status: 'completed',
                    date: '2024-03-16T09:15:00Z',
                    reference: 'REF-2024-003',
                },
            ],

            // Beneficiaries
            beneficiaries: [
                {
                    id: '1',
                    name: 'Jane Smith',
                    accountNumber: '0987654321',
                    bankName: 'First Bank',
                    type: 'local',
                },
                {
                    id: '2',
                    name: 'Mike Johnson',
                    accountNumber: '1234567890',
                    bankName: 'GTBank',
                    type: 'local',
                },
            ],

            // Exchange Rates
            exchangeRates: {
                USD_NGN: 1520,
                EUR_NGN: 1650,
                GBP_NGN: 1920,
                BTC_USD: 65000,
                ETH_USD: 3200,
            },

            // Actions
            updateUser: (userData) => set((state) => ({
                user: { ...state.user, ...userData }
            })),

            updateWallet: (walletType, data) => set((state) => ({
                wallets: {
                    ...state.wallets,
                    [walletType]: { ...state.wallets[walletType], ...data }
                }
            })),

            addTransaction: (transaction) => set((state) => ({
                transactions: [transaction, ...state.transactions]
            })),

            addCard: (card) => set((state) => ({
                cards: [...state.cards, { ...card, id: Date.now().toString() }]
            })),

            toggleCardLock: (cardId) => set((state) => ({
                cards: state.cards.map(card =>
                    card.id === cardId ? { ...card, isLocked: !card.isLocked } : card
                )
            })),

            deleteCard: (cardId) => set((state) => ({
                cards: state.cards.filter(card => card.id !== cardId)
            })),

            addBeneficiary: (beneficiary) => set((state) => ({
                beneficiaries: [...state.beneficiaries, { ...beneficiary, id: Date.now().toString() }]
            })),

            removeBeneficiary: (beneficiaryId) => set((state) => ({
                beneficiaries: state.beneficiaries.filter(b => b.id !== beneficiaryId)
            })),
        }),
        {
            name: 'GizoPay-storage',
        }
    )
);

export default useStore;