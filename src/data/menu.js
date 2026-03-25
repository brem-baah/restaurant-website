// ── THE EVA EXPERIENCE — Menu Data ────────────────────────────
export const CATEGORIES = ['All', 'Starters', 'Mains', 'Grills', 'Sides', 'Desserts', 'Drinks'];

export const DIETARY_TAGS = {
  vegan:   { label: 'Vegan',      class: 'tag--vegan' },
  spicy:   { label: 'Spicy',      class: 'tag--spicy' },
  gf:      { label: 'GF',         class: 'tag--gf' },
  popular: { label: 'Popular',    class: 'tag--popular' },
  new:     { label: 'New',        class: 'tag--new' },
};

export const menuItems = [
  // ── STARTERS ─────────────────────────────────────────────
  {
    id: 1, category: 'Starters',
    name: 'Kelewele with Groundnuts',
    description: 'Ripe plantain cubes marinated in ginger, garlic, and chili, fried to a caramelized finish and served with crunchy roasted peanuts.',
    price: 35, image: 'https://thumbs.dreamstime.com/b/ghanaian-kelewele-delight-accra-food-photography-vibrant-kitchen-closeup-golden-bananas-spiced-explore-deliciously-popular-367762776.jpg?w=992',
    tags: ['spicy', 'vegan', 'popular'], available: true,
  },
  {
    id: 2, category: 'Starters',
    name: 'Chinchinga (Beef Kebab)',
    description: 'Tender beef skewers coated in a bold suya spice blend, flame-grilled for a smoky, savory bite.',
    price: 45, image: 'https://static.wixstatic.com/media/292a2b_79e88ce3133a481eb8abbf8be8098250~mv2.jpg/v1/fill/w_480,h_360,al_c,q_80,enc_auto/292a2b_79e88ce3133a481eb8abbf8be8098250~mv2.jpg',
    tags: ['spicy', 'popular'], available: true,
  },
  {
    id: 3, category: 'Starters',
    name: 'Nkateɛ Cake (Groundnut Cake)',
    description: 'Traditional peanut brittle, slow-cooked in caramelized sugar for a rich, crunchy treat.',
    price: 25, image: 'https://tse3.mm.bing.net/th/id/OIP.cC8eBNda9m_k6hQtYqm3kgHaLH?pid=ImgDet&w=191&h=286&c=7&o=7&rm=3',
    tags: ['vegan'], available: true,
  },
  {
    id: 4, category: 'Starters',
    name: 'Gari Fortor Balls',
    description: 'Savory gari sautéed with flakes of fish and palm oil, shaped into soft, flavorful bites.',
    price: 30, image: 'https://images.slurrp.com/prod/recipe_images/transcribe/side%20dish/Garri-Fortor.webp',
    tags: ['popular'], available: true,
  },
  {
    id: 5, category: 'Starters',
    name: 'Mini Yam Balls with Pepper Sauce',
    description: 'Crispy golden yam croquettes paired with a spicy, tangy shito dip.',
    price: 38, image: 'https://ocdn.eu/pulscms-transforms/1/AfbktkpTURBXy9iOWIwZTE3Y2U4ODkyNmNhZTE5Nzc2NTJhY2MyNThmYy5qcGeSlQMAAM0CgM0BaJMFzQSwzQJ2',
    tags: ['spicy', 'new'], available: true,
  },

  // ── MAINS ──────────────────────────────────────────────────
  {
    id: 6, category: 'Mains',
    name: 'Fufu with Light Soup (Goat/Chicken)',
    description: 'Smooth pounded cassava and plantain served with a rich, aromatic tomato-based soup and tender meat.',
    price: 95, image: 'https://bunnystyleguide.com/wp-content/uploads/2025/05/Classic-Ghanaian-Fufu-with-Light-Soup.jpg',
    tags: ['gf', 'popular'], available: true,
  },
  {
    id: 7, category: 'Mains',
    name: 'Fufu with Palm Nut Soup',
    description: 'Hearty palm fruit extract soup infused with spices and slow-cooked meat or fish, served with soft fufu.',
    price: 105, image: 'https://tse2.mm.bing.net/th/id/OIP.zYE54GcEeDTl-FlBzOWkxwHaGe?w=563&h=492&rs=1&pid=ImgDetMain&o=7&rm=3',
    tags: ['gf'], available: true,
  },
  {
    id: 8, category: 'Mains',
    name: 'Banku with Tilapia & Pepper Sauce',
    description: 'Fermented corn dough paired with perfectly grilled tilapia and fresh hot pepper relish.',
    price: 110, image: 'https://tse1.mm.bing.net/th/id/OIP.Vavu4fpn0B66z2cDU9nHrgHaF9?rs=1&pid=ImgDetMain&o=7&rm=3',
    tags: ['gf', 'popular'], available: true,
  },
  {
    id: 9, category: 'Mains',
    name: 'Banku with Okro Stew',
    description: 'Silky okra stew loaded with seafood or meat, served alongside tangy banku.',
    price: 120, image: 'https://i.ytimg.com/vi/mw1T4R8YbUg/maxresdefault.jpg',
    tags: ['popular'], available: true,
  },
  {
    id: 10, category: 'Mains',
    name: 'Waakye with Assorted Proteins',
    description: 'Flavorful rice and beans served with spaghetti, egg, meat, gari, and rich shito.',
    price: 85, image: 'https://www.thea-blast.org/wp-content/uploads/2019/01/pasted-image-0-900x671.png',
    tags: ['popular', 'new'], available: true,
  },
  {
    id: 11, category: 'Mains',
    name: 'Jollof Rice with Chicken/Goat',
    description: 'Smoky, well-seasoned rice cooked in tomato base and served with juicy grilled or fried meat.',
    price: 125, image: 'https://img.freepik.com/premium-photo/jollof-rice-adorned-with-succulent-chicken-pieces-golden-fried-plantain-quintessential-dish-west-african-cuisine-with-ample-space-text_965119-34133.jpg?w=1380',
    tags: ['gf', 'popular'], available: true,
  },
  {
    id: 12, category: 'Mains',
    name: 'Ampesi with Kontomire Stew',
    description: 'Boiled yam, plantain, or cocoyam served with a rich cocoyam leaf stew and protein.',
    price: 80, image: 'https://i0.wp.com/travelandmunchies.com/wp-content/uploads/2022/12/IMG_6157-scaled.jpg?resize=1536%2C1097&ssl=1',
    tags: ['gf'], available: true,
  },
  {
    id: 13, category: 'Mains',
    name: 'Eto (Mashed Yam with Egg & Groundnut)',
    description: 'Soft mashed yam blended with palm oil, topped with boiled eggs and groundnuts for a balanced dish.',
    price: 65, image: 'https://i0.wp.com/mealsbymavis.com/wp-content/uploads/2021/12/yam-eto_1_Pin.jpg?resize=768%2C512&ssl=1',
    tags: ['popular'], available: true,
  },
  {
    id: 14, category: 'Mains',
    name: 'Omo Tuo with Groundnut Soup',
    description: 'Soft rice balls paired with creamy peanut soup and tender cuts of meat.',
    price: 90, image: 'https://api.flavournetwork.ca/wp-content/uploads/2023/01/groundnut-soup-feat.jpg',
    tags: ['gf', 'popular'], available: true,
  },
  {
    id: 15, category: 'Mains',
    name: 'Rice Balls with Palm Nut Soup',
    description: 'Light rice dumplings served with deeply flavored palm nut soup rich in spices and protein.',
    price: 95, image: 'https://i.pinimg.com/originals/86/dd/18/86dd18f4f32ad4a92c8da195616f656a.jpg',
    tags: ['gf'], available: true,
  },

  // ── GRILLS ─────────────────────────────────────────────────
  {
    id: 16, category: 'Grills',
    name: 'Grilled Tilapia (Eastern Style)',
    description: 'Whole tilapia marinated in local spices and charcoal-grilled, served with banku and fresh pepper sauce.',
    price: 135, image: 'https://primary.jwwb.nl/public/v/c/i/temp-zciroadcupyfhqpdstwy/j0cltw/grilledtillapia.webp',
    tags: ['gf', 'popular'], available: true,
  },
  {
    id: 17, category: 'Grills',
    name: 'Grilled Guinea Fowl',
    description: 'Lean guinea fowl seasoned with indigenous herbs and grilled to a smoky, tender finish.',
    price: 155, image: 'https://www.johnsaunderson.co.uk/wp-content/uploads/2023/03/guinea-fowl-recipe.jpg',
    tags: ['gf', 'popular'], available: true,
  },
  {
    id: 18, category: 'Grills',
    name: 'Chinchinga Platter (Mixed Meat Skewers)',
    description: 'A selection of beef, chicken, and gizzard skewers, grilled and dusted with suya spice.',
    price: 185, image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80',
    tags: ['spicy', 'popular'], available: true,
  },
  {
    id: 19, category: 'Grills',
    name: 'Grilled Pork with Kɔmi Spice Rub',
    description: 'Juicy pork cuts marinated in a robust local spice blend and grilled for a deep, smoky flavor.',
    price: 165, image: 'https://tse2.mm.bing.net/th/id/OIP.MmOovU8ILgJkAw8KaJgRVAHaFj?rs=1&pid=ImgDetMain&o=7&rm=3',
    tags: ['popular'], available: true,
  },
  {
    id: 20, category: 'Grills',
    name: 'Grilled Catfish with Pepper Relish',
    description: 'Fresh catfish flame-grilled and served with a vibrant, spicy pepper sauce.',
    price: 175, image: 'https://i.ytimg.com/vi/fTzTzcqGE10/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGH8gWyghMA8=&rs=AOn4CLB-F-G3TDyoeIMrbD81fE56ZY66vw',
    tags: ['gf', 'spicy'], available: true,
  },

  // ── DESSERTS ───────────────────────────────────────────────
  {
    id: 21, category: 'Desserts',
    name: 'Bofrot (Puff Puff)',
    description: 'Soft, fluffy deep-fried dough balls with a lightly sweet, golden crust.',
    price: 25, image: 'https://i.pinimg.com/originals/d1/a5/f8/d1a5f8e38e84068aeb553b6882fc45a7.png',
    tags: ['new'], available: true,
  },
  {
    id: 22, category: 'Desserts',
    name: 'Tom Brown Pudding',
    description: 'Smooth, nourishing dessert made from roasted cornmeal, blended with milk and natural sweetness.',
    price: 35, image: 'https://redpendaily.files.wordpress.com/2023/06/img_1813.jpg',
    tags: [], available: true,
  },
  {
    id: 23, category: 'Desserts',
    name: 'Coconut Candy (Kube Cake)',
    description: 'Chewy coconut chunks bound in rich caramelized sugar for a tropical finish.',
    price: 20, image: 'https://i.ytimg.com/vi/XEL6N1W8AHE/maxresdefault.jpg',
    tags: ['popular'], available: true,
  },
  {
    id: 24, category: 'Desserts',
    name: 'Sweet Plantain Chips with Honey Dip',
    description: 'Thinly sliced ripe plantains fried crisp and served with a light honey glaze.',
    price: 25, image: 'https://i0.wp.com/www.ovenrush.com.ng/wp-content/uploads/2020/05/Homemade-Plantain-Chips.jpg?resize=830%2C553&ssl=1',
    tags: ['new'], available: true,
  },
  {
    id: 25, category: 'Desserts',
    name: 'Rice Water & Sugar',
    description: 'Creamy rice-based dessert delicately sweetened for a simple, comforting taste.',
    price: 30, image: 'https://tse4.mm.bing.net/th/id/OIP.7_wo0wKPwxKJOfrmzUtWlwHaFA?rs=1&pid=ImgDetMain&o=7&rm=3',
    tags: [], available: true,
  },

  // ── SIDES ──────────────────────────────────────────────────
  {
    id: 26, category: 'Sides',
    name: 'Fried Plantain (kɔkɔɔ)',
    description: 'Ripe plantain slices fried to a golden caramelized finish, delivering a perfect balance of sweetness and crisp edges.',
    price: 25, image: 'https://i.pinimg.com/736x/75/c1/89/75c189e1cc41f2efcc020b405b5d3d62.jpg',
    tags: ['vegan', 'gf', 'popular'], available: true,
  },
  {
    id: 27, category: 'Sides',
    name: 'Jollof Rice (Side Portion)',
    description: 'Smoky, tomato-infused rice cooked with spices, ideal as an accompaniment to grilled or sauced proteins.',
    price: 35, image: 'https://tse1.mm.bing.net/th/id/OIP.8cqLfvg1Z_7d5_Pb364WfgHaJ4?rs=1&pid=ImgDetMain&o=7&rm=3',
    tags: ['popular'], available: true,
  },
  {
    id: 28, category: 'Sides',
    name: 'Plain Rice',
    description: 'Steamed long-grain rice with a light, fluffy texture, designed to complement rich soups and stews.',
    price: 20, image: 'https://getcurried.com.au/wp-content/uploads/2020/08/plain_rice.jpg',
    tags: ['vegan', 'gf'], available: true,
  },
  {
    id: 29, category: 'Sides',
    name: 'Yam Chips',
    description: 'Thick-cut yam fries, deep-fried until crispy on the outside and soft inside, served with a spicy pepper dip.',
    price: 40, image: 'https://tse3.mm.bing.net/th/id/OIP.pttM_nKTy_9D97j3hu-LTAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
    tags: ['popular', 'spicy'], available: true,
  },
  {
    id: 30, category: 'Sides',
    name: 'Spaghetti',
    description: 'Lightly seasoned stir-fried spaghetti, commonly paired with waakye or served as a flavorful side.',
    price: 30, image: 'https://neuroticmommy.com/wp-content/uploads/2015/07/capellini-tomato-garlic-sauce7-630x420.jpg',
    tags: ['popular'], available: true,
  },

  // ── DRINKS ─────────────────────────────────────────────────
  {
    id: 31, category: 'Drinks',
    name: 'Sobolo (Hibiscus Drink)',
    description: 'A refreshing, deep-red hibiscus infusion spiced with ginger, cloves, and a hint of pineapple for a bold, tangy finish.',
    price: 30, image: 'https://i.pinimg.com/736x/02/98/8f/02988fc58ea73989417a0699bf4d9568.jpg',
    tags: ['vegan', 'gf', 'popular'], available: true,
  },
  {
    id: 32, category: 'Drinks',
    name: 'Asaana (Caramelized Corn Drink)',
    description: 'A naturally fermented corn-based beverage with a smooth texture and lightly sweet, malty flavor.',
    price: 35, image: 'https://ocdn.eu/pulscms-transforms/1/1zDktkqTURBXy85ZmQ0MWJkNGFhYjc3OWE5YTU0MmNiZDVmOWY5MjRhMi5qcGVnkpUDAMzTzQQBzQJAkwXNBLDNAnY',
    tags: ['popular'], available: true,
  },
  {
    id: 33, category: 'Drinks',
    name: 'Fresh Coconut Water',
    description: 'Chilled, naturally hydrating coconut water served straight from the shell for a crisp, clean taste.',
    price: 25, image: 'https://image.shutterstock.com/image-photo/coconut-water-glass-on-wooden-260nw-1347079754.jpg',
    tags: ['vegan', 'gf'], available: true,
  },
  {
    id: 34, category: 'Drinks',
    name: 'Lamugin (Spiced Ginger Drink)',
    description: 'A zesty blend of fresh ginger, cloves, and citrus, delivering a spicy-sweet, invigorating kick.',
    price: 30, image: 'https://tse2.mm.bing.net/th/id/OIP.SRtA5AENzpJHfHVb45-A2gHaHa?pid=ImgDet&w=191&h=191&c=7&o=7&rm=3',
    tags: ['spicy', 'popular'], available: true,
  },
  {
    id: 35, category: 'Drinks',
    name: 'Pineapple & Mint Juice',
    description: 'Freshly pressed pineapple juice infused with cooling mint for a bright, refreshing tropical experience.',
    price: 40, image: 'https://simplygoodcooking.com/wp-content/uploads/2024/11/Pineapple-Mint-Juice.webp',
    tags: ['vegan', 'gf', 'new'], available: true,
  },
];

// Featured items for home page
export const featuredItems = menuItems.filter(i => i.tags.includes('popular')).slice(0, 6);
