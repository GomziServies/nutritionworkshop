// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to update the page. Everything below is content.
//  Lines marked TODO need real values before going live.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  brand: 'FGIIT Fitness Academy',
  whatsapp: '918866842520',
  phone: '', // TODO
  address: 'INPTA, Near Railway Station, Surat',
  mapsUrl: 'https://maps.google.com/?q=INPTA+Near+Railway+Station+Surat',
  // Bookings and payments go through the FG API (Razorpay: Gomzi Consulting). Orders show in Gomzi admin > FGIIT > All Order.
  api: 'https://api.fggroup.in/public/v1/fgiit-workshop',
  links: { terms: '#', privacy: '#', refund: '#' },
};

export const WORKSHOP = {
  slug: 'nutrition',
  name: 'Healthy & Weight Loss Recipes Workshop',
  short: 'Healthy Recipes',
  price: 1999,
  earlyBirdOff: 1000, // early bird = ₹999
  earlyBirdDays: 10,
  hours: 8,
  format: '1-day workshop with certificate',
  timeLabel: '9:30 AM – 5:30 PM',
  seatsTotal: 25,
};

export const DIETITIAN = {
  name: 'Princy Hiren Rasania',
  role: 'Dietitian',
  photo: './princy-hiren-rasania.png',
  photoAlt: 'Princy Hiren Rasania, dietitian',
  photoPos: '50% 12%',
};

export const TESTIMONIALS = [];

// Add approved photos from the live session here: { src, alt, caption }.
// Shoot the dietitian explaining and cooking in a lab coat and apron, plus Jairam's session.
export const WORKSHOP_PHOTOS = [];

export const PROBLEMS = [
  "People know what to eat. They don't know how to make diet food enjoyable every day.",
  'Bland diet food lasts two weeks. Then the old habits come back.',
  'Cook once with someone who knows healthy food recipes, diet plan recipes, and weight loss meals, and healthy eating becomes your default.',
];

export const SWAPS = [
  { from: 'Oil', to: 'Measured spoons, non-stick & air-frying', d: 'Same crunch and colour, with a fraction of the oil. You learn how much is enough, and how to measure it for healthier cooking.' },
  { from: 'Sugar', to: 'Dates, fruit & natural sweetness', d: 'Healthy dessert recipes and drinks that still taste like a treat, sweetened smartly and in sensible amounts.' },
  { from: 'Maida', to: 'Whole wheat, oats & millet flours', d: 'Healthy food recipes like rotis, chillas and bakes with more fibre and protein, and the texture people actually like.' },
];

const PANEER_CHILLA = {
  name: 'Moong dal chilla with paneer',
  src: './dishes/paneer-chilla.webp',
  thumb: './dishes/paneer-chilla-thumb.webp',
  alt: 'Two golden moong dal chillas filled with paneer, served with mint chutney',
};

export const DISHES = [
  {
    name: 'Grilled chicken & quinoa',
    src: './poster.jpeg',
    poster: true,
    alt: 'Grilled chicken, quinoa and fresh vegetables in a bowl',
  },
  PANEER_CHILLA,
  {
    name: 'Chana chaat',
    src: './dishes/chana-chaat.webp',
    thumb: './dishes/chana-chaat-thumb.webp',
    alt: 'Chickpea chaat with cucumber, tomato, pomegranate and lime',
  },
  {
    name: 'Mango shrikhand',
    src: './dishes/mango-shrikhand.webp',
    thumb: './dishes/mango-shrikhand-thumb.webp',
    alt: 'Mango shrikhand topped with fresh mango, pistachios and saffron',
  },
];

// Illustrative only — every recipe in the e-book comes with a card like this.
export const SAMPLE_MACROS = {
  dish: PANEER_CHILLA.name,
  photo: PANEER_CHILLA.thumb,
  serving: '2 chillas',
  kcal: 320,
  protein: 22,
  carbs: 34,
  fat: 10,
};

