import React from 'react';
const PaymentVerificationLoader=({ text = "Verifying payment..." }) => {
  return (
    <div className="flex flex-col items-center justify-center p-4 min-h-[60vh]">
      <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-500 rounded-full animate-spin"></div>
      <p className="mt-4 text-gray-600 font-medium">{text}</p>
    </div>
  );
};

export default PaymentVerificationLoader;

