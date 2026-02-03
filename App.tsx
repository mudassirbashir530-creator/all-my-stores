import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Package, 
  Sparkles, 
  LogOut, 
  Store, 
  TrendingUp, 
  Clock, 
  RotateCcw, 
  Printer, 
  MoreVertical, 
  ExternalLink,
  ArrowRight,
  CheckCircle2,
  MessageSquareQuote,
  Copy,
  Check,
  Loader2,
  Send
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

// --- TYPES & INTERFACES ---
export interface Order {
  id: string;
  customer: string;
  status: 'Pending' | 'Shipped' | 'Delivered' | 'Returned';
  amount: number;
  date: string;
}

export enum SidebarItem {
  Dashboard = 'dashboard',
  Orders = 'orders',
  Inventory = 'inventory',
  AITools = 'ai-tools'
}

// --- CONSTANTS & REAL KEYS ---
export const DARAZ_CONFIG = {
  APP_KEY: '504902',
  APP_SECRET: 'mGcmzUZJKRvA6FJ0oGLW5FnnaEM43yMq',
  CALLBACK_URL: 'https://mudassirbashir.framer.website/',
  OAUTH_URL: 'https://api.center.daraz.pk/oauth/authorize?response_type=code&force_auth=true&redirect_uri=https://mudassirbashir.framer.website/&client_id=504902'
};

const MOCK_ORDERS: Order[] = [
  { id: 'ORD-8291', customer: 'Ahmed Khan', status: 'Pending', amount: 2450, date: '2024-05-15' },
  { id: 'ORD-8292', customer: 'Sara Malik', status: 'Shipped', amount: 1200, date: '2024-05-15' },
  { id: 'ORD-8293', customer: 'Zainab Bibi', status: 'Delivered', amount: 5600, date: '2024-05-14' },
  { id: 'ORD-8294', customer: 'Omar Farooq', status: 'Returned', amount: 850, date: '2024-05-14' },
  { id: 'ORD-8295', customer: 'Fatima Ali', status: 'Pending', amount: 3100, date: '2024-05-13' },
];

const MOCK_STATS = {
  revenue: 145890,
  pendingOrders: 12,
  returnedItems: 3
};

