import type { ServiceOffering, TestimonialItem } from '../types';

export const WHY_CHOOSE_US = [
  {
    id: 'thoughtful-products',
    title: 'Thoughtfully Selected Products',
    description: 'Every brand and recipe on our shelves is inspected for safety, quality ingredients, and animal well-being.',
    icon: 'Sparkles',
  },
  {
    id: 'everyday-essentials',
    title: 'Everyday Essentials for Dogs and Cats',
    description: 'From daily meals and clean treats to sturdy harnesses, everything you need under one friendly roof.',
    icon: 'HeartHandshake',
  },
  {
    id: 'friendly-service',
    title: 'Friendly, Helpful Service',
    description: 'We take the time to listen to your pet’s dietary preferences, quirks, and sizing needs with genuine care.',
    icon: 'Smile',
  },
  {
    id: 'local-shop-cares',
    title: 'A Local Shop That Cares',
    description: 'We are your neighbourhood pet shop passionate about supporting local pet parents and building a compassionate pet community.',
    icon: 'Store',
  },
];

export const SERVICE_OFFERINGS: ServiceOffering[] = [
  {
    id: 'food-nutrition-offering',
    title: 'Pet Food & Nutrition',
    description: 'Curated premium dry kibble, wholesome wet food, raw freeze-dried bites, and nutritional digestive toppers.',
    iconName: 'Utensils',
    features: ['Age-specific recipes', 'Sensitive stomach options', 'Grain-free selections'],
  },
  {
    id: 'toys-accessories-offering',
    title: 'Toys & Accessories',
    description: 'Durable nylon chew toys, squeaky plushies, interactive puzzle feeders, lightweight harnesses, and comfortable leashes.',
    iconName: 'Gamepad2',
    features: ['Teething-safe materials', 'Night-reflective leashes', 'Mental stimulation toys'],
  },
  {
    id: 'grooming-essentials-offering',
    title: 'Grooming Essentials',
    description: 'Hypoallergenic oatmeal shampoos, tangle-free slicker combs, soothing paw butters, and gentle eye and ear care wipes.',
    iconName: 'Sparkles',
    features: ['Gentle on sensitive skin', 'Vet-tested formulas', 'De-matting tools'],
  },
  {
    id: 'everyday-supplies-offering',
    title: 'Everyday Pet Care Supplies',
    description: 'Eco-friendly biodegradable waste bags, clump-forming cat litter, stainless steel bowls, and odor neutralizers.',
    iconName: 'ShieldCheck',
    features: ['Non-toxic materials', 'Daily hygiene solutions', 'Travel-friendly gear'],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    petParent: 'Ananya & Rohan Sharma',
    petName: 'Milo',
    petBreed: 'Golden Retriever (2 yrs)',
    quote:
      'Finding high-protein food that Milo genuinely loves without skin allergies was so hard until we stepped into Pawfect. The store team took the time to suggest the right recipe, and Milo loves visiting them on our evening walks!',
    verifiedLocalCustomer: true,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'test-2',
    petParent: 'Priya Sundaram',
    petName: 'Cleo & Oliver',
    petBreed: 'Rescue Indie Cats',
    quote:
      'I love that Pawfect is a calm, boutique shop rather than a noisy commercial warehouse. Their selection of catnip toys and gentle cat grooming combs is unmatched. It feels like visiting friends who truly love pets.',
    verifiedLocalCustomer: true,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'test-3',
    petParent: 'Vikram & Tara Nair',
    petName: 'Bruno',
    petBreed: 'Beagle (4 yrs)',
    quote:
      'The WhatsApp enquiry makes life so convenient! Whenever we need Bruno’s favourite chew toys or biscuits, we just message them, and they have it packed and ready for quick pickup. Outstanding local service!',
    verifiedLocalCustomer: true,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  },
];
