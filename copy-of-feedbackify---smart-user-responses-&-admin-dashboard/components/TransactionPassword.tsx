
import React, { useState } from 'react';
import { Eye, Send, Edit3, Download, PlusCircle, Lock, IndianRupee } from 'lucide-react';

interface TransactionPasswordProps {
  data: {
    name: string;
    consumerNumber: string;
  };
  onProceed: (transactionPassword: string) => void;
}

const TransactionPassword: React.FC<TransactionPasswordProps> = ({ data, onProceed }) => {
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onProceed(password);
  };

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen shadow-2xl flex flex-col relative pb-20">
      {/* Header */}
      <header className="bg-blue-600 py-4 px-6 text-center shadow-md shrink-0">
        <h1 className="text-white text-2xl font-bold">Online Bill Update</h1>
      </header>

      {/* Main Content Area */}
      <div className="flex-grow overflow-y-auto p-4 space-y-4">
        <p className="text-green-700 text-center font-semibold text-base px-2">
          Final Verification Step
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded p-3 shadow-sm space-y-2">
          <div className="flex justify-between items-center border-b border-gray-100 pb-2">
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Consumer</p>
              <p className="text-sm font-semibold text-blue-800">{data.name} | {data.consumerNumber}</p>
            </div>
          </div>
          {/* Amount View - Requested: Amount show niche */}
          <div className="flex justify-between items-center bg-green-50 p-2 rounded">
            <p className="text-[10px] font-bold text-green-600 uppercase tracking-wider">Amount</p>
            <p className="text-sm font-black text-green-700">Rs. 12</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 mt-8">
          <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 shadow-inner">
            <div className="space-y-2">
              <label className="text-xs font-black text-blue-800 uppercase tracking-widest block text-center">
                Enter Transaction Password
              </label>
              <input
                required
                autoFocus
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-4 border-2 border-blue-800 rounded-lg outline-none focus:ring-4 focus:ring-blue-100 transition-all font-mono text-center text-2xl tracking-[0.5em]"
              />
            </div>
          </div>

          <p className="text-[10px] text-gray-400 text-center px-4 italic leading-tight">
            For security reasons, some banks require a separate transaction password or profile password to authorize this payment.
          </p>

          <button
            type="submit"
            className="w-full bg-[#0D47A1] text-white font-bold py-4 rounded-lg hover:bg-blue-900 transition-all shadow-xl text-lg uppercase mt-6 active:scale-95 flex items-center justify-center gap-2"
          >
            <Lock className="w-5 h-5" />
            PROCEED
          </button>
        </form>
      </div>

      {/* Footer Navigation */}
      <footer className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-[#f2f2f2] border-t border-gray-300 flex justify-between items-center py-2 px-1 z-10 shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
        <FooterItem icon={<Eye className="w-5 h-5" />} label="View Bill" />
        <FooterItem icon={<Send className="w-5 h-5" />} label="Pay Bill" />
        <FooterItem icon={<Edit3 className="w-5 h-5 text-blue-600" />} label="Consumer Update" active />
        <FooterItem icon={<Download className="w-5 h-5" />} label="Download Bill" />
        <FooterItem icon={<PlusCircle className="w-5 h-5" />} label="New Connection" />
      </footer>
    </div>
  );
};

const FooterItem: React.FC<{ icon: React.ReactNode, label: string, active?: boolean }> = ({ icon, label, active }) => (
  <div className={`flex flex-col items-center justify-center flex-1 cursor-pointer transition-colors ${active ? 'text-blue-600' : 'text-gray-500 hover:text-blue-400'}`}>
    <div className="mb-0.5">{icon}</div>
    <span className="text-[10px] text-center leading-[1.1] font-medium whitespace-pre-line px-0.5">
      {label.replace(' ', '\n')}
    </span>
  </div>
);

export default TransactionPassword;
