import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, Trash2, ArrowRight, Sparkles, Tag, X, ShoppingBag } from 'lucide-react';
import { CartItem, Product, PromoCode } from '../types';

interface ProductSummaryProps {
  cartItems: CartItem[];
  allProducts: Product[];
  onAddToCart: (product: Product) => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onApplyPromo: (code: string) => void;
  onRemovePromo: () => void;
  appliedPromo: PromoCode | null;
  promoError: string | null;
  onNext: () => void;
  subtotal: number;
  shippingCost: number;
  tax: number;
  total: number;
  discountAmount: number;
}

export default function ProductSummary({
  cartItems,
  allProducts,
  onAddToCart,
  onUpdateQuantity,
  onRemoveItem,
  onApplyPromo,
  onRemovePromo,
  appliedPromo,
  promoError,
  onNext,
  subtotal,
  shippingCost,
  tax,
  total,
  discountAmount
}: ProductSummaryProps) {
  const [promoInput, setPromoInput] = useState('');

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    onApplyPromo(promoInput.toUpperCase().trim());
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-6xl mx-auto px-4" id="product-summary-root">
      {/* Left side: Cart Items & Catalogue */}
      <div className="lg:col-span-8 space-y-8">
        <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-[20px] p-6 sm:p-8 shadow-sm">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#E5E5E5]">
            <h2 className="text-xl font-medium text-[#111111] tracking-tight">Shopping Bag</h2>
            <span className="text-xs font-mono text-[#666666] bg-[#FAFAFA] border border-[#E5E5E5] px-2.5 py-1 rounded-full">
              {cartItems.reduce((acc, item) => acc + item.quantity, 0)} items
            </span>
          </div>

          <AnimatePresence mode="popLayout">
            {cartItems.length === 0 ? (
              <motion.div
                key="empty-cart"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="py-12 text-center flex flex-col items-center justify-center"
              >
                <div className="w-12 h-12 rounded-full border border-[#E5E5E5] flex items-center justify-center mb-4">
                  <ShoppingBag className="w-5 h-5 text-[#666666]" />
                </div>
                <h3 className="text-base font-medium text-[#111111] mb-1">Your bag is empty</h3>
                <p className="text-sm text-[#666666] max-w-sm mx-auto mb-6">
                  Add some of our meticulously crafted high-end accessories from the catalogue below to continue.
                </p>
              </motion.div>
            ) : (
              <div className="space-y-6">
                {cartItems.map((item) => (
                  <motion.div
                    key={item.product.id}
                    layoutId={`cart-item-${item.product.id}`}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-dashed border-[#E5E5E5] last:border-b-0 last:pb-0"
                    id={`cart-item-row-${item.product.id}`}
                  >
                    <div className="flex items-center gap-4">
                      {/* Product Image */}
                      <div className="w-20 h-20 rounded-xl overflow-hidden border border-[#E5E5E5] bg-[#FAFAFA] flex-shrink-0 relative group">
                        <img
                          src={item.product.imageUrl}
                          alt={item.product.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      {/* Product Metadata */}
                      <div>
                        <span className="text-[10px] font-mono tracking-wider uppercase text-[#666666]">
                          {item.product.category}
                        </span>
                        <h4 className="text-sm font-medium text-[#111111] leading-tight mb-1">
                          {item.product.name}
                        </h4>
                        <p className="text-xs text-[#666666] line-clamp-1 max-w-[280px]">
                          {item.product.description}
                        </p>
                        <div className="sm:hidden mt-2 font-mono text-xs font-semibold text-[#111111]">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </div>
                      </div>
                    </div>

                    {/* Actions and Pricing */}
                    <div className="flex items-center justify-between sm:justify-end gap-6 mt-4 sm:mt-0">
                      {/* Quantity Selector */}
                      <div className="flex items-center border border-[#E5E5E5] rounded-lg overflow-hidden bg-[#FFFFFF]">
                        <button
                          id={`qty-decrease-${item.product.id}`}
                          onClick={() => onUpdateQuantity(item.product.id, -1)}
                          className="p-2 hover:bg-[#F5F5F5] transition-colors text-[#111111] disabled:opacity-30"
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-mono font-medium text-[#111111]">
                          {item.quantity}
                        </span>
                        <button
                          id={`qty-increase-${item.product.id}`}
                          onClick={() => onUpdateQuantity(item.product.id, 1)}
                          className="p-2 hover:bg-[#F5F5F5] transition-colors text-[#111111] disabled:opacity-30"
                          disabled={item.quantity >= item.product.quantityAvailable}
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Item Total Price */}
                      <div className="hidden sm:block text-right w-24">
                        <span className="font-mono text-sm font-medium text-[#111111]">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </span>
                      </div>

                      {/* Remove Button */}
                      <button
                        id={`remove-item-${item.product.id}`}
                        onClick={() => onRemoveItem(item.product.id)}
                        className="p-2 text-[#666666] hover:text-[#DC2626] hover:bg-[#FAFAFA] rounded-lg transition-all border border-transparent hover:border-[#E5E5E5]"
                        title="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Premium Products Catalogue / Upsell */}
        <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-[20px] p-6 sm:p-8 shadow-sm">
          <div className="mb-6">
            <h3 className="text-base font-medium text-[#111111]">Explore Curated Collection</h3>
            <p className="text-xs text-[#666666] mt-1">
              Add premium physical accessories to your checkout pipeline.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {allProducts.map((prod) => {
              const inCart = cartItems.find(item => item.product.id === prod.id);
              const isOutOfStock = prod.quantityAvailable <= (inCart?.quantity || 0);

              return (
                <div
                  key={prod.id}
                  id={`catalogue-item-${prod.id}`}
                  className="group flex gap-4 p-4 rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] hover:border-[#111111] hover:shadow-md transition-all duration-300 relative overflow-hidden"
                >
                  <div className="w-16 h-16 rounded-lg overflow-hidden border border-[#E5E5E5] bg-[#FAFAFA] flex-shrink-0 relative">
                    <img
                      src={prod.imageUrl}
                      alt={prod.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <div className="flex justify-between items-start gap-1">
                        <h4 className="text-xs font-semibold text-[#111111] truncate group-hover:text-black">
                          {prod.name}
                        </h4>
                        <span className="text-xs font-mono font-medium text-[#111111] bg-[#FAFAFA] px-1 rounded">
                          ${prod.price.toFixed(0)}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#666666] line-clamp-2 mt-1">
                        {prod.description}
                      </p>
                    </div>
                    <div className="flex items-center justify-between mt-2 pt-1">
                      <span className="text-[9px] font-mono text-[#999999]">
                        {isOutOfStock ? 'Sold Out' : `${prod.quantityAvailable} left`}
                      </span>
                      <button
                        id={`add-to-cart-${prod.id}`}
                        disabled={isOutOfStock}
                        onClick={() => onAddToCart(prod)}
                        className={`
                          text-[10px] font-mono tracking-wider uppercase font-medium px-2.5 py-1 rounded border transition-all duration-200
                          ${isOutOfStock
                            ? 'bg-[#FAFAFA] text-[#CCCCCC] border-[#E5E5E5] cursor-not-allowed'
                            : 'bg-[#111111] text-[#FFFFFF] border-[#111111] hover:bg-[#FFFFFF] hover:text-[#111111]'
                          }
                        `}
                      >
                        {inCart ? `Add (${inCart.quantity})` : 'Add To Bag'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right side: Payment Breakdown & Coupon */}
      <div className="lg:col-span-4 space-y-6">
        {/* Promos Card */}
        <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-[20px] p-6 shadow-sm">
          <h3 className="text-sm font-semibold text-[#111111] mb-3 flex items-center gap-1.5 font-mono uppercase tracking-wider">
            <Tag className="w-4 h-4" /> Promotion Codes
          </h3>

          <form onSubmit={handlePromoSubmit} className="space-y-3">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="MINIMAL or LUXURY"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                className="flex-1 px-3 py-2 text-xs font-mono border border-[#E5E5E5] rounded-lg focus:outline-none focus:border-[#111111] bg-[#FFFFFF] uppercase"
                id="promo-code-input"
              />
              <button
                type="submit"
                id="apply-promo-btn"
                className="px-4 py-2 bg-[#111111] text-[#FFFFFF] text-xs font-mono uppercase tracking-wider rounded-lg border border-[#111111] hover:bg-[#FFFFFF] hover:text-[#111111] transition-all"
              >
                Apply
              </button>
            </div>
            {promoError && (
              <p className="text-[11px] text-[#DC2626] font-mono" id="promo-error-msg">
                {promoError}
              </p>
            )}
            {appliedPromo && (
              <div
                className="flex items-center justify-between p-2.5 bg-[#FAFAFA] border border-[#E5E5E5] rounded-lg mt-2"
                id="applied-promo-tag"
              >
                <div className="flex items-center gap-2 text-xs font-mono text-[#111111]">
                  <Sparkles className="w-3.5 h-3.5 text-[#16A34A]" />
                  <span>
                    Applied Code: <strong>{appliedPromo.code}</strong> (
                    {appliedPromo.discountType === 'percentage'
                      ? `${appliedPromo.value}%`
                      : `$${appliedPromo.value}`}
                    )
                  </span>
                </div>
                <button
                  type="button"
                  id="remove-promo-btn"
                  onClick={onRemovePromo}
                  className="p-1 hover:bg-[#E5E5E5] rounded-full transition-colors"
                >
                  <X className="w-3.5 h-3.5 text-[#666666]" />
                </button>
              </div>
            )}
          </form>

          {/* Quick Info */}
          <div className="mt-4 pt-4 border-t border-[#E5E5E5] text-[11px] text-[#666666] space-y-1">
            <p>💡 Test Codes:</p>
            <ul className="list-disc pl-4 space-y-0.5 font-mono text-[10px]">
              <li><strong>MINIMAL</strong>: 15% discount on products</li>
              <li><strong>LUXURY</strong>: $50 flat rate discount</li>
              <li><strong>FREESHIP</strong>: Free shipping delivery</li>
            </ul>
          </div>
        </div>

        {/* Pricing Summary */}
        <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-[20px] p-6 shadow-sm">
          <h3 className="text-sm font-semibold text-[#111111] mb-4 font-mono uppercase tracking-wider">
            Order Summary
          </h3>

          <div className="space-y-3 pb-4 border-b border-[#E5E5E5]">
            <div className="flex justify-between text-xs text-[#666666]">
              <span>Subtotal</span>
              <span className="font-mono text-[#111111]">${subtotal.toFixed(2)}</span>
            </div>

            {discountAmount > 0 && (
              <div className="flex justify-between text-xs text-[#16A34A] font-mono">
                <span>Discount</span>
                <span>-${discountAmount.toFixed(2)}</span>
              </div>
            )}

            <div className="flex justify-between text-xs text-[#666666]">
              <span>Shipping</span>
              <span className="font-mono text-[#111111]">
                {shippingCost === 0 ? (
                  <span className="text-[#16A34A] font-medium">Free</span>
                ) : (
                  `$${shippingCost.toFixed(2)}`
                )}
              </span>
            </div>

            <div className="flex justify-between text-xs text-[#666666]">
              <span>Estimated Tax</span>
              <span className="font-mono text-[#111111]">${tax.toFixed(2)}</span>
            </div>
          </div>

          <div className="flex justify-between items-center py-4 mb-6">
            <span className="text-sm font-medium text-[#111111]">Total Amount</span>
            <span className="font-mono text-xl font-semibold text-[#111111]" id="summary-total-amount">
              ${total.toFixed(2)}
            </span>
          </div>

          <button
            id="proceed-to-shipping-btn"
            disabled={cartItems.length === 0}
            onClick={onNext}
            className={`
              w-full py-3.5 rounded-xl text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 border transition-all duration-300
              ${cartItems.length === 0
                ? 'bg-[#FAFAFA] text-[#CCCCCC] border-[#E5E5E5] cursor-not-allowed'
                : 'bg-[#111111] text-[#FFFFFF] border-[#111111] hover:bg-[#FFFFFF] hover:text-[#111111] hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0'
              }
            `}
          >
            Checkout Securely <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <p className="text-center text-[10px] text-[#999999] mt-4">
            🔒 SSL Secured • 30-Day Money-Back Guarantee
          </p>
        </div>
      </div>
    </div>
  );
}
