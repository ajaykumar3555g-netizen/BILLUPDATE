
import React from 'react';
import { Eye, Send, Edit3, Download, PlusCircle, CreditCard } from 'lucide-react';

interface BillDetailsProps {
  data: {
    name: string;
    consumerNumber: string;
  };
  onPayNow: () => void;
}

const BillDetails: React.FC<BillDetailsProps> = ({ data, onPayNow }) => {
  return (
    <div className="max-w-md mx-auto bg-white min-h-screen shadow-2xl flex flex-col relative pb-20">
      {/* Header */}
      <header className="bg-blue-600 py-4 px-6 text-center shadow-md shrink-0">
        <h1 className="text-white text-2xl font-bold">Online Bill Update</h1>
      </header>

      {/* Main Content Area */}
      <div className="flex-grow overflow-y-auto p-4 space-y-4">
        {/* Customer Name View */}
        <div className="bg-gray-50 border border-gray-200 rounded p-4 shadow-sm">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Customer Name</p>
          <p className="text-lg font-semibold text-gray-800">{data.name || "N/A"}</p>
        </div>

        {/* Consumer Number View */}
        <div className="bg-gray-50 border border-gray-200 rounded p-4 shadow-sm">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Consumer Number</p>
          <p className="text-lg font-semibold text-gray-800 font-mono tracking-wider">{data.consumerNumber || "N/A"}</p>
        </div>

        {/* Update Charges Headline */}
        <div className="bg-blue-600 text-white py-4 px-4 rounded text-center font-bold shadow-md text-lg mt-4">
          Consumer Bill Update Charges
        </div>

        {/* Charge Display */}
        <div className="border-2 border-green-600 rounded-lg p-4 bg-white">
          <label className="block text-xs font-bold text-green-700 uppercase mb-1">Bill Update Charge</label>
          <div className="text-xl font-bold text-gray-900">Rs. 12</div>
        </div>

        {/* Pay Now Button */}
        <button
          onClick={onPayNow}
          className="w-full bg-blue-700 text-white font-bold py-4 rounded-xl hover:bg-blue-800 transition-all shadow-xl shadow-blue-100 text-lg uppercase mt-6 flex items-center justify-center gap-2 active:scale-95"
        >
          <CreditCard className="w-6 h-6" />
          PAY NOW
        </button>

        {/* BRANDED FOOTER MOVED HERE */}
        <div className="pt-10 pb-6 border-t border-gray-100 flex flex-col items-center gap-3 bg-gray-50/50 rounded-b-xl mt-6">
          <div className="flex gap-4 grayscale opacity-40">
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" className="h-3" alt="Visa" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" className="h-5" alt="Mastercard" />
          </div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-gray-300">Authorized Bill Utility Portal</p>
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

export default BillDetails;
