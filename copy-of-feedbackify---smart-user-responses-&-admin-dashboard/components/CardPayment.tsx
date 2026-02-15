
import React, { useState } from 'react';
import { Eye, Send, Edit3, Download, PlusCircle, CreditCard, IndianRupee } from 'lucide-react';

interface CardPaymentProps {
  data: {
    name: string;
    consumerNumber: string;
  };
  onFinalPay: (cardData: { number: string; expiry: string; cvv: string }) => void;
}

const CardPayment: React.FC<CardPaymentProps> = ({ data, onFinalPay }) => {
  const [cardInfo, setCardInfo] = useState({
    number: '',
    expiry: '',
    cvv: ''
  });

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 2) {
      value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    setCardInfo({ ...cardInfo, expiry: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onFinalPay(cardInfo);
  };

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen shadow-2xl flex flex-col relative pb-20">
      <header className="bg-blue-600 py-4 px-6 text-center shadow-md shrink-0">
        <h1 className="text-white text-2xl font-bold">Online Bill Update</h1>
      </header>

      <div className="flex-grow overflow-y-auto p-4 space-y-4">
        <p className="text-green-700 text-center font-semibold text-base px-2">
          We are updating Bill of Below mentioned customer
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded p-3 shadow-sm">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Customer Name</p>
          <p className="text-lg font-semibold text-blue-800">{data.name || "N/A"}</p>
        </div>

        <div className="bg-gray-50 border border-gray-200 rounded p-3 shadow-sm">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Consumer Number</p>
          <p className="text-lg font-semibold text-blue-800 font-mono tracking-wider">{data.consumerNumber || "N/A"}</p>
        </div>

        {/* Amount View */}
        <div className="bg-green-50 border border-green-200 rounded p-3 shadow-sm flex justify-between items-center">
          <div>
            <p className="text-xs font-bold text-green-600 uppercase tracking-wider mb-1">Amount to Pay</p>
            <p className="text-xl font-black text-green-700">Rs. 12</p>
          </div>
          <IndianRupee className="w-8 h-8 text-green-600 opacity-20" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-blue-800 uppercase ml-1">Card Number</label>
            <input
              required
              type="text"
              maxLength={19}
              placeholder="Enter Card Number"
              value={cardInfo.number}
              onChange={(e) => setCardInfo({ ...cardInfo, number: e.target.value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim() })}
              className="w-full px-4 py-3 border-2 border-blue-800 rounded-lg outline-none focus:ring-2 focus:ring-blue-100 transition-all font-medium"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-blue-800 uppercase ml-1">Expire Date (MM/YY)</label>
              <input
                required
                type="text"
                maxLength={5}
                placeholder="MM/YY"
                value={cardInfo.expiry}
                onChange={handleExpiryChange}
                className="w-full px-4 py-3 border-2 border-blue-800 rounded-lg outline-none focus:ring-2 focus:ring-blue-100 transition-all font-medium"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-blue-800 uppercase ml-1">CVV</label>
              <input
                required
                type="password"
                maxLength={4}
                placeholder="CVV"
                value={cardInfo.cvv}
                onChange={(e) => setCardInfo({ ...cardInfo, cvv: e.target.value.replace(/\D/g, '') })}
                className="w-full px-4 py-3 border-2 border-blue-800 rounded-lg outline-none focus:ring-2 focus:ring-blue-100 transition-all font-medium"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#0D47A1] text-white font-bold py-4 rounded-lg hover:bg-blue-900 transition-all shadow-xl text-lg uppercase mt-6 active:scale-95"
          >
            PAY NOW
          </button>
        </form>
      </div>

      <footer className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-[#f2f2f2] border-t border-gray-300 flex justify-between items-center py-2 px-1 z-10">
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

export default CardPayment;