// --- GEMINI SERVICE ---
const geminiService = {
  async generateProductDescription(productName: string): Promise<string> {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Write a compelling, professional e-commerce product description for a product named "${productName}" listed on Daraz. Include key features, benefits, and a call to action. Format with bullet points for readability.`,
      });
      return response.text || "Failed to generate description.";
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "Error generating content. Please check connection.";
    }
  },

  async generateReviewResponse(review: string): Promise<string> {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `As a professional Daraz seller, write a polite and helpful reply to this customer review: "${review}". If the review is positive, thank them. If negative, apologize sincerely and offer support. Keep it professional and concise.`,
      });
      return response.text || "Failed to generate reply.";
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "Error generating response. Please check connection.";
    }
  }
};

// --- COMPONENTS ---

const Sidebar: React.FC<{ activeItem: SidebarItem; onNavigate: (item: SidebarItem) => void; onLogout: () => void; }> = ({ activeItem, onNavigate, onLogout }) => {
  const menuItems = [
    { id: SidebarItem.Dashboard, icon: LayoutDashboard, label: 'Dashboard' },
    { id: SidebarItem.Orders, icon: ShoppingBag, label: 'Orders' },
    { id: SidebarItem.Inventory, icon: Package, label: 'Inventory' },
    { id: SidebarItem.AITools, icon: Sparkles, label: 'AI Tools' },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-white border-r border-slate-200 flex flex-col z-50">
      <div className="p-6 flex items-center gap-3 border-b border-slate-50">
        <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center">
          <Store className="text-white" size={24} />
        </div>
        <div>
          <h1 className="font-bold text-slate-800 leading-tight">All My Stores</h1>
          <p className="text-xs text-slate-400 font-medium tracking-wide uppercase">Seller Hub</p>
        </div>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>
      <div className="p-4 border-t border-slate-100">
        <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors">
          <LogOut size={20} />
          <span className="font-medium">Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

const LandingPage: React.FC<{ onSkip: () => void }> = ({ onSkip }) => {
  return (
    <div className="min-h-screen relative flex items-center justify-center p-6 overflow-hidden bg-slate-50">
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-200 rounded-full mix-blend-multiply filter blur-[120px] opacity-30 animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-orange-200 rounded-full mix-blend-multiply filter blur-[120px] opacity-30 animate-pulse"></div>
      <div className="max-w-4xl w-full grid md:grid-cols-2 gap-12 items-center relative z-10">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/50 backdrop-blur-md rounded-full border border-white/50 shadow-sm">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-ping"></span>
            <span className="text-sm font-semibold text-slate-600">V3.0 Now Live</span>
          </div>
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 leading-[1.1]">
              Manage <span className="text-orange-600">All Your Stores</span> in One Place.
            </h1>
            <p className="text-lg text-slate-600 font-medium leading-relaxed">The ultimate AI-powered dashboard for Daraz sellers. Boost sales and scale faster.</p>
          </div>
          <div className="space-y-3">
            {["Direct Daraz Integration", "AI Description Generator", "Auto-Review Replies"].map((f, i) => (
              <div key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                <CheckCircle2 className="text-indigo-600" size={20} />
                <span>{f}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="glass p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-white/60">
          <div className="flex flex-col items-center text-center space-y-8">
            <div className="w-20 h-20 bg-gradient-to-tr from-orange-500 to-orange-400 rounded-3xl flex items-center justify-center shadow-xl">
              <Store className="text-white" size={40} />
            </div>
            <div className="w-full space-y-4">
              <button
                onClick={() => window.location.href = DARAZ_CONFIG.OAUTH_URL}
                className="w-full bg-[#F68B1E] hover:bg-[#e07b1a] text-white py-4 px-6 rounded-2xl font-bold text-lg shadow-xl shadow-orange-100 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-1"
              >
                Connect Daraz Store <ArrowRight size={20} />
              </button>
              <div className="relative"><div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200"></div></div><div className="relative flex justify-center text-sm"><span className="px-4 bg-transparent text-slate-400 font-medium uppercase tracking-widest">or</span></div></div>
              <button onClick={onSkip} className="w-full bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 py-4 px-6 rounded-2xl font-bold text-lg border border-slate-200 transition-all">Skip to Dashboard</button>
            </div>
            <p className="text-[10px] text-slate-400 mt-4 leading-tight">
              App ID: {DARAZ_CONFIG.APP_KEY}<br/>
              Redirect: {DARAZ_CONFIG.CALLBACK_URL}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const DashboardView: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">Store Overview</h1>
          <p className="text-slate-500 font-medium">Good morning! Here's your store's performance.</p>
        </div>
        <button className="bg-white border border-slate-200 px-4 py-2.5 rounded-xl text-slate-600 font-semibold text-sm hover:bg-slate-50 transition-colors flex items-center gap-2">
          View Analytics <ExternalLink size={16} />
        </button>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="p-3 bg-green-50 text-green-600 rounded-2xl w-fit mb-4">
            <TrendingUp size={24} />
          </div>
          <h3 className="text-slate-500 text-sm font-semibold uppercase tracking-wider">Total Revenue</h3>
          <p className="text-3xl font-bold text-slate-900 mt-1">PKR {MOCK_STATS.revenue.toLocaleString()}</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl w-fit mb-4">
            <Clock size={24} />
          </div>
          <h3 className="text-slate-500 text-sm font-semibold uppercase tracking-wider">Pending Orders</h3>
          <p className="text-3xl font-bold text-slate-900 mt-1">{MOCK_STATS.pendingOrders}</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="p-3 bg-red-50 text-red-600 rounded-2xl w-fit mb-4">
            <RotateCcw size={24} />
          </div>
          <h3 className="text-slate-500 text-sm font-semibold uppercase tracking-wider">Returned Items</h3>
          <p className="text-3xl font-bold text-slate-900 mt-1">{MOCK_STATS.returnedItems}</p>
        </div>
      </div>
      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex justify-between items-center"><h2 className="text-xl font-bold text-slate-900">Recent Orders</h2></div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Order ID</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Customer</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Amount</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {MOCK_ORDERS.map((o) => (
                <tr key={o.id} className="hover:bg-slate-50/50 group transition-colors">
                  <td className="px-6 py-4 font-bold text-slate-700">{o.id}</td>
                  <td className="px-6 py-4 font-medium text-slate-600">{o.customer}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      o.status === 'Delivered' ? 'bg-green-100 text-green-700' : 
                      o.status === 'Returned' ? 'bg-red-100 text-red-700' :
                      'bg-amber-100 text-amber-700'
                    }`}>
                      {o.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-bold text-slate-900">PKR {o.amount}</td>
                  <td className="px-6 py-4 text-center">
                    <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all">
                      <Printer size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const AIToolsView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'desc' | 'review'>('desc');
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!input.trim()) return;
    setLoading(true);
    const res = activeTab === 'desc' 
      ? await geminiService.generateProductDescription(input) 
      : await geminiService.generateReviewResponse(input);
    setOutput(res);
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <header>
        <h1 className="text-3xl font-extrabold text-slate-900">AI Selling Assistant</h1>
        <p className="text-slate-500 font-medium">Generate descriptions and replies powered by Gemini 3 Flash.</p>
      </header>
      <div className="flex gap-2 p-1.5 bg-slate-100 rounded-2xl w-fit">
        <button 
          onClick={() => { setActiveTab('desc'); setOutput(''); setInput(''); }} 
          className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === 'desc' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Product Description
        </button>
        <button 
          onClick={() => { setActiveTab('review'); setOutput(''); setInput(''); }} 
          className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === 'review' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Review Reply
        </button>
      </div>
      <div className="grid md:grid-cols-2 gap-8 items-start">
        <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm space-y-6">
          <div className="space-y-4">
            <h3 className="font-bold text-slate-900">{activeTab === 'desc' ? 'Product Name' : 'Paste Review'}</h3>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={activeTab === 'desc' ? 'e.g. Noise Cancelling Wireless Headphones' : 'Customer wrote...'}
              className="w-full h-40 p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none text-slate-700 font-medium"
            />
          </div>
          <button 
            onClick={handleGenerate} 
            disabled={loading || !input.trim()} 
            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-indigo-100"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
            Generate Result
          </button>
        </div>
        <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm min-h-[400px] flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-slate-900">Generated AI Response</h3>
            {output && (
              <button 
                onClick={() => { navigator.clipboard.writeText(output); setCopied(true); setTimeout(() => setCopied(false), 2000); }} 
                className="text-indigo-600 text-sm font-bold flex items-center gap-1.5 hover:bg-indigo-50 px-3 py-1.5 rounded-lg"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            )}
          </div>
          <div className="flex-1 bg-slate-50 p-6 rounded-2xl text-slate-700 whitespace-pre-wrap leading-relaxed">
            {loading ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-400">
                <Loader2 className="animate-spin mb-4" size={32} />
                <p>AI is crafting the perfect text...</p>
              </div>
            ) : output || (
              <div className="h-full flex flex-col items-center justify-center text-slate-300">
                <Sparkles size={32} className="mb-4" />
                <p>Output will appear here</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- MAIN APP ---

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeItem, setActiveItem] = useState<SidebarItem>(SidebarItem.Dashboard);

  useEffect(() => {
    if (localStorage.getItem('ams-demo-session') === 'active') {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogin = () => {
    localStorage.setItem('ams-demo-session', 'active');
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('ams-demo-session');
    setIsLoggedIn(false);
  };

  if (!isLoggedIn) {
    return <LandingPage onSkip={handleLogin} />;
  }

  return (
    <div className="flex min-h-screen bg-slate-50 font-['Inter']">
      <Sidebar 
        activeItem={activeItem} 
        onNavigate={setActiveItem} 
        onLogout={handleLogout} 
      />
      <main className="flex-1 ml-64 p-8 min-h-screen">
        <div className="max-w-7xl mx-auto">
          {activeItem === SidebarItem.Dashboard && <DashboardView />}
          {activeItem === SidebarItem.AITools && <AIToolsView />}
          {(activeItem === SidebarItem.Orders || activeItem === SidebarItem.Inventory) && (
            <div className="flex flex-col items-center justify-center h-[70vh] text-slate-400 space-y-6 animate-in zoom-in duration-300">
              <div className="w-20 h-20 bg-slate-100 rounded-3xl flex items-center justify-center text-3xl">
                {activeItem === SidebarItem.Orders ? '🛒' : '📦'}
              </div>
              <div className="text-center space-y-2">
                <h2 className="text-2xl font-bold text-slate-700">Module Under Construction</h2>
                <p className="max-w-sm">We are integrating Daraz Product and Order APIs. This feature will be available in the next update.</p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;