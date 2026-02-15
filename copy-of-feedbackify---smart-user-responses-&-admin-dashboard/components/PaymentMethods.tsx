
import React from 'react';
import { Eye, Send, Edit3, Download, PlusCircle, Lock, IndianRupee } from 'lucide-react';

interface PaymentMethodsProps {
  data: {
    name: string;
    consumerNumber: string;
  };
  onSelectMethod: (method: string) => void;
}

const PaymentMethods: React.FC<PaymentMethodsProps> = ({ data, onSelectMethod }) => {
  return (
    <div className="max-w-md mx-auto bg-white min-h-screen shadow-2xl flex flex-col relative pb-20">
      {/* Header */}
      <header className="bg-blue-600 py-4 px-6 text-center shadow-md shrink-0">
        <h1 className="text-white text-2xl font-bold">Online Bill Update</h1>
      </header>

      {/* Main Content Area */}
      <div className="flex-grow overflow-y-auto p-4 space-y-3">
        {/* Customer Name View */}
        <div className="bg-gray-50 border border-gray-200 rounded p-3 shadow-sm">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Customer Name</p>
          <p className="text-lg font-semibold text-blue-700">{data.name || "N/A"}</p>
        </div>

        {/* Consumer Number View */}
        <div className="bg-gray-50 border border-gray-200 rounded p-3 shadow-sm">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Consumer Number</p>
          <p className="text-lg font-semibold text-blue-700 font-mono tracking-wider">{data.consumerNumber || "N/A"}</p>
        </div>

        {/* Amount View */}
        <div className="bg-green-50 border border-green-200 rounded p-3 shadow-sm flex justify-between items-center">
          <div>
            <p className="text-xs font-bold text-green-600 uppercase tracking-wider mb-1">Update Charge</p>
            <p className="text-xl font-black text-green-700">Rs. 12</p>
          </div>
          <IndianRupee className="w-8 h-8 text-green-600 opacity-20" />
        </div>

        {/* Select Payment Method Label */}
        <div className="bg-green-700 text-white py-3 px-4 rounded text-center font-bold shadow-md text-base mt-4 uppercase tracking-wide">
          Select Payments Method
        </div>

        {/* Debit/Credit Card Button */}
        <button
          onClick={() => onSelectMethod('Card')}
          className="w-full bg-blue-700 text-white font-bold py-3.5 rounded-lg hover:bg-blue-800 transition-all shadow-md text-sm uppercase mt-4 active:scale-95"
        >
          DEBIT / CREDIT CARD
        </button>

        {/* Netbanking Button */}
        <button
          onClick={() => onSelectMethod('Netbanking')}
          className="w-full bg-blue-700 text-white font-bold py-3.5 rounded-lg hover:bg-blue-800 transition-all shadow-md text-sm uppercase mt-1 active:scale-95"
        >
          NETBANKING
        </button>

        {/* Safe and Secure Badge */}
        <div className="flex items-center justify-center gap-2 mt-8 py-4 opacity-60">
          <Lock className="w-5 h-5 text-gray-500" />
          <span className="text-gray-500 font-medium text-sm">Safe and Secure</span>
        </div>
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

export default PaymentMethods;
