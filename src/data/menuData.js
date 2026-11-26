export const RESTAURANT_INFO = {
  name: 'Ceylon Hearth',
  tagline: 'Clay-Pot Craft & Island Flavours',
  description:
    'An intimate Colombo bistro celebrating traditional clay-pot curries, wood-fired hoppers, fresh coastal seafood, and hand-roasted Ceylon spices.',
  address: '42 Horton Place, Cinnamon Gardens, Colombo 07',
  phone: '+94 11 269 4810',
  hours: 'Tue – Sun: 11:30 AM – 10:30 PM',
  heroImage:
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80',
};

export function formatLKR(amount) {
  return `Rs. ${amount.toLocaleString('en-LK')}`;
}

export const CATEGORIES = [
  'All',
  'Short Eats',
  'Rice & Curry',
  'Hoppers & Kottu',
  'Coastal Seafood',
  'Desserts',
  'Ceylon Tea & Drinks',
];

export const DIETARY_FILTERS = [
  'All',
  'Chef Special',
  'Spicy',
  'Vegetarian',
  'Gluten-Free',
];

export const MENU_ITEMS = [
  {
    id: 'short-mutton-rolls',
    name: 'Crispy Ceylon Mutton Rolls',
    category: 'Short Eats',
    price: 1150,
    description:
      'Golden-crisp crumb-fried crepes stuffed with slow-braised spiced mutton, potato, and curry leaves, served with house kochchi chili sauce.',
    image:
      'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    prepTime: '10 min',
    calories: 390,
    tags: ['Spicy', 'Chef Special'],
    featured: true,
  },
  {
    id: 'short-fish-cutlets',
    name: 'Spiced Tuna Cutlets & Pol Sambol',
    category: 'Short Eats',
    price: 950,
    description:
      'Crispy crumb-coated amberjack tuna and potato croquettes infused with green chili, lime, and aromatic Ceylon cinnamon.',
    image:
      'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    prepTime: '10 min',
    calories: 340,
    tags: ['Spicy'],
    featured: false,
  },
  {
    id: 'curry-chicken-claypot',
    name: 'Clay-Pot Roasted Chicken Curry',
    category: 'Rice & Curry',
    price: 2350,
    description:
      'Simmered in a seasoned earthen pot with dark-roasted Jaffna curry powder, pandan, and coconut milk. Served with red kekulu rice, parippu, and pol sambol.',
    image:
      'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    prepTime: '20 min',
    calories: 720,
    tags: ['Spicy', 'Gluten-Free', 'Chef Special'],
    featured: true,
  },
  {
    id: 'curry-black-pork',
    name: 'Kalupol Black Pork Curry',
    category: 'Rice & Curry',
    price: 2650,
    description:
      'Rich, smoky pork belly slow-cooked with toasted rice-coconut spice paste, goraka, and black pepper. Served with steamed samba rice and tempered green beans.',
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    prepTime: '22 min',
    calories: 780,
    tags: ['Spicy', 'Gluten-Free'],
    featured: true,
  },
  {
    id: 'curry-kaju-maluwa',
    name: 'Kaju Maluwa & Red Rice',
    category: 'Rice & Curry',
    price: 1950,
    description:
      'Creamy Sri Lankan cashew and green pea curry simmered in first-press coconut milk with turmeric, paired with heirloom red rice, pol sambol, and papadam.',
    image:
      'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    prepTime: '18 min',
    calories: 610,
    tags: ['Vegetarian', 'Gluten-Free'],
    featured: false,
  },
  {
    id: 'hopper-egg-trio',
    name: 'Crispy Egg Hopper Trio',
    category: 'Hoppers & Kottu',
    price: 1450,
    description:
      'Lacy fermented rice-and-coconut-milk bowl hoppers with soft-set farm eggs, served with fiery lunu miris, sweet seeni sambol, and coconut kiri hodi.',
    image:
      'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    prepTime: '14 min',
    calories: 520,
    tags: ['Gluten-Free', 'Chef Special'],
    featured: true,
  },
  {
    id: 'kottu-chicken',
    name: 'Hearth-Chopped Chicken Kottu',
    category: 'Hoppers & Kottu',
    price: 1850,
    description:
      'Flaky godamba roti chopped sizzling on our iron griddle with roasted curry chicken, leeks, carrots, egg, and aromatic curry gravy.',
    image:
      'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    prepTime: '15 min',
    calories: 790,
    tags: ['Spicy', 'Chef Special'],
    featured: true,
  },
  {
    id: 'kottu-cheese-roast-paan',
    name: 'Kochchi Cheese Roast Paan',
    category: 'Hoppers & Kottu',
    price: 1350,
    description:
      'Wood-fired crusty Sri Lankan roast paan stuffed with caramelized seeni sambol, melted cheddar, and crushed scotch bonnet chili.',
    image:
      'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
    rating: 4.7,
    prepTime: '12 min',
    calories: 560,
    tags: ['Vegetarian', 'Spicy'],
    featured: false,
  },
  {
    id: 'seafood-lagoon-crab',
    name: 'Negombo Lagoon Crab Curry',
    category: 'Coastal Seafood',
    price: 4200,
    description:
      'Fresh whole lagoon crab simmered in fragrant drumstick-leaf, garlic, and roasted chili gravy. Served with warm roast paan or steamed rice to mop up every drop.',
    image:
      'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=800&q=80',
    rating: 5.0,
    prepTime: '25 min',
    calories: 640,
    tags: ['Spicy', 'Gluten-Free', 'Chef Special'],
    featured: true,
  },
  {
    id: 'seafood-jaffna-prawns',
    name: 'Jaffna Spiced King Prawns',
    category: 'Coastal Seafood',
    price: 3400,
    description:
      'Pan-seared wild king prawns tossed in tamarind, roasted Jaffna chili, curry leaves, and charred shallots.',
    image:
      'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    prepTime: '18 min',
    calories: 480,
    tags: ['Spicy', 'Gluten-Free'],
    featured: false,
  },
  {
    id: 'seafood-seer-fish',
    name: 'Grilled Thora (Seer Fish) Steak',
    category: 'Coastal Seafood',
    price: 2950,
    description:
      'Line-caught seer fish marinated in turmeric, lime, and crushed black pepper, grilled over coconut husks and served with mango achcharu.',
    image:
      'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    prepTime: '20 min',
    calories: 510,
    tags: ['Gluten-Free'],
    featured: false,
  },
  {
    id: 'dessert-watalappan',
    name: 'Kithul Jaggery Watalappan',
    category: 'Desserts',
    price: 950,
    description:
      'Silky steamed coconut custard sweetened with pure Kithul jaggery, spiced with green cardamom and nutmeg, topped with toasted cashews.',
    image:
      'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    prepTime: '6 min',
    calories: 380,
    tags: ['Vegetarian', 'Gluten-Free', 'Chef Special'],
    featured: true,
  },
  {
    id: 'dessert-curd-treacle',
    name: 'Ruhuna Buffalo Curd & Kithul',
    category: 'Desserts',
    price: 850,
    description:
      'Thick, tangy clay-pot buffalo curd drizzled generously with pure golden Kithul palm treacle and crushed roasted peanuts.',
    image:
      'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    prepTime: '5 min',
    calories: 310,
    tags: ['Vegetarian', 'Gluten-Free'],
    featured: false,
  },
  {
    id: 'drink-thambili-spritz',
    name: 'Chilled Thambili & Lime Cooler',
    category: 'Ceylon Tea & Drinks',
    price: 650,
    description:
      'Fresh golden king coconut water shaken with local lime juice, crushed mint leaves, and a pinch of sea salt.',
    image:
      'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    prepTime: '4 min',
    calories: 95,
    tags: ['Vegetarian', 'Gluten-Free'],
    featured: false,
  },
  {
    id: 'drink-ceylon-iced-tea',
    name: 'Nuwara Eliya Spiced Iced Tea',
    category: 'Ceylon Tea & Drinks',
    price: 750,
    description:
      'Single-estate high-grown Ceylon black tea cold-brewed with fresh ginger, Ceylon cinnamon stick, and a touch of Kithul syrup.',
    image:
      'https://images.unsplash.com/photo-1499638673689-79a0b5115d87?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    prepTime: '4 min',
    calories: 110,
    tags: ['Vegetarian', 'Gluten-Free'],
    featured: false,
  },
];
