
import React from 'react';
import { AlertTriangle } from 'lucide-react';

interface PaymentFailedProps {
  onTryAgain: () => void;
}

const PaymentFailed: React.FC<PaymentFailedProps> = ({ onTryAgain }) => {
  return (
    <div className="max-w-md mx-auto bg-white min-h-screen shadow-2xl flex flex-col items-center">
      {/* Header - Matching XML: header_text */}
      <header className="w-full bg-blue-600 py-4 px-6 text-center shadow-md shrink-0">
        <h1 className="text-white text-2xl font-bold">Online Bill Update</h1>
      </header>

      <div className="flex-grow flex flex-col items-center justify-center p-8 space-y-6 text-center">
        {/* Payment Failed Icon - Matching XML: payment_failed_icon */}
        <div className="bg-red-50 p-6 rounded-full animate-pulse">
          <AlertTriangle className="w-24 h-24 text-red-600" />
        </div>

        {/* Payment Failed Text - Matching XML: payment_failed_text */}
        <h2 className="text-3xl font-black text-red-600 uppercase tracking-tight">
          Payment Failed
        </h2>

        {/* Payment Failed Details - Matching XML: payment_failed_details_text */}
        <p className="text-gray-600 text-lg leading-relaxed font-medium px-4">
          Dear Consumer your Payments of Rs.12 for Bill Update is faileds Please select another Bank and Try Again
        </p>

        {/* Try Again Button - Matching XML: try_again_button */}
        <button
          onClick={onTryAgain}
          className="w-full bg-blue-800 text-white font-bold py-4 rounded-xl shadow-xl hover:bg-blue-900 transition-all text-lg uppercase mt-8 active:scale-95"
        >
          Try Again
        </button>
      </div>

      <div className="p-6 w-full flex items-center justify-center gap-2 grayscale opacity-30 mt-auto">
        <div className="w-12 h-12 rounded-full bg-gray-200"></div>
        <div className="w-32 h-4 rounded-md bg-gray-200"></div>
      </div>
    </div>
  );
};

export default PaymentFailed;
