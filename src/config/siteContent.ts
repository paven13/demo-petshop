import type { ServiceOffering, TestimonialItem } from '../types';

export const WHY_CHOOSE_US = [
  {
    id: 'thoughtful-products',
    title: 'Ingredient-checked stock',
    description: 'We review ingredient lists and materials before adding any food, treat, or chew to our shelves.',
    icon: 'Sparkles',
  },
  {
    id: 'everyday-essentials',
    title: 'Dogs and cats under one roof',
    description: 'Daily meals, single-ingredient treats, harnesses, litter, and grooming tools in one neighbourhood stop.',
    icon: 'HeartHandshake',
  },
  {
    id: 'friendly-service',
    title: 'Practical sizing and diet help',
    description: 'Tell us your pet’s age, breed, or sensitivities and we will point you to options that fit.',
    icon: 'Smile',
  },
  {
    id: 'local-shop-cares',
    title: 'Neighbourhood pet shop',
    description: 'An independent local shop focused on straightforward advice and dependable everyday supplies.',
    icon: 'Store',
  },
];

export const SERVICE_OFFERINGS: ServiceOffering[] = [
  {
    id: 'food-nutrition-offering',
    title: 'Pet Food & Nutrition',
    description: 'Dry kibble, wet meals, freeze-dried bites, and meal toppers for puppies, kittens, adults, and seniors.',
    iconName: 'Utensils',
    features: ['Age-specific recipes', 'Sensitive stomach options', 'Grain-free selections'],
  },
  {
    id: 'toys-accessories-offering',
    title: 'Toys & Walk Gear',
    description: 'Natural rubber chew toys, plush toys, puzzle feeders, fitted harnesses, and everyday leashes.',
    iconName: 'Gamepad2',
    features: ['Teething-safe materials', 'Reflective leashes', 'Puzzle feeders'],
  },
  {
    id: 'grooming-essentials-offering',
    title: 'Grooming Supplies',
    description: 'Oatmeal shampoos, slicker brushes, paw balms, and gentle ear and eye wipes for home care.',
    iconName: 'Sparkles',
    features: ['Mild skin formulas', 'Coat-specific brushes', 'De-matting tools'],
  },
  {
    id: 'everyday-supplies-offering',
    title: 'Daily Care Supplies',
    description: 'Compostable waste bags, clumping cat litter, stainless steel bowls, and travel carriers.',
    iconName: 'ShieldCheck',
    features: ['Food-grade steel bowls', 'Daily hygiene essentials', 'Travel-ready gear'],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [];
