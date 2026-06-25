import { Product, PromoCode } from '../types';

export const LUXURY_PRODUCTS: Product[] = [
  {
    id: 'prod_1',
    name: 'Mono Wireless Keyboard',
    description: 'An ultra-minimalist solid aluminum mechanical keyboard with custom dye-sub keycaps and silent switches.',
    price: 240.00,
    imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=400',
    category: 'Workstation',
    quantityAvailable: 5
  },
  {
    id: 'prod_2',
    name: 'E-Ink Desk Calendar',
    description: 'A smart desk calendar with an electronic paper display, milled aluminum housing, and automatic syncing.',
    price: 180.00,
    imageUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&q=80&w=400',
    category: 'Lifestyle',
    quantityAvailable: 3
  },
  {
    id: 'prod_3',
    name: 'Studio Matte Headstand',
    description: 'Single-block CNC machined anodized aluminum headstand with a micro-suction silicone stabilization pad.',
    price: 95.00,
    imageUrl: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&q=80&w=400',
    category: 'Audio',
    quantityAvailable: 12
  },
  {
    id: 'prod_4',
    name: 'Machined Ballpoint Pen',
    description: 'Solid titanium bolt-action ballpoint pen. Engineered in a raw matte finish for timeless permanence.',
    price: 125.00,
    imageUrl: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&q=80&w=400',
    category: 'Writing',
    quantityAvailable: 8
  },
  {
    id: 'prod_5',
    name: 'Architect Felt Desk Pad',
    description: 'Extra-large premium workspace desk pad made of 100% natural merino wool felt with natural cork backing.',
    price: 85.00,
    imageUrl: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=400',
    category: 'Workstation',
    quantityAvailable: 15
  }
];

export const MOCK_PROMO_CODES: PromoCode[] = [
  {
    code: 'MINIMAL',
    discountType: 'percentage',
    value: 15 // 15% off
  },
  {
    code: 'LUXURY',
    discountType: 'fixed',
    value: 50 // $50 off
  },
  {
    code: 'FREESHIP',
    discountType: 'percentage',
    value: 0 // Will trigger 100% shipping discount
  }
];
