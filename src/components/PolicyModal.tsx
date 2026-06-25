import { motion, AnimatePresence } from 'motion/react';
import { X, ShieldCheck, AlertCircle, RotateCcw } from 'lucide-react';

export type PolicyType = 'refund' | 'shipping' | 'terms';

interface PolicyModalProps {
  isOpen: boolean;
  type: PolicyType | null;
  onClose: () => void;
}

export default function PolicyModal({ isOpen, type, onClose }: PolicyModalProps) {
  const getPolicyContent = () => {
    switch (type) {
      case 'refund':
        return {
          title: 'Refund & Returns Policy',
          subtitle: 'Our commitment to circular design and ultimate satisfaction.',
          icon: <RotateCcw className="w-5 h-5 text-[#111111]" />,
          sections: [
            {
              heading: '30-Day Guarantee',
              text: 'We stand by the precision engineering of our workstation accessories. If a piece does not seamlessly integrate into your workspace aesthetic, we accept returns within 30 days of delivery.'
            },
            {
              heading: 'Eligibility Criteria',
              text: 'Products must be returned in their original packaging, complete with all machined elements, components, and documentation. No signs of wear, physical damage, or modification must be present.'
            },
            {
              heading: 'Return Process',
              text: '1. Initiate a request via support@parallelstudio.co with your transaction identifier.\n2. We will dispatch a pre-paid climate-neutral shipping label.\n3. Securely pack the item and hand it to our carbon-offset courier.'
            },
            {
              heading: 'Settlement & Refunds',
              text: 'Upon safe return inspection at our SOHO laboratory, refunds are credited back to your original payment channel within 3 to 5 business days. Bank transfers may take up to 7 business days to clear.'
            }
          ]
        };
      case 'shipping':
        return {
          title: 'Shipping & Delivery Policy',
          subtitle: 'Fully carbon-offset transit from our CNC lab to your desk.',
          icon: <ShieldCheck className="w-5 h-5 text-[#111111]" />,
          sections: [
            {
              heading: 'Delivery Timelines',
              text: 'All instruments are prepared and inspected within 24 hours. Standard transit spans 3–5 business days, while express courier shipments arrive in 1–2 business days.'
            },
            {
              heading: 'Climate Neutral Logistics',
              text: 'Every delivery is 100% carbon offset. We partner exclusively with electric logistics carriers to ensure your architectural workstation elements reach you with zero net emissions.'
            },
            {
              heading: 'Tracking your Consignment',
              text: 'A high-precision live satellite tracking link is dispatched immediately upon courier handoff. You can trace your parcel in real-time.'
            }
          ]
        };
      case 'terms':
        return {
          title: 'Terms of Service',
          subtitle: 'Legal parameters for physical acquisitions and prototyping.',
          icon: <AlertCircle className="w-5 h-5 text-[#111111]" />,
          sections: [
            {
              heading: 'Prototyping Sandbox',
              text: 'This checkout system is an ultra-premium simulated physical commerce environment. No actual currency is exchanged, and no real credit instruments are stored.'
            },
            {
              heading: 'Acquisitions & Intellectual Property',
              text: 'All designs, schematics, and names displayed within Parallel Studio are the intellectual property of Parallel Studio and its contributors.'
            },
            {
              heading: 'Limitation of Liability',
              text: 'Parallel Studio is not liable for any productivity loss, aesthetic mismatch, or desk setup distraction arising from the possession of our premium instruments.'
            }
          ]
        };
      default:
        return null;
    }
  };

  const policy = getPolicyContent();

  return (
    <AnimatePresence>
      {isOpen && policy && (
        <>
          {/* Backdrop with elegant blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#111111] z-50 backdrop-blur-[2px]"
            id="policy-backdrop"
          />

          {/* Centered Modal Card */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="bg-[#FFFFFF] border border-[#E5E5E5] w-full max-w-lg rounded-[20px] shadow-2xl overflow-hidden flex flex-col relative"
              id="policy-modal-container"
            >
              {/* Modal Header */}
              <div className="p-6 border-b border-[#E5E5E5] flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full border border-[#E5E5E5] bg-[#FAFAFA] flex items-center justify-center">
                    {policy.icon}
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[#111111] tracking-tight">{policy.title}</h3>
                    <p className="text-[11px] text-[#666666] mt-0.5">{policy.subtitle}</p>
                  </div>
                </div>
                <button
                  id="close-policy-btn"
                  onClick={onClose}
                  className="p-1.5 hover:bg-[#FAFAFA] rounded-lg border border-[#E5E5E5] transition-colors"
                  title="Close policy details"
                >
                  <X className="w-4 h-4 text-[#111111]" />
                </button>
              </div>

              {/* Modal Content Scroll */}
              <div className="p-6 space-y-5 overflow-y-auto max-h-[380px] text-xs leading-relaxed text-[#666666]" id="policy-modal-content">
                {policy.sections.map((section, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <h4 className="font-mono text-[10px] uppercase tracking-wider text-[#111111] font-bold">
                      {section.heading}
                    </h4>
                    <p className="whitespace-pre-line">{section.text}</p>
                  </div>
                ))}
              </div>

              {/* Modal Footer Action */}
              <div className="p-5 border-t border-[#E5E5E5] bg-[#FAFAFA] flex justify-end">
                <button
                  id="policy-dismiss-btn"
                  onClick={onClose}
                  className="px-5 py-2 bg-[#111111] text-white rounded-lg text-xs font-mono uppercase tracking-wider border border-[#111111] hover:bg-[#FFFFFF] hover:text-[#111111] transition-all"
                >
                  Acknowledge
                </button>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
