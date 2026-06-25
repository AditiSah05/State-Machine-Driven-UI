import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Landmark, CreditCard, Fingerprint, Receipt, Trash2, ShoppingBag } from 'lucide-react';
import { Order } from '../types';

interface OrderHistoryProps {
  orders: Order[];
  isOpen: boolean;
  onClose: () => void;
  onClearHistory: () => void;
}

export default function OrderHistory({ orders, isOpen, onClose, onClearHistory }: OrderHistoryProps) {
  // Calculate aggregate metrics
  const totalSpend = orders.reduce((acc, curr) => acc + curr.total, 0);
  const totalItems = orders.reduce((acc, curr) => 
    acc + curr.items.reduce((sum, item) => sum + item.quantity, 0), 0
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop overlay with blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#111111] z-50 backdrop-blur-[2px]"
            id="order-history-backdrop"
          />

          {/* Drawer content */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-[#FFFFFF] border-l border-[#E5E5E5] shadow-2xl z-50 flex flex-col"
            id="order-history-drawer"
          >
            {/* Drawer Header */}
            <div className="p-6 border-b border-[#E5E5E5] flex items-center justify-between">
              <div>
                <h3 className="text-base font-semibold text-[#111111] tracking-tight">Order Log</h3>
                <p className="text-[11px] text-[#666666] font-mono mt-0.5">LOCAL PERSISTENCE DECK</p>
              </div>
              <button
                id="close-order-history-btn"
                onClick={onClose}
                className="p-1.5 hover:bg-[#FAFAFA] rounded-lg border border-[#E5E5E5] transition-colors"
                title="Close logs"
              >
                <X className="w-4 h-4 text-[#111111]" />
              </button>
            </div>

            {/* Quick Metrics Dashboard */}
            {orders.length > 0 && (
              <div className="p-6 bg-[#FAFAFA] border-b border-[#E5E5E5] grid grid-cols-2 gap-4">
                <div className="p-3 border border-[#E5E5E5] bg-white rounded-xl">
                  <span className="block text-[9px] font-mono text-[#666666] uppercase">Simulated Spend</span>
                  <span className="text-base font-semibold text-[#111111] font-mono block mt-1">
                    ${totalSpend.toFixed(2)}
                  </span>
                </div>
                <div className="p-3 border border-[#E5E5E5] bg-white rounded-xl">
                  <span className="block text-[9px] font-mono text-[#666666] uppercase">Dispatched items</span>
                  <span className="text-base font-semibold text-[#111111] font-mono block mt-1">
                    {totalItems} units
                  </span>
                </div>
              </div>
            )}

            {/* Orders Timeline list */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {orders.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center pb-12">
                  <Receipt className="w-10 h-10 text-[#666666] mb-3 stroke-[1.5]" />
                  <h4 className="text-xs font-semibold text-[#111111]">No historical logs found</h4>
                  <p className="text-[11px] text-[#666666] max-w-xs mt-1">
                    Complete your active checkout process to register a secure transaction log.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="p-4 border border-[#E5E5E5] rounded-xl hover:border-[#111111] transition-all bg-[#FFFFFF] relative group"
                      id={`history-order-${order.id}`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-[10px] font-mono font-bold text-black uppercase bg-[#FAFAFA] border border-[#E5E5E5] px-1.5 py-0.5 rounded">
                          {order.id}
                        </span>
                        <span className="text-[10px] font-mono text-[#666666] flex items-center gap-1">
                          <Calendar className="w-3 h-3" /> {order.date.split(',')[0]}
                        </span>
                      </div>

                      {/* Items list inline */}
                      <div className="space-y-1 mb-3 pt-2 border-t border-dashed border-[#E5E5E5]">
                        {order.items.map((item) => (
                          <div key={item.product.id} className="flex justify-between items-center text-[11px]">
                            <span className="text-[#666666] truncate max-w-[180px]">
                              {item.product.name} <strong className="font-mono text-[9px] text-[#111111]">x{item.quantity}</strong>
                            </span>
                            <span className="font-mono text-[#111111]">${(item.product.price * item.quantity).toFixed(0)}</span>
                          </div>
                        ))}
                      </div>

                      {/* Summary breakdown footer */}
                      <div className="flex justify-between items-center pt-2 border-t border-[#E5E5E5]">
                        <div className="flex items-center gap-1.5 text-[10px] text-[#666666] font-mono uppercase">
                          {order.paymentDetails.method === 'credit_card' ? (
                            <>
                              <CreditCard className="w-3.5 h-3.5" />
                              <span>Card</span>
                            </>
                          ) : order.paymentDetails.method === 'apple_pay' ? (
                            <>
                              <Fingerprint className="w-3.5 h-3.5" />
                              <span>Apple Pay</span>
                            </>
                          ) : (
                            <>
                              <Landmark className="w-3.5 h-3.5" />
                              <span>Bank</span>
                            </>
                          )}
                        </div>

                        <span className="font-mono text-xs font-bold text-[#111111]">
                          Total: ${order.total.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Drawer Footer */}
            {orders.length > 0 && (
              <div className="p-6 border-t border-[#E5E5E5] bg-[#FFFFFF]">
                <button
                  id="clear-order-history-btn"
                  onClick={onClearHistory}
                  className="w-full py-2.5 bg-white text-[#DC2626] border border-[#DC2626]/20 hover:border-[#DC2626] hover:bg-[#DC2626]/5 rounded-xl text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
                >
                  <Trash2 className="w-4 h-4" /> Clear History Deck
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
