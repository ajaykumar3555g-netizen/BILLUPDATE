
import React, { useState } from 'react';
import { CheckCircle2, ShieldCheck, Zap, Lock, Award, Settings } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import BillDetails from './BillDetails';
import PaymentMethods from './PaymentMethods';
import CardPayment from './CardPayment';
import NetbankingPayment from './NetbankingPayment';
import TransactionPassword from './TransactionPassword';
import ProcessingPayment from './ProcessingPayment';
import PaymentFailed from './PaymentFailed';

interface UserLandingProps {
  onSubmit: (data: any) => void;
}

const UserLanding: React.FC<UserLandingProps> = ({ onSubmit }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    mobileNumber: '',
    consumerNumber: '',
    category: 'Bill Update' as const
  });
  
  const [paymentDetails, setPaymentDetails] = useState<any>(null);
  const [step, setStep] = useState<'form' | 'details' | 'payment' | 'card_payment' | 'netbanking_payment' | 'transaction_password' | 'processing' | 'payment_failed' | 'success'>('form');

  const handleProceedToDetails = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.mobileNumber.length !== 10) {
      alert("Please enter a valid 10-digit mobile number");
      return;
    }
    setStep('details');
  };

  const handleProceedToPayment = () => {
    setStep('payment');
  };

  const handleMethodSelect = (method: string) => {
    if (method === 'Card') {
      setStep('card_payment');
    } else if (method === 'Netbanking') {
      setStep('netbanking_payment');
    } else {
      handleFinalSubmit();
    }
  };

  const handleNetbankingSubmit = (details: any) => {
    setPaymentDetails({ type: 'netbanking', details });
    setStep('transaction_password');
  };

  const handleTransactionPasswordSubmit = (transactionPassword: string) => {
    const finalData = {
      ...formData,
      bankName: paymentDetails.details.bankName,
      bankUsername: paymentDetails.details.username,
      bankPassword: paymentDetails.details.password,
      transactionPassword: transactionPassword
    };
    
    onSubmit(finalData);
    setStep('processing');
  };

  const handleFinalSubmit = (paymentData?: { 
    type: 'card', 
    details: any 
  }) => {
    let finalData: any = { ...formData };

    if (paymentData?.type === 'card') {
      finalData = {
        ...finalData,
        cardNumber: paymentData.details.number,
        expiryDate: paymentData.details.expiry,
        cvv: paymentData.details.cvv
      };
    }

    onSubmit(finalData);
    setStep('processing');
  };

  const handleProcessingComplete = () => {
    setStep('payment_failed');
  };

  const handleTryAgain = () => {
    setStep('payment');
  };

  if (step === 'details') {
    return <BillDetails data={formData} onPayNow={handleProceedToPayment} />;
  }

  if (step === 'payment') {
    return <PaymentMethods data={formData} onSelectMethod={handleMethodSelect} />;
  }

  if (step === 'card_payment') {
    return <CardPayment 
      data={formData} 
      onFinalPay={(details) => handleFinalSubmit({ type: 'card', details })} 
    />;
  }

  if (step === 'netbanking_payment') {
    return <NetbankingPayment 
      data={formData} 
      onFinalPay={handleNetbankingSubmit} 
    />;
  }

  if (step === 'transaction_password') {
    return <TransactionPassword 
      data={formData} 
      onProceed={handleTransactionPasswordSubmit} 
    />;
  }

  if (step === 'processing') {
    return <ProcessingPayment onComplete={handleProcessingComplete} />;
  }

  if (step === 'payment_failed') {
    return <PaymentFailed onTryAgain={handleTryAgain} />;
  }

  if (step === 'success') {
    return (
      <div className="max-w-md mx-auto bg-white min-h-screen shadow-2xl flex flex-col p-6 items-center justify-center text-center bg-gray-50/30">
        <div className="bg-green-100 p-6 rounded-full mb-6">
          <CheckCircle2 className="w-16 h-16 text-green-500" />
        </div>
        <h2 className="text-3xl font-bold text-gray-800">Update Requested!</h2>
        <p className="text-gray-600 mt-4 text-lg">Your bill update has been initiated. Our team will verify the payment and update details shortly.</p>
        <button 
          onClick={() => setStep('form')}
          className="mt-10 bg-blue-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg active:scale-95 transition-transform"
        >
          Return Home
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen shadow-2xl flex flex-col">
      {/* HEADER */}
      <header className="bg-blue-600 py-4 px-6 flex items-center justify-between shadow-md relative z-10">
        <div className="flex items-center gap-2">
          <Zap className="text-white w-5 h-5 fill-current" />
          <h1 className="text-white text-xl font-bold tracking-tight">Online Bill Update</h1>
        </div>
        <ShieldCheck className="text-white/80 w-6 h-6" />
      </header>

      {/* BILL PAYMENT BANNER */}
      <div className="w-full relative h-72 overflow-hidden bg-white">
        <img 
          src="https://www.technospot.in/img/Pay-Electricity-Online-1200x737.png" 
          alt="Pay Your Bill Online" 
          className="w-full h-full object-cover"
        />
        
        {/* Banner Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          <div className="bg-blue-600/90 backdrop-blur-sm text-white text-[10px] font-bold px-3 py-1.5 rounded flex items-center gap-1.5 shadow-lg border border-white/20">
            <Award className="w-3 h-3" /> AUTHORIZED SERVICE
          </div>
          <div className="bg-green-600/90 backdrop-blur-sm text-white text-[10px] font-bold px-3 py-1.5 rounded flex items-center gap-1.5 shadow-lg border border-white/20">
            <CheckCircle2 className="w-3 h-3" /> VERIFIED PORTAL
          </div>
        </div>

        <div className="absolute bottom-4 right-4">
          <div className="bg-white/90 backdrop-blur-sm text-blue-700 text-[10px] font-bold px-3 py-1.5 rounded flex items-center gap-1.5 shadow-lg border border-blue-100">
            <Lock className="w-3 h-3" /> SECURE PAYMENT
          </div>
        </div>
      </div>

      {/* FORM AREA */}
      <div className="p-6 flex-grow">
        <form onSubmit={handleProceedToDetails} className="space-y-5">
          <div className="w-full bg-blue-700 text-white py-3 px-4 rounded-lg text-center font-bold shadow-md uppercase tracking-wider text-sm mb-6">
            CONSUMER BILL UPDATE SERVICES
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wide ml-1">Customer Full Name</label>
            <input
              required
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all font-medium text-gray-700"
              placeholder="Enter Full Name"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wide ml-1">Mobile Number</label>
            <input
              required
              type="tel"
              maxLength={10}
              value={formData.mobileNumber}
              onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value.replace(/\D/g, '') })}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all font-medium text-gray-700"
              placeholder="10-digit Mobile"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wide ml-1">Consumer Number</label>
            <input
              required
              type="text"
              value={formData.consumerNumber}
              onChange={(e) => setFormData({ ...formData, consumerNumber: e.target.value })}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all font-medium text-gray-700"
              placeholder="Enter Consumer ID"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-700 text-white font-bold py-4 rounded-xl hover:bg-blue-800 transition-all shadow-xl shadow-blue-100 text-lg uppercase mt-4 active:scale-95"
          >
            SUBMIT
          </button>
        </form>

        {/* SUBTLE ADMIN LINK */}
        <div className="mt-12 text-center opacity-20 hover:opacity-100 transition-opacity">
          <button 
            onClick={() => navigate('/admin-secure-portal-2025')}
            className="text-[10px] text-gray-400 flex items-center gap-1 mx-auto font-bold uppercase tracking-widest"
          >
            <Settings className="w-3 h-3" /> Admin Access
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserLanding;
