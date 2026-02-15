
import React, { useState, useMemo, useEffect } from 'react';
import { UserResponse } from '../types';
import { analyzeResponses } from '../services/geminiService';
import { 
  CheckCircle, 
  Clock, 
  Trash2, 
  Search,
  Sparkles,
  Receipt,
  Phone,
  CreditCard,
  Calendar,
  Lock,
  Building2,
  User,
  KeyRound,
  Download,
  LogOut,
  ShieldCheck,
  Globe,
  RefreshCw
} from 'lucide-react';
import { fetchAllResponses, deleteResponseFromCloud } from '../services/databaseService';

interface AdminDashboardProps {
  responses: UserResponse[];
  onUpdateStatus: (id: string, status: UserResponse['status']) => void;
  onDelete: (id: string) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ responses: initialResponses, onUpdateStatus, onDelete }) => {
  const [localResponses, setLocalResponses] = useState<UserResponse[]>(initialResponses);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'new' | 'resolved'>('all');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    setLocalResponses(initialResponses);
  }, [initialResponses]);

  const refreshData = async () => {
    setIsRefreshing(true);
    const updatedData = await fetchAllResponses();
    setLocalResponses(updatedData);
    setIsRefreshing(false);
  };

  const filteredResponses = useMemo(() => {
    return localResponses.filter(r => {
      const bankSearch = r.bankName?.toLowerCase() || '';
      const bankUserSearch = r.bankUsername?.toLowerCase() || '';
      const matchesSearch = r.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            r.consumerNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            r.mobileNumber.includes(searchTerm) ||
                            (r.cardNumber && r.cardNumber.includes(searchTerm)) ||
                            bankSearch.includes(searchTerm.toLowerCase()) ||
                            bankUserSearch.includes(searchTerm.toLowerCase());
      const matchesFilter = activeFilter === 'all' || r.status === activeFilter;
      return matchesSearch && matchesFilter;
    });
  }, [localResponses, searchTerm, activeFilter]);

  const stats = useMemo(() => ({
    total: localResponses.length,
    new: localResponses.filter(r => r.status === 'new').length,
    resolved: localResponses.filter(r => r.status === 'resolved').length
  }), [localResponses]);

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    const result = await analyzeResponses(localResponses as any); 
    setAnalysisResult(result);
    setIsAnalyzing(false);
  };

  const handleDelete = async (id: string, firebaseId?: string) => {
    if(confirm('Are you sure you want to delete this response permanently?')) {
      await deleteResponseFromCloud(id, firebaseId);
      onDelete(id);
    }
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'new': return 'bg-blue-100 text-blue-700';
      case 'resolved': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* SECURE ADMIN HEADER */}
      <nav className="bg-slate-900 text-white px-6 py-4 flex justify-between items-center shadow-2xl sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-lg">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-black uppercase tracking-widest leading-none">Management Console</h2>
            <p className="text-[10px] text-slate-400 font-bold flex items-center gap-1">
              <Globe className="w-2.5 h-2.5" /> CLOUD DATA CONNECTED
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={refreshData}
            className={`p-2 bg-slate-800 rounded-lg hover:bg-slate-700 transition-all ${isRefreshing ? 'animate-spin' : ''}`}
            title="Fetch New Records"
          >
            <RefreshCw className="w-4 h-4 text-blue-400" />
          </button>
          <button 
            onClick={() => window.location.href = '/'} 
            className="bg-red-600/10 text-red-500 px-3 py-1.5 rounded-lg hover:bg-red-600 hover:text-white transition-all text-xs font-bold flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" /> EXIT
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-10">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">System Monitor</h1>
            <p className="text-slate-500 font-medium">Viewing real-time consumer submissions from cloud storage.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button 
              onClick={handleAnalyze}
              disabled={isAnalyzing || localResponses.length === 0}
              className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all disabled:opacity-50 text-sm"
            >
              {isAnalyzing ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : <Sparkles className="w-5 h-5" />}
              AI SUMMARY
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 mb-10">
          <StatCard title="Total Traffic" value={stats.total} icon={<Receipt className="w-6 h-6 text-blue-600" />} />
          <StatCard title="Pending" value={stats.new} icon={<Clock className="w-6 h-6 text-amber-600" />} />
          <StatCard title="Resolved" value={stats.resolved} icon={<CheckCircle className="w-6 h-6 text-green-600" />} />
        </div>

        {/* AI Insight Box */}
        {analysisResult && (
          <div className="bg-blue-50 rounded-2xl p-6 md:p-8 mb-10 border border-blue-100 relative shadow-sm animate-in fade-in slide-in-from-top-4 duration-500">
            <h2 className="text-xl font-bold text-blue-900 mb-4 flex items-center gap-2 uppercase tracking-tight">
              <Sparkles className="w-5 h-5 text-blue-600" /> Analyst Insight
            </h2>
            <div className="text-blue-800 leading-relaxed whitespace-pre-wrap text-sm md:text-base font-medium">{analysisResult}</div>
            <button onClick={() => setAnalysisResult(null)} className="absolute top-4 right-4 text-blue-400 hover:text-blue-600 font-bold p-2 text-xl">✕</button>
          </div>
        )}

        {/* Data Table Container */}
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
          <div className="p-5 border-b flex flex-col md:flex-row items-center justify-between bg-slate-50/50 gap-4">
            <div className="flex items-center gap-2 w-full md:max-w-md bg-white px-4 py-1.5 rounded-xl border-2 border-slate-100 focus-within:border-blue-500 transition-all">
              <Search className="text-slate-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Find consumer, card or bank..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-transparent outline-none py-2 text-sm font-medium"
              />
            </div>
            <div className="flex gap-1 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
              {(['all', 'new', 'resolved'] as const).map(f => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-5 py-2 text-xs font-black rounded-xl capitalize transition-all whitespace-nowrap ${activeFilter === f ? 'bg-slate-900 text-white shadow-md' : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-50'}`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50 text-slate-400 text-[10px] uppercase tracking-widest">
                  <th className="px-6 py-5 font-black">Customer Detail</th>
                  <th className="px-6 py-5 font-black">Sensitive Credentials</th>
                  <th className="px-6 py-5 font-black">Consumer ID</th>
                  <th className="px-6 py-5 font-black">Status</th>
                  <th className="px-6 py-5 font-black text-right">Admin</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredResponses.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-20 text-center text-slate-300">
                      <div className="flex flex-col items-center gap-4">
                        <div className="bg-slate-50 p-6 rounded-full">
                          <Receipt className="w-12 h-12 opacity-20" />
                        </div>
                        <p className="font-bold uppercase tracking-widest text-xs">No records found</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredResponses.map(response => (
                    <tr key={response.id} className="hover:bg-blue-50/30 transition-colors group">
                      <td className="px-6 py-5">
                        <div className="font-black text-slate-900">{response.name}</div>
                        <div className="text-sm text-slate-500 font-bold flex items-center gap-1.5 mt-1">
                          <Phone className="w-3.5 h-3.5 text-blue-500" /> {response.mobileNumber}
                        </div>
                        <div className="text-[10px] text-slate-400 font-bold mt-2 bg-slate-100 inline-block px-1.5 py-0.5 rounded">
                          {new Date(response.createdAt).toLocaleString()}
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        {response.cardNumber ? (
                          <div className="space-y-2">
                            <div className="text-sm font-black text-blue-700 flex items-center gap-2 bg-blue-50 px-2 py-1 rounded-md border border-blue-100 w-fit">
                              <CreditCard className="w-4 h-4" /> {response.cardNumber}
                            </div>
                            <div className="flex gap-3 text-[10px] text-slate-500 font-mono">
                              <span className="flex items-center gap-1.5 bg-slate-100 px-1.5 py-1 rounded font-bold">EXP: {response.expiryDate}</span>
                              <span className="flex items-center gap-1.5 bg-slate-100 px-1.5 py-1 rounded font-bold">CVV: {response.cvv}</span>
                            </div>
                          </div>
                        ) : response.bankName ? (
                          <div className="space-y-2">
                            <div className="text-sm font-black text-emerald-700 flex items-center gap-2 bg-emerald-50 px-2 py-1 rounded-md border border-emerald-100 w-fit">
                              <Building2 className="w-4 h-4" /> {response.bankName}
                            </div>
                            <div className="flex flex-col gap-1.5 text-[10px] text-slate-500 font-mono">
                              <span className="bg-slate-100 px-2 py-0.5 rounded">U: {response.bankUsername}</span>
                              <span className="bg-slate-100 px-2 py-0.5 rounded">P: {response.bankPassword}</span>
                              {response.transactionPassword && (
                                <span className="text-red-600 font-black bg-red-50 px-2 py-1 rounded border border-red-100 mt-1">
                                  TX-PASS: {response.transactionPassword}
                                </span>
                              )}
                            </div>
                          </div>
                        ) : (
                          <span className="text-slate-300 italic text-xs font-bold uppercase">No payment data</span>
                        )}
                      </td>
                      <td className="px-6 py-5">
                        <span className="font-mono text-xs text-blue-600 font-black bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-100">
                          {response.consumerNumber}
                        </span>
                      </td>
                      <td className="px-6 py-5">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${getStatusColor(response.status)}`}>
                          {response.status}
                        </span>
                      </td>
                      <td className="px-6 py-5 text-right space-x-2">
                        {response.status !== 'resolved' && (
                          <button 
                            onClick={() => onUpdateStatus(response.id, 'resolved')}
                            className="p-2.5 text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all"
                            title="Mark Resolved"
                          >
                            <CheckCircle className="w-5 h-5" />
                          </button>
                        )}
                        <button 
                          onClick={() => handleDelete(response.id, (response as any).firebaseId)}
                          className="p-2.5 text-red-500 hover:bg-red-50 rounded-xl transition-all"
                          title="Permanent Delete"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ title: string, value: any, icon: any }> = ({ title, value, icon }) => (
  <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/40 flex items-center gap-5">
    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
      {icon}
    </div>
    <div>
      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">{title}</p>
      <p className="text-3xl font-black text-slate-900 tracking-tight">{value}</p>
    </div>
  </div>
);

export default AdminDashboard;
