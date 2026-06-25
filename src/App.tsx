import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { History, ShoppingBag, ShieldAlert, CreditCard, Sparkles, Clock, Globe } from 'lucide-react';

import { LUXURY_PRODUCTS, MOCK_PROMO_CODES } from './data/products';
import { CartItem, Product, ShippingAddress, PaymentDetails, PromoCode, Order, CheckoutStep } from './types';

import CheckoutSteps from './components/CheckoutSteps';
import ProductSummary from './components/ProductSummary';
import ShippingForm from './components/ShippingForm';
import PaymentForm from './components/PaymentForm';
import ReviewStep from './components/ReviewStep';
import SuccessView from './components/SuccessView';
import OrderHistory from './components/OrderHistory';
import PolicyModal, { PolicyType } from './components/PolicyModal';

const INITIAL_SHIPPING: ShippingAddress = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  address: '',
  apartment: '',
  city: '',
  state: '',
  zipCode: '',
  country: ''
};

const INITIAL_PAYMENT: PaymentDetails = {
  method: 'credit_card',
  cardholderName: '',
  cardNumber: '',
  expiryDate: '',
  cvv: ''
};

export default function App() {
  // Setup state
  const [currentStep, setCurrentStep] = useState<CheckoutStep>('cart');
  const [completedSteps, setCompletedSteps] = useState<CheckoutStep[]>([]);
  
  // Set up cart with initial premium items to deliver a high-quality "ready to check out" preview
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { product: LUXURY_PRODUCTS[0], quantity: 1 }, // Mono Wireless Keyboard
    { product: LUXURY_PRODUCTS[3], quantity: 1 }  // Machined Ballpoint Pen
  ]);

  const [shippingAddress, setShippingAddress] = useState<ShippingAddress>(INITIAL_SHIPPING);
  const [paymentDetails, setPaymentDetails] = useState<PaymentDetails>(INITIAL_PAYMENT);
  const [appliedPromo, setAppliedPromo] = useState<PromoCode | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [activeSuccessOrder, setActiveSuccessOrder] = useState<Order | null>(null);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [activePolicy, setActivePolicy] = useState<PolicyType | null>(null);
  const [isPolicyOpen, setIsPolicyOpen] = useState(false);
  
  // UTC clock state
  const [currentTime, setCurrentTime] = useState<string>('');

  // Clock ticks every second
  useEffect(() => {
    const formatTime = () => {
      const now = new Date();
      return now.toUTCString().replace('GMT', 'UTC');
    };
    setCurrentTime(formatTime());
    const interval = setInterval(() => {
      setCurrentTime(formatTime());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Retrieve past orders on load
  useEffect(() => {
    const saved = localStorage.getItem('minimal_checkout_orders');
    if (saved) {
      try {
        setOrders(JSON.parse(saved));
      } catch (e) {
        console.error('Failed parsing orders from localStorage', e);
      }
    }
  }, []);

  // Pricing math helpers
  const subtotal = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  
  let discountAmount = 0;
  if (appliedPromo) {
    if (appliedPromo.discountType === 'percentage') {
      discountAmount = subtotal * (appliedPromo.value / 100);
    } else if (appliedPromo.discountType === 'fixed') {
      discountAmount = Math.min(subtotal, appliedPromo.value);
    }
  }

  // Free shipping code check
  const shippingCost = (subtotal === 0 || appliedPromo?.code === 'FREESHIP') ? 0 : 15.00;
  const taxableIncome = Math.max(0, subtotal - discountAmount);
  const tax = taxableIncome * 0.0875; // 8.75% New York luxury tax rate
  const total = taxableIncome + shippingCost + tax;

  // Cart actions
  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        // Limit to available stock
        const newQty = Math.min(product.quantityAvailable, existing.quantity + 1);
        return prev.map((item) => item.product.id === product.id ? { ...item, quantity: newQty } : item);
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.product.id === productId) {
          const targetQty = item.quantity + delta;
          const allowedQty = Math.max(1, Math.min(item.product.quantityAvailable, targetQty));
          return { ...item, quantity: allowedQty };
        }
        return item;
      })
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  // Promo operations
  const handleApplyPromo = (code: string) => {
    const match = MOCK_PROMO_CODES.find((c) => c.code === code);
    if (match) {
      setAppliedPromo(match);
      setPromoError(null);
    } else {
      setPromoError('The promotion code entered is invalid.');
      setAppliedPromo(null);
    }
  };

  const handleRemovePromo = () => {
    setAppliedPromo(null);
    setPromoError(null);
  };

  // Steps navigation helpers
  const advanceTo = (step: CheckoutStep) => {
    setCompletedSteps((prev) => {
      if (!prev.includes(currentStep)) {
        return [...prev, currentStep];
      }
      return prev;
    });
    setCurrentStep(step);
  };

  const handleStepClick = (step: CheckoutStep) => {
    // Only allow navigating to steps that are already completed, or the current step
    if (completedSteps.includes(step) || step === 'cart') {
      setCurrentStep(step);
    }
  };

  // Order placing finalized
  const handleSubmitOrder = () => {
    const randomId = `ML-${Math.floor(10000 + Math.random() * 90000)}-US`;
    const newOrder: Order = {
      id: randomId,
      date: new Date().toLocaleString('en-US', { timeZone: 'UTC' }) + ' UTC',
      items: [...cartItems],
      shippingAddress,
      paymentDetails,
      subtotal,
      discountAmount,
      shippingCost,
      tax,
      total,
      status: 'completed'
    };

    // Save order
    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    localStorage.setItem('minimal_checkout_orders', JSON.stringify(updatedOrders));

    setActiveSuccessOrder(newOrder);
    
    // Set all steps as completed and go to success
    setCompletedSteps(['cart', 'shipping', 'payment', 'review', 'success']);
    setCurrentStep('success');
  };

  // Reset to checkout again
  const handleResetSession = () => {
    setCartItems([
      { product: LUXURY_PRODUCTS[1], quantity: 1 }, // E-Ink Desk Calendar
      { product: LUXURY_PRODUCTS[4], quantity: 1 }  // Architect Felt Desk Pad
    ]);
    setShippingAddress(INITIAL_SHIPPING);
    setPaymentDetails(INITIAL_PAYMENT);
    setAppliedPromo(null);
    setPromoError(null);
    setActiveSuccessOrder(null);
    setCompletedSteps([]);
    setCurrentStep('cart');
  };

  const handleClearHistory = () => {
    setOrders([]);
    localStorage.removeItem('minimal_checkout_orders');
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] flex flex-col justify-between" id="app-root-container">
      {/* 1. TOP HEADER BAR */}
      <header className="h-20 border-b border-[#E5E5E5] bg-[#FFFFFF] sticky top-0 z-40 px-4 sm:px-12 flex items-center">
        <div className="w-full flex items-center justify-between">
          {/* Logo element */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-[#111111] rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 bg-white rounded-sm"></div>
            </div>
            <span className="font-semibold text-lg tracking-tight text-[#111111] font-sans">PARALLEL</span>
          </div>

          {/* Real-time UTC clock */}
          <div className="hidden md:flex items-center gap-2 text-[10px] font-mono text-[#666666]">
            <Clock className="w-3.5 h-3.5" />
            <span id="utc-clock-display" className="tabular-nums">
              {currentTime || 'Syncing UTC timeline...'}
            </span>
          </div>

          {/* Action Trigger for History Deck */}
          <button
            id="open-history-btn"
            onClick={() => setIsHistoryOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E5E5E5] hover:border-[#111111] bg-[#FFFFFF] hover:bg-[#FAFAFA] transition-all text-[11px] font-mono"
          >
            <History className="w-3.5 h-3.5 text-[#111111]" />
            <span className="hidden sm:inline">Order Log</span>
            <span className="bg-[#111111] text-white rounded-full px-1.5 py-0.2 text-[9px] font-bold">
              {orders.length}
            </span>
          </button>
        </div>
      </header>

      {/* 2. CORE STEPPER COMPONENT */}
      <div className="pt-8">
        {currentStep !== 'success' && (
          <CheckoutSteps
            currentStep={currentStep}
            onStepClick={handleStepClick}
            completedSteps={completedSteps}
          />
        )}
      </div>

      {/* 3. TRANSITION CONTAINER */}
      <main className="flex-grow py-4 pb-16">
        <AnimatePresence mode="wait">
          {currentStep === 'cart' && (
            <motion.div
              key="cart-step"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <ProductSummary
                cartItems={cartItems}
                allProducts={LUXURY_PRODUCTS}
                onAddToCart={handleAddToCart}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem}
                onApplyPromo={handleApplyPromo}
                onRemovePromo={handleRemovePromo}
                appliedPromo={appliedPromo}
                promoError={promoError}
                onNext={() => advanceTo('shipping')}
                subtotal={subtotal}
                shippingCost={shippingCost}
                tax={tax}
                total={total}
                discountAmount={discountAmount}
              />
            </motion.div>
          )}

          {currentStep === 'shipping' && (
            <motion.div
              key="shipping-step"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <ShippingForm
                shippingAddress={shippingAddress}
                onUpdateAddress={setShippingAddress}
                onNext={() => advanceTo('payment')}
                onBack={() => setCurrentStep('cart')}
              />
            </motion.div>
          )}

          {currentStep === 'payment' && (
            <motion.div
              key="payment-step"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <PaymentForm
                paymentDetails={paymentDetails}
                onUpdatePayment={setPaymentDetails}
                onNext={() => advanceTo('review')}
                onBack={() => setCurrentStep('shipping')}
              />
            </motion.div>
          )}

          {currentStep === 'review' && (
            <motion.div
              key="review-step"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <ReviewStep
                cartItems={cartItems}
                shippingAddress={shippingAddress}
                paymentDetails={paymentDetails}
                appliedPromo={appliedPromo}
                subtotal={subtotal}
                shippingCost={shippingCost}
                tax={tax}
                total={total}
                discountAmount={discountAmount}
                onBackToShipping={() => setCurrentStep('shipping')}
                onBackToPayment={() => setCurrentStep('payment')}
                onBackToCart={() => setCurrentStep('cart')}
                onSubmitOrder={handleSubmitOrder}
              />
            </motion.div>
          )}

          {currentStep === 'success' && activeSuccessOrder && (
            <motion.div
              key="success-step"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <SuccessView
                order={activeSuccessOrder}
                onReset={handleResetSession}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* 4. FOOTER CREDENTIALS */}
      <footer className="h-auto md:h-16 py-6 md:py-0 px-4 sm:px-12 border-t border-[#E5E5E5] bg-[#FFFFFF] flex flex-col md:flex-row items-center justify-between text-[11px] text-[#666666] font-medium uppercase tracking-widest gap-4">
        <div>© 2026 Parallel Studio</div>
        <div className="flex flex-wrap justify-center gap-6 text-[10px] sm:text-[11px]">
          <span 
            id="refund-policy-trigger"
            onClick={() => { setActivePolicy('refund'); setIsPolicyOpen(true); }}
            className="cursor-pointer hover:text-[#111111] transition-colors"
          >
            Refund Policy
          </span>
          <span 
            id="shipping-policy-trigger"
            onClick={() => { setActivePolicy('shipping'); setIsPolicyOpen(true); }}
            className="cursor-pointer hover:text-[#111111] transition-colors"
          >
            Shipping Policy
          </span>
          <span 
            id="terms-policy-trigger"
            onClick={() => { setActivePolicy('terms'); setIsPolicyOpen(true); }}
            className="cursor-pointer hover:text-[#111111] transition-colors"
          >
            Terms of Service
          </span>
        </div>
      </footer>

      {/* 5. SLIDE-OUT ORDER HISTORY SIDE PANEL */}
      <OrderHistory
        orders={orders}
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        onClearHistory={handleClearHistory}
      />

      {/* 6. POLICY DETAILED POPUPS */}
      <PolicyModal
        isOpen={isPolicyOpen}
        type={activePolicy}
        onClose={() => setIsPolicyOpen(false)}
      />
    </div>
  );
}