export const OUTCOMES = [
  { t: 'Read a recipe in macros', d: 'Calories, protein, carbs and fat for any dish you cook.' },
  { t: 'Make smart swaps', d: 'Replace oil, sugar and maida without losing the taste.' },
  { t: 'Cook healthier Indian food', d: 'Lighter vegetarian and non-vegetarian recipes for everyday meals and snacks.' },
  { t: 'Meal prep in less time', d: 'Plan, cook and portion a week of meals.' },
  { t: 'Recipes for every meal', d: 'Breakfasts, lunches, dinners, snacks, desserts and shakes.' },
  { t: '10+ live & 40+ e-book recipes', d: 'Learn 10+ recipes cooked live, plus take home a 40+ recipe e-book with macros for every dish and a sample diet plan.' },
];

export const CATEGORIES = ['High-protein breakfasts', 'Weight-loss lunch & dinner', 'Healthy snacks', 'Guilt-free desserts', 'Pre & post-workout drinks'];

export const AUDIENCE = [
  { t: 'Nutrition students', d: 'Turn nutrition theory into healthy food recipes people will actually eat.' },
  { t: 'Trainers', d: 'Give clients weight loss recipes, not just a calorie number.' },
  { t: 'Home cooks', d: 'Feed the family lighter, without complaints.' },
  { t: 'Anyone losing weight', d: 'Delicious diet food you will still enjoy in month three.' },
];

export const SCHEDULE = [
  { time: '9:30', course: 'Starter', title: 'Calories, macros & healthy swaps' },
  { time: '11:00', course: 'Starter', title: 'Indian dishes made lighter, meal prep' },
  { time: '12:30', course: 'Lunch', title: 'Lunch break (1 hr)' },
  { time: '1:30', course: 'Main', title: 'Live cooking: veg & non-veg recipes' },
  { time: '3:30', course: 'Dessert', title: 'Snacks, desserts & workout drinks' },
  { time: '5:00', course: 'To go', title: 'Q&A and certificates' },
];

export const INCLUDES = [
  '10+ healthy recipes cooked live',
  'Recipe e-book: 40+ recipes with macros',
  'Sample weekly meal plan',
  'FGIIT Certificate of Participation',
  'Access to the batch WhatsApp community',
];

// Display labels only. Dates come from FGIIT > Workshop Dates through /availability.
export const WORKSHOP_LABELS = {
  cupping: 'Cupping & Recovery',
  peptide: 'Peptide Science',
  strength: 'Weightlifting & Powerlifting',
  nutrition: 'Healthy Recipes',
};

export const COMBOS = [{ id: 'all-4', workshops: ['cupping', 'peptide', 'strength', 'nutrition'], name: 'All 4 workshops', includes: 'Cupping · Peptide · Strength · Nutrition', price: 2499, was: 4000 }];

export const FAQS = [
  { q: 'Do I need to be good at cooking?', a: 'No. The recipes are simple, and every step of preparing healthy food is shown live.' },
  { q: 'Are both veg and non-veg options available?', a: 'Yes. The workshop covers vegetarian and non-vegetarian recipes. Choose Veg or Non-veg for each attendee when you book so the team knows your preference.' },
  { q: 'What should I bring to the weight loss recipes workshop?', a: 'A notebook and an appetite. Aprons, ingredients and equipment are provided.' },
  { q: 'Is lunch included?', a: "There's a 1-hour lunch break. Lunch isn't included in the fee, but you get to taste the dishes cooked live." },
  { q: 'What certificate will I get?', a: 'An FGIIT Certificate of Participation at the end of this 1-day Healthy & Weight Loss Recipes Workshop.' },
  { q: 'Can I pay in parts or as a group?', a: 'Coming as 3 or more? Choose the number of seats when you book and each seat gets 10% off automatically. One payment covers everyone.' },
  { q: 'Can I get a refund?', a: 'No. Workshop fees are non-refundable once your seat is booked.' },
  { q: 'Where is the venue?', a: 'INPTA, Near Railway Station, Surat. The exact address, map and parking details are sent with your ticket.' },
  { q: 'What types of healthy food recipes will I learn?', a: "You'll learn 10+ practical Indian recipes live, including healthy breakfast, lunch, dinner, snacks, desserts and shakes." },
  { q: 'Will I get a diet plan or recipe e-book?', a: "Yes. You'll take home an e-book containing 40+ healthy and weight loss recipes with macros, along with a sample meal plan." },
];
