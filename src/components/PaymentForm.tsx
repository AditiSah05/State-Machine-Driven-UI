import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, CreditCard, Landmark, Fingerprint, Sparkles } from 'lucide-react';
import { PaymentDetails, PaymentMethod } from '../types';

interface PaymentFormProps {
  paymentDetails: PaymentDetails;
  onUpdatePayment: (details: PaymentDetails) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function PaymentForm({
  paymentDetails,
  onUpdatePayment,
  onNext,
  onBack
}: PaymentFormProps) {
  const [method, setMethod] = useState<PaymentMethod>(paymentDetails.method || 'credit_card');
  const [cardName, setCardName] = useState(paymentDetails.cardholderName || '');
  const [cardNumber, setCardNumber] = useState(paymentDetails.cardNumber || '');
  const [expiry, setExpiry] = useState(paymentDetails.expiryDate || '');
  const [cvv, setCvv] = useState(paymentDetails.cvv || '');
  const [isFlipped, setIsFlipped] = useState(false);
  const [applePayAuthorizing, setApplePayAuthorizing] = useState(false);
  const [applePayAuthorized, setApplePayAuthorized] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Formatting card number: 1234 5678 1234 5678
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 16) value = value.slice(0, 16);
    const matches = value.match(/\d{1,4}/g);
    const formatted = matches ? matches.join(' ') : '';
    setCardNumber(formatted);
    setErrors(prev => ({ ...prev, cardNumber: '' }));
  };

  // Formatting expiry: MM/YY
  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 4) value = value.slice(0, 4);
    if (value.length > 2) {
      value = `${value.slice(0, 2)}/${value.slice(2)}`;
    }
    setExpiry(value);
    setErrors(prev => ({ ...prev, expiry: '' }));
  };

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 3);
    setCvv(value);
    setErrors(prev => ({ ...prev, cvv: '' }));
  };

  const handleAutofillCard = () => {
    setCardName('Jonathan Ive');
    setCardNumber('4000 1234 5678 9010');
    setExpiry('12/29');
    setCvv('198');
    setErrors({});
  };

  const triggerApplePay = () => {
    setApplePayAuthorizing(true);
    setTimeout(() => {
      setApplePayAuthorizing(false);
      setApplePayAuthorized(true);
      // Automatically advance step shortly after authorizing
      setTimeout(() => {
        onUpdatePayment({ method: 'apple_pay' });
        onNext();
      }, 1200);
    }, 2000);
  };

  const validate = (): boolean => {
    if (method === 'apple_pay') {
      if (!applePayAuthorized) {
        setErrors({ applePay: 'Please authorize Apple Pay to proceed' });
        return false;
      }
      return true;
    }

    if (method === 'wire_transfer') {
      return true;
    }

    // Credit Card validation
    const newErrors: Record<string, string> = {};
    if (!cardName.trim()) newErrors.cardName = 'Cardholder name is required';
    if (cardNumber.replace(/\s/g, '').length !== 16) {
      newErrors.cardNumber = 'Provide a valid 16-digit card number';
    }
    
    // Simple expiry validation
    if (!/^\d{2}\/\d{2}$/.test(expiry)) {
      newErrors.expiry = 'Use MM/YY format';
    } else {
      const [m, y] = expiry.split('/').map(Number);
      if (m < 1 || m > 12) newErrors.expiry = 'Invalid month';
    }

    if (cvv.length !== 3) newErrors.cvv = '3-digit CVV required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onUpdatePayment({
        method,
        cardholderName: method === 'credit_card' ? cardName : undefined,
        cardNumber: method === 'credit_card' ? cardNumber : undefined,
        expiryDate: method === 'credit_card' ? expiry : undefined,
        cvv: method === 'credit_card' ? cvv : undefined
      });
      onNext();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className="max-w-3xl mx-auto px-4"
      id="payment-form-container"
    >
      <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-[20px] p-6 sm:p-8 shadow-sm">
        {/* Step Header */}
        <div className="mb-6 pb-4 border-b border-[#E5E5E5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-medium text-[#111111] tracking-tight">Payment Method</h2>
            <p className="text-xs text-[#666666] mt-1">Select a secure settlement pipeline for your premium products.</p>
          </div>

          {method === 'credit_card' && (
            <button
              type="button"
              id="autofill-card-btn"
              onClick={handleAutofillCard}
              className="flex items-center gap-1.5 self-start sm:self-center px-3 py-1.5 rounded-lg border border-[#111111] hover:bg-[#111111] hover:text-[#FFFFFF] transition-all text-xs font-mono"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Use Black Card</span>
            </button>
          )}
        </div>

        {/* Method Selector Tabs */}
        <div className="grid grid-cols-3 gap-3 mb-8" id="payment-method-selector">
          <button
            type="button"
            id="pay-tab-card"
            onClick={() => { setMethod('credit_card'); setErrors({}); }}
            className={`
              py-3.5 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all
              ${method === 'credit_card'
                ? 'border-[#111111] bg-[#111111] text-[#FFFFFF] shadow-md font-medium'
                : 'border-[#E5E5E5] bg-[#FFFFFF] text-[#666666] hover:bg-[#FAFAFA] hover:text-[#111111]'
              }
            `}
          >
            <CreditCard className="w-4 h-4" />
            <span className="text-[10px] font-mono uppercase tracking-wider">Credit Card</span>
          </button>

          <button
            type="button"
            id="pay-tab-apple"
            onClick={() => { setMethod('apple_pay'); setErrors({}); }}
            className={`
              py-3.5 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all
              ${method === 'apple_pay'
                ? 'border-[#111111] bg-[#111111] text-[#FFFFFF] shadow-md font-medium'
                : 'border-[#E5E5E5] bg-[#FFFFFF] text-[#666666] hover:bg-[#FAFAFA] hover:text-[#111111]'
              }
            `}
          >
            <Fingerprint className="w-4 h-4" />
            <span className="text-[10px] font-mono uppercase tracking-wider">Apple Pay</span>
          </button>

          <button
            type="button"
            id="pay-tab-wire"
            onClick={() => { setMethod('wire_transfer'); setErrors({}); }}
            className={`
              py-3.5 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all
              ${method === 'wire_transfer'
                ? 'border-[#111111] bg-[#111111] text-[#FFFFFF] shadow-md font-medium'
                : 'border-[#E5E5E5] bg-[#FFFFFF] text-[#666666] hover:bg-[#FAFAFA] hover:text-[#111111]'
              }
            `}
          >
            <Landmark className="w-4 h-4" />
            <span className="text-[10px] font-mono uppercase tracking-wider">Bank Wire</span>
          </button>
        </div>

        {/* Form Body based on selection */}
        <form onSubmit={handleSubmit}>
          <AnimatePresence mode="wait">
            {/* 1. CREDIT CARD PIPELINE */}
            {method === 'credit_card' && (
              <motion.div
                key="credit-card-form"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                {/* 3D Minimal Card Preview Container */}
                <div className="flex justify-center mb-8 perspective-[1000px]">
                  <motion.div
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="relative w-full max-w-[340px] h-[200px] rounded-2xl cursor-pointer preserve-3d"
                    onClick={() => setIsFlipped(!isFlipped)}
                  >
                    {/* Front of Card */}
                    <div className="absolute inset-0 w-full h-full bg-[#FFFFFF] border-2 border-[#111111] rounded-2xl p-6 flex flex-col justify-between backface-hidden shadow-md">
                      <div className="flex justify-between items-start">
                        <span className="font-mono text-xs text-[#111111] tracking-wider font-semibold">MINIMALIST BLACK CARD</span>
                        <div className="w-8 h-6 bg-[#111111] rounded opacity-90 flex items-center justify-center text-[8px] text-white font-mono">CHIP</div>
                      </div>

                      <div className="my-2">
                        <span className="font-mono text-base tracking-[0.18em] text-[#111111]">
                          {cardNumber || '•••• •••• •••• ••••'}
                        </span>
                      </div>

                      <div className="flex justify-between items-end">
                        <div>
                          <span className="block text-[8px] font-mono text-[#666666] uppercase">Cardholder</span>
                          <span className="font-mono text-xs uppercase tracking-wider text-[#111111] truncate max-w-[180px] block">
                            {cardName || 'JONY IVE'}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="block text-[8px] font-mono text-[#666666] uppercase">Expiry</span>
                          <span className="font-mono text-xs text-[#111111]">
                            {expiry || 'MM/YY'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Back of Card */}
                    <div className="absolute inset-0 w-full h-full bg-[#111111] text-[#FFFFFF] rounded-2xl p-6 flex flex-col justify-between backface-hidden [transform:rotateY(180deg)] shadow-lg">
                      <div className="w-full h-8 bg-[#333333] -mx-6 mt-1" />
                      
                      <div className="flex items-center justify-end gap-2 pr-2">
                        <span className="text-[8px] font-mono text-gray-400">AUTHORIZED SIGNATURE</span>
                        <div className="w-14 h-7 bg-white text-black flex items-center justify-center font-mono text-xs font-semibold rounded italic px-2">
                          {cvv || '•••'}
                        </div>
                      </div>

                      <div className="text-[7px] font-mono text-gray-400 tracking-tight leading-none text-center">
                        This card is electronic dummy value generated exclusively for premium UI/UX prototyping.
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Card Fields */}
                <div className="space-y-4 max-w-lg mx-auto">
                  <div>
                    <label className="block text-[11px] font-mono text-[#666666] uppercase mb-1.5">Cardholder Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Jonathan Ive"
                      value={cardName}
                      onChange={(e) => { setCardName(e.target.value); setErrors(prev => ({ ...prev, cardName: '' })); }}
                      onFocus={() => setIsFlipped(false)}
                      className={`w-full px-3.5 py-2.5 text-sm border ${errors.cardName ? 'border-[#DC2626]' : 'border-[#E5E5E5] focus:border-[#111111]'} rounded-xl focus:outline-none bg-[#FFFFFF] transition-colors`}
                      id="cardholder-name-input"
                    />
                    {errors.cardName && <p className="text-[10px] text-[#DC2626] mt-1 font-mono">{errors.cardName}</p>}
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono text-[#666666] uppercase mb-1.5">Card Number</label>
                    <input
                      type="text"
                      placeholder="4000 1234 5678 9010"
                      value={cardNumber}
                      onChange={handleCardNumberChange}
                      onFocus={() => setIsFlipped(false)}
                      className={`w-full px-3.5 py-2.5 text-sm font-mono border ${errors.cardNumber ? 'border-[#DC2626]' : 'border-[#E5E5E5] focus:border-[#111111]'} rounded-xl focus:outline-none bg-[#FFFFFF] transition-colors`}
                      id="card-number-input"
                    />
                    {errors.cardNumber && <p className="text-[10px] text-[#DC2626] mt-1 font-mono">{errors.cardNumber}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-mono text-[#666666] uppercase mb-1.5">Expiration Date</label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        value={expiry}
                        onChange={handleExpiryChange}
                        onFocus={() => setIsFlipped(false)}
                        className={`w-full px-3.5 py-2.5 text-sm font-mono border ${errors.expiry ? 'border-[#DC2626]' : 'border-[#E5E5E5] focus:border-[#111111]'} rounded-xl focus:outline-none bg-[#FFFFFF] transition-colors`}
                        id="card-expiry-input"
                      />
                      {errors.expiry && <p className="text-[10px] text-[#DC2626] mt-1 font-mono">{errors.expiry}</p>}
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono text-[#666666] uppercase mb-1.5">CVV Code</label>
                      <input
                        type="password"
                        placeholder="•••"
                        value={cvv}
                        onChange={handleCvvChange}
                        onFocus={() => setIsFlipped(true)}
                        onBlur={() => setIsFlipped(false)}
                        className={`w-full px-3.5 py-2.5 text-sm font-mono border ${errors.cvv ? 'border-[#DC2626]' : 'border-[#E5E5E5] focus:border-[#111111]'} rounded-xl focus:outline-none bg-[#FFFFFF] transition-colors`}
                        id="card-cvv-input"
                      />
                      {errors.cvv && <p className="text-[10px] text-[#DC2626] mt-1 font-mono">{errors.cvv}</p>}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* 2. APPLE PAY INTEGRATION */}
            {method === 'apple_pay' && (
              <motion.div
                key="apple-pay-form"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="py-12 flex flex-col items-center justify-center text-center space-y-6"
              >
                <div className="p-4 rounded-full border border-[#E5E5E5] bg-[#FAFAFA]">
                  <Fingerprint className={`w-12 h-12 ${applePayAuthorized ? 'text-[#16A34A]' : 'text-[#111111]'}`} />
                </div>

                <div className="max-w-md">
                  <h3 className="text-base font-medium text-[#111111]">Biometric Verification</h3>
                  <p className="text-xs text-[#666666] mt-1.5">
                    Authorize the secure token exchange with Apple Pay biometric simulation. No actual cards will be charged.
                  </p>
                </div>

                <button
                  type="button"
                  id="simulate-apple-pay-btn"
                  disabled={applePayAuthorizing || applePayAuthorized}
                  onClick={triggerApplePay}
                  className={`
                    px-8 py-3.5 rounded-xl text-xs font-mono uppercase tracking-wider border flex items-center gap-2.5 transition-all
                    ${applePayAuthorized
                      ? 'bg-[#16A34A]/10 text-[#16A34A] border-[#16A34A]'
                      : 'bg-[#111111] text-[#FFFFFF] border-[#111111] hover:bg-[#FFFFFF] hover:text-[#111111] hover:shadow-lg'
                    }
                  `}
                >
                  {applePayAuthorizing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                      <span>Authorizing...</span>
                    </>
                  ) : applePayAuthorized ? (
                    <span>✓ Authorized</span>
                  ) : (
                    <span>Pay with Apple Pay</span>
                  )}
                </button>
                {errors.applePay && <p className="text-[11px] text-[#DC2626] font-mono">{errors.applePay}</p>}
              </motion.div>
            )}

            {/* 3. WIRE TRANSFER */}
            {method === 'wire_transfer' && (
              <motion.div
                key="wire-transfer-form"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-6 py-6"
              >
                <div className="bg-[#FAFAFA] border border-[#E5E5E5] rounded-[20px] p-6 max-w-lg mx-auto">
                  <h3 className="text-xs font-semibold text-[#111111] font-mono uppercase tracking-wider mb-4 flex items-center gap-2">
                    <Landmark className="w-4 h-4" /> Bank Account Credentials
                  </h3>
                  <div className="space-y-3.5 text-xs font-mono text-[#666666]">
                    <div className="flex justify-between py-1.5 border-b border-dashed border-[#E5E5E5]">
                      <span>Beneficiary</span>
                      <span className="text-[#111111] font-semibold">MINIMALIST LABS INC.</span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-dashed border-[#E5E5E5]">
                      <span>Bank Institution</span>
                      <span className="text-[#111111] font-semibold">FEDERAL LUXURY TRUST</span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-dashed border-[#E5E5E5]">
                      <span>Routing / Swift Code</span>
                      <span className="text-[#111111] font-semibold">FLUXUSNY33</span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-dashed border-[#E5E5E5]">
                      <span>Account Number</span>
                      <span className="text-[#111111] font-semibold">0049 8219 9904</span>
                    </div>
                  </div>
                  <div className="mt-5 p-3.5 border border-[#E5E5E5] rounded-xl bg-white text-[11px] text-[#666666] leading-relaxed">
                    💡 <strong>Instructions:</strong> Please execute a bank transfer of the total invoice amount referencing your customer email. The order will be held pending wire clearance.
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom Navigation */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 mt-8 border-t border-[#E5E5E5]">
            <button
              type="button"
              id="back-to-shipping-btn"
              onClick={onBack}
              className="w-full sm:w-auto px-5 py-3 border border-[#E5E5E5] rounded-xl hover:bg-[#FAFAFA] transition-all text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 text-[#111111]"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Shipping
            </button>

            <button
              type="submit"
              id="proceed-to-review-btn"
              className="w-full sm:w-auto px-6 py-3.5 bg-[#111111] text-[#FFFFFF] rounded-xl border border-[#111111] hover:bg-[#FFFFFF] hover:text-[#111111] transition-all text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 hover:shadow-md hover:-translate-y-0.5 active:translate-y-0"
            >
              Review Order <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
}
