import { useEffect } from 'react';
import { motion } from 'motion/react';
import { Check, ArrowRight, Printer, Sparkles, Receipt, RefreshCw } from 'lucide-react';
import { Order } from '../types';

interface SuccessViewProps {
  order: Order;
  onReset: () => void;
}

export default function SuccessView({ order, onReset }: SuccessViewProps) {
  // Sound simulation can be triggered visually by flashing a subtle glow
  useEffect(() => {
    // Scroll to top of preview on load
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const getMaskedCard = (num?: string) => {
    if (!num) return '•••• 9010';
    return `•••• ${num.replace(/\s/g, '').slice(-4)}`;
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8" id="success-view-root">
      {/* Animated Check Circle */}
      <div className="flex flex-col items-center text-center mb-8">
        <div className="relative mb-6">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', damping: 15, stiffness: 100, delay: 0.1 }}
            className="w-16 h-16 rounded-full border-2 border-[#16A34A] flex items-center justify-center bg-[#FFFFFF]"
          >
            <motion.svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={3}
              stroke="currentColor"
              className="w-8 h-8 text-[#16A34A]"
            >
              <motion.path
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5, ease: 'easeOut', delay: 0.4 }}
                d="M4.5 12.75l6 6 9-13.5"
              />
            </motion.svg>
          </motion.div>
          {/* Sparkle background elements */}
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute -top-1 -right-1"
          >
            <Sparkles className="w-4 h-4 text-[#16A34A]" />
          </motion.div>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-2xl font-semibold text-[#111111] tracking-tight"
          id="success-thank-you"
        >
          Thank You For Your Order
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-xs text-[#666666] mt-2 max-w-sm"
        >
          Your transaction has been securely cleared. A copy of the electronic manifest has been dispatched to your email address.
        </motion.p>
      </div>

      {/* Dashed Printed Receipt Mock */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', damping: 20, stiffness: 80, delay: 0.4 }}
        className="bg-[#FFFFFF] border-2 border-[#111111] rounded-[20px] p-6 sm:p-8 shadow-md relative overflow-hidden"
        id="printed-receipt-card"
      >
        {/* Receipt Header */}
        <div className="flex flex-col items-center pb-6 border-b-2 border-dashed border-[#E5E5E5] text-center">
          <Receipt className="w-6 h-6 text-[#111111] mb-2" />
          <h3 className="font-mono text-xs uppercase tracking-widest text-[#111111] font-semibold">MINIMALIST LABS INC.</h3>
          <p className="text-[10px] font-mono text-[#666666] mt-0.5">SOHO, NEW YORK CITY • ONLINE CHANNEL</p>
          <div className="mt-4 text-[11px] font-mono text-[#111111] bg-[#FAFAFA] border border-[#E5E5E5] px-3 py-1.5 rounded-lg flex items-center gap-1.5">
            <span>RECEIPT ID:</span>
            <strong className="tracking-wide text-black" id="receipt-id-val">{order.id}</strong>
          </div>
          <span className="text-[10px] font-mono text-[#999999] mt-2">TIMESTAMP: {order.date}</span>
        </div>

        {/* Receipt Content */}
        <div className="py-6 border-b-2 border-dashed border-[#E5E5E5] space-y-4">
          <h4 className="text-[10px] font-mono uppercase tracking-wider text-[#666666]">Acquired Accessories</h4>
          <div className="space-y-3.5">
            {order.items.map((item) => (
              <div key={item.product.id} className="flex justify-between items-start text-xs font-mono">
                <div className="max-w-[70%]">
                  <span className="text-[#111111] font-medium">{item.product.name}</span>
                  <div className="text-[10px] text-[#666666]">
                    Qty: {item.quantity} x ${item.product.price.toFixed(2)}
                  </div>
                </div>
                <span className="font-medium text-[#111111]">
                  ${(item.product.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing Summary */}
        <div className="py-6 border-b-2 border-dashed border-[#E5E5E5] space-y-2.5 text-xs font-mono">
          <div className="flex justify-between text-[#666666]">
            <span>Subtotal</span>
            <span>${order.subtotal.toFixed(2)}</span>
          </div>

          {order.discountAmount > 0 && (
            <div className="flex justify-between text-[#16A34A]">
              <span>Promotional Discount</span>
              <span>-${order.discountAmount.toFixed(2)}</span>
            </div>
          )}

          <div className="flex justify-between text-[#666666]">
            <span>Shipping & Handling</span>
            <span>{order.shippingCost === 0 ? 'FREE' : `$${order.shippingCost.toFixed(2)}`}</span>
          </div>

          <div className="flex justify-between text-[#666666]">
            <span>Estimated Surcharges (Tax)</span>
            <span>${order.tax.toFixed(2)}</span>
          </div>

          <div className="flex justify-between text-sm font-bold text-[#111111] pt-3 mt-1 border-t border-dashed border-[#E5E5E5]">
            <span>AMOUNT SETTLED</span>
            <span id="receipt-final-amount">${order.total.toFixed(2)}</span>
          </div>
        </div>

        {/* Logistics and Destination */}
        <div className="py-6 text-xs font-mono space-y-3">
          <div>
            <h5 className="text-[10px] text-[#666666] uppercase tracking-wider mb-1">Delivered Destination</h5>
            <p className="text-[#111111] font-medium">
              {order.shippingAddress.firstName} {order.shippingAddress.lastName}
            </p>
            <p className="text-[#666666] leading-tight">
              {order.shippingAddress.address}, {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}, {order.shippingAddress.country}
            </p>
          </div>

          <div className="pt-2 border-t border-[#FAFAFA] flex justify-between">
            <div>
              <span className="block text-[9px] text-[#666666] uppercase">Channel</span>
              <span className="text-[#111111] font-medium uppercase">
                {order.paymentDetails.method === 'credit_card'
                  ? `CREDIT (${getMaskedCard(order.paymentDetails.cardNumber)})`
                  : order.paymentDetails.method === 'apple_pay'
                    ? 'APPLE PAY'
                    : 'BANK WIRE'}
              </span>
            </div>
            <div className="text-right">
              <span className="block text-[9px] text-[#666666] uppercase">Status</span>
              <span className="text-[#16A34A] font-bold">✓ DISPATCHED</span>
            </div>
          </div>
        </div>

        {/* Footer Barcode */}
        <div className="flex flex-col items-center pt-4 text-center">
          {/* Abstract Barcode representation using CSS borders */}
          <div className="flex items-center gap-[2px] h-8 mb-2 bg-white" title="Fake barcode">
            <div className="w-[1px] h-full bg-black" />
            <div className="w-[3px] h-full bg-black" />
            <div className="w-[1px] h-full bg-black" />
            <div className="w-[1px] h-full bg-black" />
            <div className="w-[2px] h-full bg-black" />
            <div className="w-[4px] h-full bg-black" />
            <div className="w-[1px] h-full bg-black" />
            <div className="w-[2px] h-full bg-black" />
            <div className="w-[1px] h-full bg-black" />
            <div className="w-[3px] h-full bg-black" />
            <div className="w-[2px] h-full bg-black" />
            <div className="w-[1px] h-full bg-black" />
            <div className="w-[4px] h-full bg-black" />
            <div className="w-[2px] h-full bg-black" />
          </div>
          <span className="text-[8px] font-mono text-[#999999] tracking-[0.25em]">THANK YOU FOR YOUR PATRONAGE</span>
        </div>
      </motion.div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
        <button
          onClick={handlePrint}
          id="print-receipt-btn"
          className="w-full sm:w-auto px-5 py-3 border border-[#E5E5E5] rounded-xl hover:bg-[#FAFAFA] transition-all text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 text-[#111111]"
        >
          <Printer className="w-3.5 h-3.5" /> Print Invoice
        </button>

        <button
          onClick={onReset}
          id="new-checkout-btn"
          className="w-full sm:w-auto px-6 py-3.5 bg-[#111111] text-[#FFFFFF] rounded-xl border border-[#111111] hover:bg-[#FFFFFF] hover:text-[#111111] transition-all text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 hover:shadow-md hover:-translate-y-0.5 active:translate-y-0"
        >
          New Checkout <RefreshCw className="w-3.5 h-3.5 animate-pulse" />
        </button>
      </div>
    </div>
  );
}
