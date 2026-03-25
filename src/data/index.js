// ── REVIEWS ─────────────────────────────────────────────────
export const reviews = [
  {
    id: 1, name: 'Abena Mensah', rating: 5, date: 'January 2026',
    text: 'Absolutely phenomenal. The Lamb Shank Abunuabunu was a masterpiece — I could taste the patience in every bite. The ambiance is warm yet elegant. Will be back.',
    avatar: 'AM', source: 'Google',
  },
  {
    id: 2, name: 'Kwame Asante', rating: 5, date: 'December 2025',
    text: 'Best dining experience in Akim Oda. The Sobolo Royale is unlike anything I\'ve had. Staff are incredibly attentive without being intrusive. Worth every Cedi.',
    avatar: 'KA', source: 'TripAdvisor',
  },
  {
    id: 3, name: 'Efua Darko', rating: 5, date: 'December 2025',
    text: 'The Coconut Panna Cotta alone is worth the trip. Authentic Ghanaian ingredients elevated with fine-dining technique. My international guests were blown away.',
    avatar: 'ED', source: 'Google',
  },
  {
    id: 4, name: 'James Osei', rating: 4, date: 'November 2025',
    text: 'Outstanding food and presentation. The Jollof here hits different — smoky, rich, perfectly balanced. I only wish the portions were a touch larger!',
    avatar: 'JO', source: 'Google',
  },
  {
    id: 5, name: 'Sarah Boateng', rating: 5, date: 'November 2025',
    text: 'Celebrated my birthday here and the team made it incredibly special. The T-bone steak was cooked to perfection. The restaurant\'s energy is just electric.',
    avatar: 'SB', source: 'TripAdvisor',
  },
  {
    id: 6, name: 'Kofi Adjei', rating: 5, date: 'October 2025',
    text: 'As a chef myself, I have high standards. The Amber Table met and exceeded every single one. The technique, the flavours, the plating — all world-class.',
    avatar: 'KJ', source: 'Google',
  },
];

// ── PROMOTIONS ───────────────────────────────────────────────
export const promotions = [
  {
    id: 1, title: 'Sunday Brunch Experience',
    subtitle: 'Every Sunday 10am – 3pm',
    description: 'Unlimited brunch with live music. Choose from 30+ dishes including our famous Ghanaian breakfast spread, continental options, and bottomless sobolo.',
    price: 'GHS 250 per person',
    badge: 'Weekly',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
    color: '#C9901F',
    expires: null,
    cta: 'Reserve Your Table',
  },
  {
    id: 2, title: 'Date Night Dinner',
    subtitle: 'Wednesday & Thursday Evenings',
    description: '3-course set menu for two with a bottle of house wine, candlelit table and a complimentary Sobolo Royale aperitif on arrival.',
    price: 'GHS 450 for two',
    badge: 'Special',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80',
    color: '#8B3B22',
    expires: '31 March 2026',
    cta: 'Book Date Night',
  },
  {
    id: 3, title: 'Chef\'s Table Experience',
    subtitle: 'Available Fridays — Limited Seats',
    description: 'Exclusive 7-course tasting menu prepared tableside by our Executive Chef. Each course paired with a curated drink. Maximum 8 guests.',
    price: 'GHS 650 per person',
    badge: 'Exclusive',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
    color: '#2C1A0E',
    expires: null,
    cta: 'Enquire Now',
  },
  {
    id: 4, title: 'Corporate Lunch Package',
    subtitle: 'Monday – Friday 12pm – 2:30pm',
    description: 'Premium 2-course business lunch with complimentary still water, freshly baked bread, and speedy service designed for busy professionals.',
    price: 'From GHS 120 per person',
    badge: 'Corporate',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
    color: '#2D7A4F',
    expires: null,
    cta: 'Make Enquiry',
  },
];

// ── GALLERY ──────────────────────────────────────────────────
export const galleryImages = [
  { id: 1, src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=80', category: 'Interior', caption: 'The Main Dining Room' },
  { id: 2, src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900&q=80', category: 'Food', caption: 'Banku & Tilapia' },
  { id: 3, src: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=900&q=80', category: 'Food', caption: 'Jollof & Grilled Chicken' },
  { id: 4, src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=900&q=80', category: 'Interior', caption: 'Private Dining Room' },
  { id: 5, src: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=900&q=80', category: 'Food', caption: 'Lamb Shank Abunuabunu' },
  { id: 6, src: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=900&q=80', category: 'Food', caption: 'Amber T-Bone Steak' },
  { id: 7, src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900&q=80', category: 'Interior', caption: 'The Bar Lounge' },
  { id: 8, src: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=900&q=80', category: 'Drinks', caption: 'Amber Cocktail' },
  { id: 9, src: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=900&q=80', category: 'Drinks', caption: 'Sobolo Royale' },
  { id: 10, src: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=900&q=80', category: 'Food', caption: 'Chocolate Lava Cake' },
  { id: 11, src: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=900&q=80', category: 'Food', caption: 'Coconut Panna Cotta' },
  { id: 12, src: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80', category: 'Events', caption: 'Sunday Brunch' },
];

// ── RESTAURANT INFO ───────────────────────────────────────────
export const restaurantInfo = {
  name: 'The Eva Experience',
  tagline: 'Where Tradition Meets Indulgence',
  description: 'Contemporary African & Continental dining in the heart of Akim Oda.',
  address: '12 Market Avenue, Akim Oda, Ghana',
  phone: '+233 55 886 8522',
  phone2: '+233 53 574 4202',
  email: 'reservations@theevaexperience.com',
  whatsapp: '233558868522',
  mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3970.0!2d-0.98!3d5.84!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sAkim+Oda!5e0!3m2!1sen!2sgh!4v1620000000000!5m2!1sen!2sgh',
  hours: [
    { day: 'Monday – Thursday', time: '11:00 am – 10:00 pm' },
    { day: 'Friday – Saturday', time: '11:00 am – 11:30 pm' },
    { day: 'Sunday',            time: '10:00 am – 10:00 pm' },
  ],
  socials: {
    instagram: 'https://instagram.com/',
    facebook:  'https://facebook.com/',
    twitter:   'https://twitter.com/',
    tiktok:    'https://tiktok.com/',
  },
  adminPassword: 'amber2025',
};
