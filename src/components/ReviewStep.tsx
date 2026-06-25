import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Check, Edit2, ShieldCheck, ShoppingBag, Truck, CreditCard } from 'lucide-react';
import { CartItem, ShippingAddress, PaymentDetails, PromoCode } from '../types';

interface ReviewStepProps {
  cartItems: CartItem[];
  shippingAddress: ShippingAddress;
  paymentDetails: PaymentDetails;
  appliedPromo: PromoCode | null;
  subtotal: number;
  shippingCost: number;
  tax: number;
  total: number;
  discountAmount: number;
  onBackToShipping: () => void;
  onBackToPayment: () => void;
  onBackToCart: () => void;
  onSubmitOrder: () => void;
}

export default function ReviewStep({
  cartItems,
  shippingAddress,
  paymentDetails,
  appliedPromo,
  subtotal,
  shippingCost,
  tax,
  total,
  discountAmount,
  onBackToShipping,
  onBackToPayment,
  onBackToCart,
  onSubmitOrder
}: ReviewStepProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(true);

  const handlePlaceOrder = () => {
    if (!agreeTerms) return;
    setIsSubmitting(true);
    // Simulate transaction settlement pipeline
    setTimeout(() => {
      setIsSubmitting(false);
      onSubmitOrder();
    }, 1800);
  };

  // Helper to mask credit card: e.g. •••• •••• •••• 9010
  const getMaskedCard = (num?: string) => {
    if (!num) return '•••• •••• •••• ••••';
    const cleanNum = num.replace(/\s/g, '');
    return `•••• •••• •••• ${cleanNum.slice(-4)}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className="max-w-4xl mx-auto px-4"
      id="review-step-container"
    >
      <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-[20px] p-6 sm:p-8 shadow-sm space-y-8">
        <div>
          <h2 className="text-xl font-medium text-[#111111] tracking-tight">Review Your Order</h2>
          <p className="text-xs text-[#666666] mt-1">Verify delivery details, payment allocation, and pricing before committing.</p>
        </div>

        {/* Breakdown Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Shipping Recipient Box */}
          <div className="border border-[#E5E5E5] rounded-xl p-5 relative bg-[#FFFFFF]" id="review-shipping-card">
            <button
              onClick={onBackToShipping}
              className="absolute top-4 right-4 p-1.5 text-[#666666] hover:text-[#111111] hover:bg-[#FAFAFA] rounded border border-transparent hover:border-[#E5E5E5] transition-all"
              id="edit-shipping-btn"
              title="Edit Shipping Address"
            >
              <Edit2 className="w-3.5 h-3.5" />
            </button>

            <h3 className="text-xs font-semibold text-[#111111] font-mono uppercase tracking-wider mb-3.5 flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-[#111111]" /> Shipping Recipient
            </h3>
            <div className="text-xs space-y-1.5 text-[#666666]">
              <p className="font-medium text-[#111111]">
                {shippingAddress.firstName} {shippingAddress.lastName}
              </p>
              <p>{shippingAddress.address}</p>
              {shippingAddress.apartment && <p>{shippingAddress.apartment}</p>}
              <p>
                {shippingAddress.city}, {shippingAddress.state} {shippingAddress.zipCode}
              </p>
              <p>{shippingAddress.country}</p>
              <p className="pt-2 border-t border-dashed border-[#E5E5E5] font-mono text-[10px]">
                {shippingAddress.email} • {shippingAddress.phone}
              </p>
            </div>
          </div>

          {/* Payment Assignment Box */}
          <div className="border border-[#E5E5E5] rounded-xl p-5 relative bg-[#FFFFFF]" id="review-payment-card">
            <button
              onClick={onBackToPayment}
              className="absolute top-4 right-4 p-1.5 text-[#666666] hover:text-[#111111] hover:bg-[#FAFAFA] rounded border border-transparent hover:border-[#E5E5E5] transition-all"
              id="edit-payment-btn"
              title="Edit Payment Method"
            >
              <Edit2 className="w-3.5 h-3.5" />
            </button>

            <h3 className="text-xs font-semibold text-[#111111] font-mono uppercase tracking-wider mb-3.5 flex items-center gap-1.5">
              <CreditCard className="w-4 h-4 text-[#111111]" /> Payment Method
            </h3>
            <div className="text-xs space-y-2 text-[#666666]">
              {paymentDetails.method === 'credit_card' ? (
                <>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-5 border border-[#111111] rounded flex items-center justify-center font-mono text-[8px] font-bold bg-[#111111] text-white">
                      CARD
                    </div>
                    <span className="font-mono text-[#111111] font-medium">
                      {getMaskedCard(paymentDetails.cardNumber)}
                    </span>
                  </div>
                  <p className="text-[11px]">Cardholder: <strong className="text-[#111111] uppercase">{paymentDetails.cardholderName}</strong></p>
                  <p className="text-[11px] font-mono">Expires: {paymentDetails.expiryDate}</p>
                </>
              ) : paymentDetails.method === 'apple_pay' ? (
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-[#111111] text-[#FFFFFF] flex items-center justify-center font-bold">
                    
                  </div>
                  <div>
                    <p className="font-medium text-[#111111]">Apple Pay Express</p>
                    <p className="text-[10px] font-mono text-[#16A34A]">✓ SECURELY BIOMETRIC AUTHORIZED</p>
                  </div>
                </div>
              ) : (
                <div>
                  <p className="font-medium text-[#111111]">Bank Wire Transfer</p>
                  <p className="text-[10px] font-mono text-gray-500 mt-1">HOLD PENDING RECEIPT CONFIRMATION</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bag Content Summary */}
        <div className="border border-[#E5E5E5] rounded-xl p-5 bg-[#FFFFFF]" id="review-items-card">
          <div className="flex justify-between items-center mb-4 pb-2 border-b border-[#E5E5E5]">
            <h3 className="text-xs font-semibold text-[#111111] font-mono uppercase tracking-wider flex items-center gap-1.5">
              <ShoppingBag className="w-4 h-4" /> Selected Items
            </h3>
            <button
              onClick={onBackToCart}
              className="text-[10px] font-mono text-[#666666] hover:text-[#111111] hover:underline"
              id="edit-cart-items-btn"
            >
              Modify Bag
            </button>
          </div>

          <div className="space-y-4 max-h-[180px] overflow-y-auto pr-2">
            {cartItems.map((item) => (
              <div key={item.product.id} className="flex justify-between items-center text-xs">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[11px] text-[#666666] border border-[#E5E5E5] px-1.5 py-0.5 rounded bg-[#FAFAFA]">
                    {item.quantity}x
                  </span>
                  <div>
                    <span className="font-medium text-[#111111]">{item.product.name}</span>
                    <span className="text-[10px] font-mono text-[#666666] ml-2">@ ${item.product.price.toFixed(2)}</span>
                  </div>
                </div>
                <span className="font-mono font-medium text-[#111111]">
                  ${(item.product.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing Summary Final */}
        <div className="bg-[#FAFAFA] border border-[#E5E5E5] rounded-xl p-5 space-y-3.5">
          <div className="flex justify-between text-xs text-[#666666]">
            <span>Products Subtotal</span>
            <span className="font-mono text-[#111111]">${subtotal.toFixed(2)}</span>
          </div>

          {discountAmount > 0 && (
            <div className="flex justify-between text-xs text-[#16A34A] font-mono">
              <span>Applied Discount {appliedPromo && `(${appliedPromo.code})`}</span>
              <span>-${discountAmount.toFixed(2)}</span>
            </div>
          )}

          <div className="flex justify-between text-xs text-[#666666]">
            <span>Secured Shipping</span>
            <span className="font-mono text-[#111111]">
              {shippingCost === 0 ? <span className="text-[#16A34A]">Free</span> : `$${shippingCost.toFixed(2)}`}
            </span>
          </div>

          <div className="flex justify-between text-xs text-[#666666]">
            <span>Sales Surcharges (Tax)</span>
            <span className="font-mono text-[#111111]">${tax.toFixed(2)}</span>
          </div>

          <div className="pt-3 border-t border-dashed border-[#E5E5E5] flex justify-between items-center text-sm font-semibold text-[#111111]">
            <span>Final Settlement Amount</span>
            <span className="font-mono text-lg font-bold" id="final-review-total">${total.toFixed(2)}</span>
          </div>
        </div>

        {/* Safeguards and Place Order */}
        <div className="space-y-4 pt-4">
          <label className="flex items-start gap-3 select-none cursor-pointer">
            <input
              type="checkbox"
              checked={agreeTerms}
              onChange={(e) => setAgreeTerms(e.target.checked)}
              className="mt-0.5 w-4 h-4 border border-[#111111] accent-[#111111] text-[#111111] rounded focus:ring-0"
              id="agree-terms-checkbox"
            />
            <span className="text-[11px] text-[#666666] leading-snug">
              I authorize the charge of ${total.toFixed(2)} to my specified payment allocation. I agree to the{' '}
              <a href="#" className="text-[#111111] underline">Terms of Service</a> and{' '}
              <a href="#" className="text-[#111111] underline">Security Privacy Policies</a>.
            </span>
          </label>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <button
              type="button"
              id="review-back-to-payment-btn"
              disabled={isSubmitting}
              onClick={onBackToPayment}
              className="w-full sm:w-auto px-5 py-3 border border-[#E5E5E5] rounded-xl hover:bg-[#FAFAFA] transition-all text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 text-[#111111]"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Adjust Payment
            </button>

            <button
              type="button"
              id="place-order-final-btn"
              disabled={isSubmitting || !agreeTerms}
              onClick={handlePlaceOrder}
              className={`
                flex-1 w-full py-4 rounded-xl text-xs font-mono uppercase tracking-widest flex items-center justify-center gap-2 border transition-all duration-300
                ${isSubmitting || !agreeTerms
                  ? 'bg-[#FAFAFA] text-[#CCCCCC] border-[#E5E5E5] cursor-not-allowed'
                  : 'bg-[#111111] text-[#FFFFFF] border-[#111111] hover:bg-[#FFFFFF] hover:text-[#111111] hover:shadow-xl hover:-translate-y-0.5'
                }
              `}
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  <span>Clearing Transaction...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" /> Complete Secure Order
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
