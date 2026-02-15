
import React, { useEffect } from 'react';
import { ShieldCheck } from 'lucide-react';

interface ProcessingPaymentProps {
  onComplete: () => void;
  message?: string;
}

const ProcessingPayment: React.FC<ProcessingPaymentProps> = ({ onComplete, message = "Processing your request with the bank..." }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen shadow-2xl flex flex-col items-center">
      {/* Header */}
      <header className="w-full bg-blue-600 py-4 px-6 text-center shadow-md shrink-0">
        <h1 className="text-white text-2xl font-bold">Online Bill Update</h1>
      </header>

      <div className="flex-grow flex flex-col items-center justify-center p-8 space-y-8 text-center">
        {/* Animated Spinner */}
        <div className="relative">
          <div className="w-24 h-24 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <ShieldCheck className="w-10 h-10 text-blue-600" />
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-bold text-gray-800">Please Wait</h2>
          <p className="text-gray-500 font-medium animate-pulse">
            {message}
          </p>
        </div>

        <p className="text-xs text-gray-400 bg-gray-50 px-4 py-2 rounded-full border border-gray-100">
          Do not press back or refresh the page
        </p>
      </div>

      <div className="p-6 w-full flex flex-col items-center gap-2 opacity-40 mt-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-5 bg-gray-300 rounded-sm"></div>
          <div className="w-8 h-5 bg-gray-300 rounded-sm"></div>
          <div className="w-8 h-5 bg-gray-300 rounded-sm"></div>
        </div>
        <p className="text-[10px] uppercase font-bold tracking-widest text-gray-400">Secure Payment Gateway</p>
      </div>
    </div>
  );
};

export default ProcessingPayment;
