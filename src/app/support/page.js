"use client"
import { useState } from 'react';
import {
    HelpCircle,
    Search,
    MessageCircle,
    Phone,
    Mail,
    FileText,
    Video,
    ChevronDown,
    ChevronRight,
    Send,
    Clock,
    CheckCircle,
    AlertCircle,
    Star,
    ThumbsUp,
    ThumbsDown,
    Download,
    ExternalLink,
    Users,
    Shield,
    CreditCard,
    Smartphone,
    Globe,
    BookOpen
} from 'lucide-react';
import useStore from '@/store/useStore';
import Layout from '@/components/Layout';

export default function HelpSupport() {
    const { user } = useStore();
    const [activeTab, setActiveTab] = useState('faq');
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [expandedFaq, setExpandedFaq] = useState(null);
    const [showContactForm, setShowContactForm] = useState(false);

    const [supportTicket, setSupportTicket] = useState({
        subject: '',
        category: 'general',
        priority: 'medium',
        message: ''
    });

    const categories = [
        { id: 'all', name: 'All Topics', icon: HelpCircle, count: 24 },
        { id: 'account', name: 'Account & Profile', icon: Users, count: 8 },
        { id: 'transactions', name: 'Transactions', icon: CreditCard, count: 6 },
        { id: 'security', name: 'Security', icon: Shield, count: 5 },
        { id: 'mobile', name: 'Mobile App', icon: Smartphone, count: 3 },
        { id: 'general', name: 'General', icon: Globe, count: 2 }
    ];

    const faqs = [
        {
            id: 1,
            question: 'How do I send money to another GizoPay user?',
            answer: 'To send money to another GizoPay user, go to the Send Money section, select "GizoPay Wallet" as the transfer type, enter the recipient\'s email or username, specify the amount, and confirm the transaction.',
            category: 'transactions',
            helpful: 45,
            notHelpful: 2
        },
        {
            id: 2,
            question: 'How can I reset my password?',
            answer: 'You can reset your password by clicking "Forgot Password" on the login page, entering your email address, and following the instructions sent to your email.',
            category: 'account',
            helpful: 38,
            notHelpful: 1
        },
        {
            id: 3,
            question: 'What are the transaction limits?',
            answer: 'Daily transaction limits vary by account tier: Basic (₦100,000), Premium (₦500,000), and Business (₦2,000,000). You can upgrade your account to increase limits.',
            category: 'transactions',
            helpful: 52,
            notHelpful: 5
        },
        {
            id: 4,
            question: 'Is my money safe with GizoPay?',
            answer: 'Yes, GizoPay uses bank-level security encryption, two-factor authentication, and is regulated by the CBN. Your funds are protected and insured.',
            category: 'security',
            helpful: 67,
            notHelpful: 0
        },
        {
            id: 5,
            question: 'How do I enable two-factor authentication?',
            answer: 'Go to Security Settings, click on "Two-Factor Authentication," scan the QR code with your authenticator app, and enter the verification code.',
            category: 'security',
            helpful: 29,
            notHelpful: 3
        },
        {
            id: 6,
            question: 'Can I use GizoPay without internet?',
            answer: 'GizoPay requires an internet connection for most features. However, you can use USSD codes (*737#) for basic transactions when offline.',
            category: 'mobile',
            helpful: 21,
            notHelpful: 8
        }
    ];

    const supportChannels = [
        {
            id: 'chat',
            name: 'Live Chat',
            description: 'Chat with our support team',
            icon: MessageCircle,
            availability: '24/7',
            responseTime: 'Instant',
            color: 'text-green-400'
        },
        {
            id: 'phone',
            name: 'Phone Support',
            description: 'Call us for immediate help',
            icon: Phone,
            availability: '9 AM - 6 PM',
            responseTime: 'Immediate',
            color: 'text-blue-400',
            number: '+234 700 GizoPay'
        },
        {
            id: 'email',
            name: 'Email Support',
            description: 'Send us a detailed message',
            icon: Mail,
            availability: '24/7',
            responseTime: '2-4 hours',
            color: 'text-purple-400',
            email: 'support@GizoPay.com'
        }
    ];

    const tutorials = [
        {
            id: 1,
            title: 'Getting Started with GizoPay',
            description: 'Learn the basics of using your GizoPay account',
            type: 'video',
            duration: '5 min',
            views: '2.1k'
        },
        {
            id: 2,
            title: 'How to Send Money',
            description: 'Step-by-step guide to sending money',
            type: 'video',
            duration: '3 min',
            views: '1.8k'
        },
        {
            id: 3,
            title: 'Setting Up Security Features',
            description: 'Secure your account with 2FA and biometrics',
            type: 'article',
            readTime: '4 min',
            views: '1.2k'
        },
        {
            id: 4,
            title: 'Managing Your Cards',
            description: 'Add, remove, and manage your payment cards',
            type: 'video',
            duration: '4 min',
            views: '956'
        }
    ];

    const myTickets = [
        {
            id: 'TK-001',
            subject: 'Transaction not reflecting in my account',
            category: 'Transactions',
            status: 'open',
            priority: 'high',
            created: '2024-01-15',
            updated: '2024-01-15',
            responses: 2
        },
        {
            id: 'TK-002',
            subject: 'Unable to add new card',
            category: 'Account',
            status: 'resolved',
            priority: 'medium',
            created: '2024-01-12',
            updated: '2024-01-13',
            responses: 4
        },
        {
            id: 'TK-003',
            subject: 'Question about fees',
            category: 'General',
            status: 'closed',
            priority: 'low',
            created: '2024-01-10',
            updated: '2024-01-10',
            responses: 1
        }
    ];

    const filteredFaqs = faqs.filter(faq => {
        const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
            faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    const handleSubmitTicket = (e) => {
        e.preventDefault();
        // Handle ticket submission
        alert('Support ticket submitted successfully! We\'ll get back to you soon.');
        setSupportTicket({ subject: '', category: 'general', priority: 'medium', message: '' });
        setShowContactForm(false);
    };

    const toggleFaq = (id) => {
        setExpandedFaq(expandedFaq === id ? null : id);
    };

    const tabs = [
        { id: 'faq', name: 'FAQ', icon: HelpCircle },
        { id: 'contact', name: 'Contact Us', icon: MessageCircle },
        { id: 'tutorials', name: 'Tutorials', icon: Video },
        { id: 'tickets', name: 'My Tickets', icon: FileText }
    ];

    const getStatusColor = (status) => {
        switch (status) {
            case 'open': return 'text-yellow-400 bg-yellow-500/10';
            case 'resolved': return 'text-green-400 bg-green-500/10';
            case 'closed': return 'text-slate-400 bg-slate-500/10';
            default: return 'text-slate-400 bg-slate-500/10';
        }
    };

    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'high': return 'text-red-400 bg-red-500/10';
            case 'medium': return 'text-yellow-400 bg-yellow-500/10';
            case 'low': return 'text-green-400 bg-green-500/10';
            default: return 'text-slate-400 bg-slate-500/10';
        }
    };

    return (
        <Layout>
            <div className="p-6 space-y-6">
                {/* Header */}
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-white mb-2">Help & Support</h1>
                    <p className="text-slate-400">Get help and find answers to your questions</p>
                </div>

                {/* Search Bar */}
                <div className="max-w-2xl mx-auto">
                    <div className="relative">
                        <Search className="absolute left-4 top-4 w-5 h-5 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search for help articles, FAQs, or tutorials..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-12 pr-4 py-4 text-white placeholder-slate-400 focus:border-indigo-500 focus:outline-none text-lg"
                        />
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {supportChannels.map((channel) => (
                        <div key={channel.id} className="bg-slate-800 rounded-xl p-6 border border-slate-700 hover:border-slate-600 transition-colors cursor-pointer">
                            <div className="flex items-center space-x-3 mb-4">
                                <div className={`p-3 bg-slate-700 rounded-lg`}>
                                    <channel.icon className={`w-6 h-6 ${channel.color}`} />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-white">{channel.name}</h3>
                                    <p className="text-sm text-slate-400">{channel.description}</p>
                                </div>
                            </div>
                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-slate-400">Available:</span>
                                    <span className="text-white">{channel.availability}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-400">Response:</span>
                                    <span className="text-white">{channel.responseTime}</span>
                                </div>
                                {channel.number && (
                                    <div className="flex justify-between">
                                        <span className="text-slate-400">Phone:</span>
                                        <span className="text-white">{channel.number}</span>
                                    </div>
                                )}
                                {channel.email && (
                                    <div className="flex justify-between">
                                        <span className="text-slate-400">Email:</span>
                                        <span className="text-white">{channel.email}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Tabs */}
                <div className="flex space-x-1 bg-slate-800 rounded-lg p-1 overflow-x-auto">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${activeTab === tab.id
                                ? 'bg-indigo-500 text-white'
                                : 'text-slate-400 hover:text-white'
                                }`}
                        >
                            <tab.icon className="w-4 h-4" />
                            <span>{tab.name}</span>
                        </button>
                    ))}
                </div>

                {/* FAQ Tab */}
                {activeTab === 'faq' && (
                    <div className="space-y-6">
                        {/* Categories */}
                        <div className="flex flex-wrap gap-2">
                            {categories.map((category) => (
                                <button
                                    key={category.id}
                                    onClick={() => setSelectedCategory(category.id)}
                                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm transition-colors ${selectedCategory === category.id
                                        ? 'bg-indigo-500 text-white'
                                        : 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700'
                                        }`}
                                >
                                    <category.icon className="w-4 h-4" />
                                    <span>{category.name}</span>
                                    <span className="bg-slate-600 text-white px-2 py-1 rounded-full text-xs">
                                        {category.count}
                                    </span>
                                </button>
                            ))}
                        </div>

                        {/* FAQ List */}
                        <div className="space-y-3">
                            {filteredFaqs.map((faq) => (
                                <div key={faq.id} className="bg-slate-800 rounded-xl border border-slate-700">
                                    <button
                                        onClick={() => toggleFaq(faq.id)}
                                        className="w-full flex items-center justify-between p-6 text-left"
                                    >
                                        <h3 className="font-medium text-white pr-4">{faq.question}</h3>
                                        {expandedFaq === faq.id ? (
                                            <ChevronDown className="w-5 h-5 text-slate-400 flex-shrink-0" />
                                        ) : (
                                            <ChevronRight className="w-5 h-5 text-slate-400 flex-shrink-0" />
                                        )}
                                    </button>

                                    {expandedFaq === faq.id && (
                                        <div className="px-6 pb-6">
                                            <p className="text-slate-300 mb-4">{faq.answer}</p>
                                            <div className="flex items-center justify-between">
                                                <span className="text-sm text-slate-500">Was this helpful?</span>
                                                <div className="flex items-center space-x-4">
                                                    <button className="flex items-center space-x-1 text-green-400 hover:text-green-300 transition-colors">
                                                        <ThumbsUp className="w-4 h-4" />
                                                        <span className="text-sm">{faq.helpful}</span>
                                                    </button>
                                                    <button className="flex items-center space-x-1 text-red-400 hover:text-red-300 transition-colors">
                                                        <ThumbsDown className="w-4 h-4" />
                                                        <span className="text-sm">{faq.notHelpful}</span>
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        {filteredFaqs.length === 0 && (
                            <div className="text-center py-12">
                                <HelpCircle className="w-16 h-16 text-slate-500 mx-auto mb-4" />
                                <h3 className="text-lg font-medium text-white mb-2">No FAQs found</h3>
                                <p className="text-slate-400">Try adjusting your search terms or browse all categories</p>
                            </div>
                        )}
                    </div>
                )}

                {/* Contact Tab */}
                {activeTab === 'contact' && (
                    <div className="max-w-2xl mx-auto">
                        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                            <h3 className="text-lg font-semibold text-white mb-6">Contact Support</h3>

                            <form onSubmit={handleSubmitTicket} className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-2">Subject</label>
                                    <input
                                        type="text"
                                        required
                                        value={supportTicket.subject}
                                        onChange={(e) => setSupportTicket({ ...supportTicket, subject: e.target.value })}
                                        placeholder="Brief description of your issue"
                                        className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-slate-400 focus:border-indigo-500 focus:outline-none"
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-300 mb-2">Category</label>
                                        <select
                                            value={supportTicket.category}
                                            onChange={(e) => setSupportTicket({ ...supportTicket, category: e.target.value })}
                                            className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none"
                                        >
                                            <option value="general">General</option>
                                            <option value="account">Account & Profile</option>
                                            <option value="transactions">Transactions</option>
                                            <option value="security">Security</option>
                                            <option value="mobile">Mobile App</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-slate-300 mb-2">Priority</label>
                                        <select
                                            value={supportTicket.priority}
                                            onChange={(e) => setSupportTicket({ ...supportTicket, priority: e.target.value })}
                                            className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none"
                                        >
                                            <option value="low">Low</option>
                                            <option value="medium">Medium</option>
                                            <option value="high">High</option>
                                            <option value="urgent">Urgent</option>
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-2">Message</label>
                                    <textarea
                                        required
                                        rows={6}
                                        value={supportTicket.message}
                                        onChange={(e) => setSupportTicket({ ...supportTicket, message: e.target.value })}
                                        placeholder="Describe your issue in detail..."
                                        className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-slate-400 focus:border-indigo-500 focus:outline-none resize-none"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-3 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                                >
                                    <Send className="w-4 h-4" />
                                    <span>Submit Ticket</span>
                                </button>
                            </form>
                        </div>
                    </div>
                )}

                {/* Tutorials Tab */}
                {activeTab === 'tutorials' && (
                    <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {tutorials.map((tutorial) => (
                                <div key={tutorial.id} className="bg-slate-800 rounded-xl p-6 border border-slate-700 hover:border-slate-600 transition-colors cursor-pointer">
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="flex items-center space-x-3">
                                            <div className={`p-2 rounded-lg ${tutorial.type === 'video' ? 'bg-red-500/10 text-red-400' : 'bg-blue-500/10 text-blue-400'
                                                }`}>
                                                {tutorial.type === 'video' ? <Video className="w-5 h-5" /> : <BookOpen className="w-5 h-5" />}
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-white">{tutorial.title}</h3>
                                                <p className="text-sm text-slate-400 mt-1">{tutorial.description}</p>
                                            </div>
                                        </div>
                                        <ExternalLink className="w-4 h-4 text-slate-400" />
                                    </div>

                                    <div className="flex items-center justify-between text-sm text-slate-400">
                                        <span>
                                            {tutorial.type === 'video' ? tutorial.duration : `${tutorial.readTime} read`}
                                        </span>
                                        <span>{tutorial.views} views</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Additional Resources */}
                        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                            <h3 className="text-lg font-semibold text-white mb-4">Additional Resources</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <a href="#" className="flex items-center space-x-3 p-4 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
                                    <Download className="w-5 h-5 text-indigo-400" />
                                    <div>
                                        <h4 className="font-medium text-white">User Manual</h4>
                                        <p className="text-sm text-slate-400">Complete guide (PDF)</p>
                                    </div>
                                </a>

                                <a href="#" className="flex items-center space-x-3 p-4 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
                                    <ExternalLink className="w-5 h-5 text-green-400" />
                                    <div>
                                        <h4 className="font-medium text-white">Community Forum</h4>
                                        <p className="text-sm text-slate-400">Join discussions</p>
                                    </div>
                                </a>
                            </div>
                        </div>
                    </div>
                )}

                {/* My Tickets Tab */}
                {activeTab === 'tickets' && (
                    <div className="space-y-6">
                        <div className="flex justify-between items-center">
                            <h3 className="text-lg font-semibold text-white">My Support Tickets</h3>
                            <button
                                onClick={() => setShowContactForm(true)}
                                className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg transition-colors"
                            >
                                New Ticket
                            </button>
                        </div>

                        <div className="space-y-4">
                            {myTickets.map((ticket) => (
                                <div key={ticket.id} className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                                    <div className="flex items-start justify-between mb-4">
                                        <div>
                                            <div className="flex items-center space-x-3 mb-2">
                                                <h3 className="font-semibold text-white">{ticket.subject}</h3>
                                                <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(ticket.status)}`}>
                                                    {ticket.status}
                                                </span>
                                                <span className={`px-2 py-1 text-xs rounded-full ${getPriorityColor(ticket.priority)}`}>
                                                    {ticket.priority}
                                                </span>
                                            </div>
                                            <p className="text-sm text-slate-400">Ticket ID: {ticket.id} • {ticket.category}</p>
                                        </div>
                                        <button className="text-indigo-400 hover:text-indigo-300 transition-colors">
                                            View Details
                                        </button>
                                    </div>

                                    <div className="flex items-center justify-between text-sm text-slate-400">
                                        <div className="flex items-center space-x-4">
                                            <span>Created: {ticket.created}</span>
                                            <span>Updated: {ticket.updated}</span>
                                        </div>
                                        <div className="flex items-center space-x-1">
                                            <MessageCircle className="w-4 h-4" />
                                            <span>{ticket.responses} responses</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {myTickets.length === 0 && (
                            <div className="text-center py-12">
                                <FileText className="w-16 h-16 text-slate-500 mx-auto mb-4" />
                                <h3 className="text-lg font-medium text-white mb-2">No support tickets</h3>
                                <p className="text-slate-400 mb-4">You haven't created any support tickets yet</p>
                                <button
                                    onClick={() => setShowContactForm(true)}
                                    className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg transition-colors"
                                >
                                    Create Your First Ticket
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </Layout>
    );
}