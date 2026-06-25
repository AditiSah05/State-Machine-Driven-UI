import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, User, Mail, MapPin, Sparkles, AlertCircle } from 'lucide-react';
import { ShippingAddress } from '../types';

interface ShippingFormProps {
  shippingAddress: ShippingAddress;
  onUpdateAddress: (address: ShippingAddress) => void;
  onNext: () => void;
  onBack: () => void;
}

const COUNTRIES = [
  'United States', 'Canada', 'United Kingdom', 'Germany', 'France', 'Japan', 'Australia', 'Singapore'
];

export default function ShippingForm({
  shippingAddress,
  onUpdateAddress,
  onNext,
  onBack
}: ShippingFormProps) {
  const [formData, setFormData] = useState<ShippingAddress>({ ...shippingAddress });
  const [errors, setErrors] = useState<Partial<Record<keyof ShippingAddress, string>>>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ShippingAddress]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof ShippingAddress, string>> = {};

    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    
    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please provide a valid email address';
    }

    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.address.trim()) newErrors.address = 'Street address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.state.trim()) newErrors.state = 'State or Province is required';
    if (!formData.zipCode.trim()) newErrors.zipCode = 'ZIP or Postal code is required';
    if (!formData.country.trim()) newErrors.country = 'Country is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onUpdateAddress(formData);
      onNext();
    }
  };

  // Pre-fills form with a gorgeous, high-end dummy address
  const handleAutofill = () => {
    const premiumMockData: ShippingAddress = {
      firstName: 'Jonathan',
      lastName: 'Ive',
      email: 'jony.ive@minimalist.co',
      phone: '+1 (408) 555-0198',
      address: '1 Infinite Loop',
      apartment: 'Suite 100',
      city: 'Cupertino',
      state: 'California',
      zipCode: '95014',
      country: 'United States'
    };
    setFormData(premiumMockData);
    setErrors({});
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className="max-w-3xl mx-auto px-4"
      id="shipping-form-container"
    >
      <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-[20px] p-6 sm:p-8 shadow-sm">
        {/* Header with Autofill trigger */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-[#E5E5E5]">
          <div>
            <h2 className="text-xl font-medium text-[#111111] tracking-tight">Shipping Destination</h2>
            <p className="text-xs text-[#666666] mt-1">Please specify where you would like your order delivered.</p>
          </div>
          <button
            type="button"
            id="autofill-shipping-btn"
            onClick={handleAutofill}
            className="flex items-center gap-1.5 self-start sm:self-center px-3 py-1.5 rounded-lg border border-[#111111] hover:bg-[#111111] hover:text-[#FFFFFF] transition-all text-xs font-mono"
          >
            <Sparkles className="w-3.5 h-3.5 text-inherit" />
            <span>Autofill Mock Info</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Customer Group */}
          <div>
            <h3 className="text-xs font-semibold text-[#111111] font-mono uppercase tracking-wider mb-4 flex items-center gap-2">
              <User className="w-4 h-4" /> Personal Contacts
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-mono text-[#666666] uppercase mb-1.5">First Name *</label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className={`w-full px-3.5 py-2.5 text-sm border ${errors.firstName ? 'border-[#DC2626]' : 'border-[#E5E5E5] focus:border-[#111111]'} rounded-xl focus:outline-none transition-colors bg-[#FFFFFF]`}
                  id="shipping-first-name"
                />
                {errors.firstName && <p className="text-[10px] text-[#DC2626] mt-1 font-mono">{errors.firstName}</p>}
              </div>

              <div>
                <label className="block text-[11px] font-mono text-[#666666] uppercase mb-1.5">Last Name *</label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className={`w-full px-3.5 py-2.5 text-sm border ${errors.lastName ? 'border-[#DC2626]' : 'border-[#E5E5E5] focus:border-[#111111]'} rounded-xl focus:outline-none transition-colors bg-[#FFFFFF]`}
                  id="shipping-last-name"
                />
                {errors.lastName && <p className="text-[10px] text-[#DC2626] mt-1 font-mono">{errors.lastName}</p>}
              </div>

              <div>
                <label className="block text-[11px] font-mono text-[#666666] uppercase mb-1.5">Email Address *</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                    <Mail className="w-4 h-4 text-[#999999]" />
                  </span>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="you@domain.com"
                    className={`w-full pl-9 pr-3.5 py-2.5 text-sm border ${errors.email ? 'border-[#DC2626]' : 'border-[#E5E5E5] focus:border-[#111111]'} rounded-xl focus:outline-none transition-colors bg-[#FFFFFF]`}
                    id="shipping-email"
                  />
                </div>
                {errors.email && <p className="text-[10px] text-[#DC2626] mt-1 font-mono">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-[11px] font-mono text-[#666666] uppercase mb-1.5">Phone Number *</label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+1 (555) 000-0000"
                  className={`w-full px-3.5 py-2.5 text-sm border ${errors.phone ? 'border-[#DC2626]' : 'border-[#E5E5E5] focus:border-[#111111]'} rounded-xl focus:outline-none transition-colors bg-[#FFFFFF]`}
                  id="shipping-phone"
                />
                {errors.phone && <p className="text-[10px] text-[#DC2626] mt-1 font-mono">{errors.phone}</p>}
              </div>
            </div>
          </div>

          {/* Location Group */}
          <div className="pt-4 border-t border-[#E5E5E5]">
            <h3 className="text-xs font-semibold text-[#111111] font-mono uppercase tracking-wider mb-4 flex items-center gap-2">
              <MapPin className="w-4 h-4" /> Delivery Address
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-[11px] font-mono text-[#666666] uppercase mb-1.5">Street Address *</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="Street name, house/building number"
                  className={`w-full px-3.5 py-2.5 text-sm border ${errors.address ? 'border-[#DC2626]' : 'border-[#E5E5E5] focus:border-[#111111]'} rounded-xl focus:outline-none transition-colors bg-[#FFFFFF]`}
                  id="shipping-address-line1"
                />
                {errors.address && <p className="text-[10px] text-[#DC2626] mt-1 font-mono">{errors.address}</p>}
              </div>

              <div>
                <label className="block text-[11px] font-mono text-[#666666] uppercase mb-1.5">Apartment, Suite, Unit, etc. (Optional)</label>
                <input
                  type="text"
                  name="apartment"
                  value={formData.apartment || ''}
                  onChange={handleInputChange}
                  placeholder="Apt 4B, Room 12"
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E5E5E5] focus:border-[#111111] rounded-xl focus:outline-none transition-colors bg-[#FFFFFF]"
                  id="shipping-apartment"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-[11px] font-mono text-[#666666] uppercase mb-1.5">City *</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    className={`w-full px-3.5 py-2.5 text-sm border ${errors.city ? 'border-[#DC2626]' : 'border-[#E5E5E5] focus:border-[#111111]'} rounded-xl focus:outline-none transition-colors bg-[#FFFFFF]`}
                    id="shipping-city"
                  />
                  {errors.city && <p className="text-[10px] text-[#DC2626] mt-1 font-mono">{errors.city}</p>}
                </div>

                <div>
                  <label className="block text-[11px] font-mono text-[#666666] uppercase mb-1.5">State / Province *</label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    placeholder="e.g. CA"
                    className={`w-full px-3.5 py-2.5 text-sm border ${errors.state ? 'border-[#DC2626]' : 'border-[#E5E5E5] focus:border-[#111111]'} rounded-xl focus:outline-none transition-colors bg-[#FFFFFF]`}
                    id="shipping-state"
                  />
                  {errors.state && <p className="text-[10px] text-[#DC2626] mt-1 font-mono">{errors.state}</p>}
                </div>

                <div>
                  <label className="block text-[11px] font-mono text-[#666666] uppercase mb-1.5">ZIP / Postal Code *</label>
                  <input
                    type="text"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleInputChange}
                    className={`w-full px-3.5 py-2.5 text-sm border ${errors.zipCode ? 'border-[#DC2626]' : 'border-[#E5E5E5] focus:border-[#111111]'} rounded-xl focus:outline-none transition-colors bg-[#FFFFFF]`}
                    id="shipping-zip"
                  />
                  {errors.zipCode && <p className="text-[10px] text-[#DC2626] mt-1 font-mono">{errors.zipCode}</p>}
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono text-[#666666] uppercase mb-1.5">Country *</label>
                <select
                  name="country"
                  value={formData.country}
                  onChange={handleInputChange}
                  className={`w-full px-3.5 py-2.5 text-sm border ${errors.country ? 'border-[#DC2626]' : 'border-[#E5E5E5] focus:border-[#111111]'} rounded-xl focus:outline-none transition-colors bg-[#FFFFFF]`}
                  id="shipping-country"
                >
                  <option value="">Select Country</option>
                  {COUNTRIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                {errors.country && <p className="text-[10px] text-[#DC2626] mt-1 font-mono">{errors.country}</p>}
              </div>
            </div>
          </div>

          {/* Bottom Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 mt-8 border-t border-[#E5E5E5]">
            <button
              type="button"
              id="back-to-cart-btn"
              onClick={onBack}
              className="w-full sm:w-auto px-5 py-3 border border-[#E5E5E5] rounded-xl hover:bg-[#FAFAFA] transition-all text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 text-[#111111]"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Bag
            </button>

            <button
              type="submit"
              id="proceed-to-payment-btn"
              className="w-full sm:w-auto px-6 py-3.5 bg-[#111111] text-[#FFFFFF] rounded-xl border border-[#111111] hover:bg-[#FFFFFF] hover:text-[#111111] transition-all text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 hover:shadow-md hover:-translate-y-0.5 active:translate-y-0"
            >
              Continue to Payment <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
}
