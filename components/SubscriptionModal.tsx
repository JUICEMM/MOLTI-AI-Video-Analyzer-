import React, { useState } from 'react';

interface SubscriptionModalProps {
  onClose: () => void;
}

const SubscriptionModal: React.FC<SubscriptionModalProps> = ({ onClose }) => {
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  const handleSubscription = () => {
    setIsProcessingPayment(true);

    // --- ECPay Integration ---
    // In a production environment, your backend would generate this data and the
    // crucial CheckMacValue signature to ensure transaction integrity.
    
    // Helper to format date to "YYYY/MM/DD HH:mm:ss"
    const formatDate = (date: Date) => {
      const pad = (num: number) => num.toString().padStart(2, '0');
      return `${date.getFullYear()}/${pad(date.getMonth() + 1)}/${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
    };

    const paymentData = {
      // Use ECPay's official testing MerchantID
      MerchantID: '2000132', 
      // Unique order number for each transaction
      MerchantTradeNo: `MOLTI${Date.now()}`, 
      MerchantTradeDate: formatDate(new Date()),
      PaymentType: 'aio',
      // Subscription price (in NTD)
      TotalAmount: '299', 
      TradeDesc: 'MOLTI AI Premium Subscription',
      ItemName: 'MOLTI AI Premium - Monthly Plan',
      // The URL ECPay redirects to after payment is complete.
      ReturnURL: window.location.origin, 
      ChoosePayment: 'Credit',
      EncryptType: '1',
      // CRITICAL: This signature must be generated on your server using your
      // HashKey and HashIV. This is a placeholder for client-side demonstration.
      // The transaction will fail on ECPay's side without a valid server-generated signature.
      CheckMacValue: 'DUMMY_SIGNATURE',
    };

    // Create a hidden form to post data to ECPay's staging server
    const form = document.createElement('form');
    form.method = 'POST';
    form.action = 'https://payment-stage.ecpay.com.tw/Cashier/AioCheckOut/V5';
    form.style.display = 'none';

    for (const key in paymentData) {
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = key;
      input.value = paymentData[key as keyof typeof paymentData];
      form.appendChild(input);
    }

    document.body.appendChild(form);
    form.submit();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50">
      <div className="bg-slate-800 p-8 rounded-2xl shadow-2xl max-w-lg w-full text-center border border-sky-400 relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-500 hover:text-white" aria-label="Close modal">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <h3 className="text-2xl font-bold text-sky-400 mb-4">Free Analyses Used Up!</h3>
        <p className="text-slate-300 mb-6">You have used your three free analyses for today. Subscribe to MOLTI AI for unlimited analyses and more advanced features!</p>
        {isProcessingPayment ? (
          <div className="flex flex-col items-center">
            <svg className="animate-spin h-8 w-8 text-sky-400 mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p className="text-sky-400 mt-2">Redirecting you to the secure ECPay payment page...</p>
          </div>
        ) : (
          <button
            onClick={handleSubscription}
            className="px-6 py-3 bg-sky-500 hover:bg-sky-600 rounded-full font-bold text-white transition-all duration-300 transform hover:scale-105"
          >
            Proceed to ECPay Payment
          </button>
        )}
      </div>
    </div>
  );
};

export default SubscriptionModal;
