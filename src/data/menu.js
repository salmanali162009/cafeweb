/**
 * Digital Menu & Featured Selection Data (Illustrative Demo Content)
 * ---------------------------------------------------------------------------
 * IMPORTANT:
 * Official verified menu items & AED prices are not embedded here to avoid
 * inventing unverified product claims or pricing. Every entry below is
 * structured as clearly labelled illustrative demo content for easy
 * replacement once verified menu data is supplied by COALYARD.
 */

export const MENU_NOTICE = {
  badge: 'ILLUSTRATIVE DEMO MENU',
  title: 'Sample Culinary & Beverage Curation',
  description:
    'The items below are illustrative concept entries created for this VAYEN Digital showcase. Official menu items, availability, and AED prices are confirmed directly at COALYARD.',
};

export const MENU_CATEGORIES = [
  { id: 'all', label: 'All Selections' },
  { id: 'food', label: 'Food' },
  { id: 'main-courses', label: 'Main Courses' },
  { id: 'burgers', label: 'Burgers' },
  { id: 'sides', label: 'Sides' },
  { id: 'desserts', label: 'Desserts' },
  { id: 'drinks', label: 'Drinks' },
];

export const MENU_ITEMS = [
  // Food (Starters, All-Day Plates & Flatbreads)
  {
    id: 'food-charred-flatbread',
    category: 'food',
    categoryLabel: 'Food',
    code: 'F.01',
    name: 'Hearth-Baked Zaatar & Smoked Labneh Flatbread',
    description:
      'Stone-blistered artisan dough brushed with mountain zaatar oil, whipped labneh, and toasted pine nuts.',
    tags: ['Wood-Fired', 'Vegetarian'],
    priceLabel: 'Sample Demo Item',
  },
  {
    id: 'food-truffle-egg-brioche',
    category: 'food',
    categoryLabel: 'Food',
    code: 'F.02',
    name: 'Soft-Scrambled Black Pepper Brioche',
    description:
      'Toasted house brioche layered with slow-folded organic eggs, aged gruyère, and chive brown butter.',
    tags: ['All-Day'],
    priceLabel: 'Sample Demo Item',
  },
  {
    id: 'food-burrata-heirloom',
    category: 'food',
    categoryLabel: 'Food',
    code: 'F.03',
    name: 'Charred Fig & Creamy Burrata Plate',
    description:
      'Chilled artisan burrata finished with blistered figs, aged balsamic reduction, and sourdough crisps.',
    tags: ['Starter', 'Vegetarian'],
    priceLabel: 'Sample Demo Item',
  },

  // Main Courses
  {
    id: 'main-coal-striploin',
    category: 'main-courses',
    categoryLabel: 'Main Courses',
    code: 'M.01',
    name: 'Charcoal-Seared Prime Striploin',
    description:
      'Flame-kissed prime beef cut rested with smoked herb butter, roasted shallots, and flaky Maldon salt.',
    tags: ['Chef Concept', 'Hearth'],
    priceLabel: 'Sample Demo Item',
    featuredKey: 'steak',
  },
  {
    id: 'main-espresso-short-rib',
    category: 'main-courses',
    categoryLabel: 'Main Courses',
    code: 'M.02',
    name: 'Slow-Braised Espresso Glazed Short Rib',
    description:
      'Twelve-hour braised beef rib lacquered in dark-roast jus over silky parsnip silk and charred gremolata.',
    tags: ['Signature Concept'],
    priceLabel: 'Sample Demo Item',
  },
  {
    id: 'main-harissa-sea-bass',
    category: 'main-courses',
    categoryLabel: 'Main Courses',
    code: 'M.03',
    name: 'Coal-Roasted Sea Bass & Saffron Fennel',
    description:
      'Crisp-skin sea bass fillet glazed with mild smoky harissa, braised fennel bulb, and preserved lemon oil.',
    tags: ['Coastal Hearth'],
    priceLabel: 'Sample Demo Item',
  },

  // Burgers
  {
    id: 'burger-double-wagyu',
    category: 'burgers',
    categoryLabel: 'Burgers',
    code: 'B.01',
    name: 'Coal-Smashed Double Wagyu Brioche',
    description:
      'Twin caramelized beef patties, aged sharp cheddar, charred onion jam, and smoked house sauce on warm brioche.',
    tags: ['House Concept'],
    priceLabel: 'Sample Demo Item',
    featuredKey: 'burger',
  },
  {
    id: 'burger-crispy-chicken',
    category: 'burgers',
    categoryLabel: 'Burgers',
    code: 'B.02',
    name: 'Buttermilk Spiced Crunch Chicken Burger',
    description:
      'Crispy free-range thigh glazed in warm honey-pepper emulsion, pickled cucumber slaw, and toasted milk bun.',
    tags: ['Crispy'],
    priceLabel: 'Sample Demo Item',
  },

  // Sides
  {
    id: 'sides-tallow-fries',
    category: 'sides',
    categoryLabel: 'Sides',
    code: 'S.01',
    name: 'Hand-Cut Rosemary & Smoked Salt Fries',
    description:
      'Triple-cooked golden potatoes tossed with crisp rosemary needles, roasted garlic dust, and black truffle aioli.',
    tags: ['Shareable'],
    priceLabel: 'Sample Demo Item',
  },
  {
    id: 'sides-charred-broccolini',
    category: 'sides',
    categoryLabel: 'Sides',
    code: 'S.02',
    name: 'Ember-Charred Broccolini & Hazelnut',
    description:
      'Tender stems flash-seared over coal with crushed toasted hazelnuts, lemon zest, and tahini drizzle.',
    tags: ['Plant-Based'],
    priceLabel: 'Sample Demo Item',
  },
  {
    id: 'sides-crispy-potato-pave',
    category: 'sides',
    categoryLabel: 'Sides',
    code: 'S.03',
    name: 'Layered Smoked Paprika Potato Pavé',
    description:
      'Pressed thin potato terrine fried crisp to golden bronze and finished with whipped sour cream.',
    tags: ['Crisp'],
    priceLabel: 'Sample Demo Item',
  },

  // Desserts
  {
    id: 'dessert-chocolate-tart',
    category: 'desserts',
    categoryLabel: 'Desserts',
    code: 'D.01',
    name: 'Warm Dark Chocolate & Burnt-Honey Tart',
    description:
      'Velvety 70% dark ganache baked in crisp cocoa pastry with vanilla bean gelato and copper sugar tuile.',
    tags: ['Warm', 'Signature Concept'],
    priceLabel: 'Sample Demo Item',
    featuredKey: 'dessert',
  },
  {
    id: 'dessert-espresso-tiramisu',
    category: 'desserts',
    categoryLabel: 'Desserts',
    code: 'D.02',
    name: 'Double-Ristretto Cast-Iron Tiramisu',
    description:
      'Single-origin espresso-soaked savoiardi layered with light mascarpone cream and bitter cocoa dusting.',
    tags: ['Coffee Craft'],
    priceLabel: 'Sample Demo Item',
  },

  // Drinks
  {
    id: 'drinks-iced-spiced-espresso',
    category: 'drinks',
    categoryLabel: 'Drinks',
    code: 'DR.01',
    name: 'Cold-Poured Spiced Espresso & Silky Cream',
    description:
      'Double extraction of dark-roast Arabica poured over hand-cut crystal ice with cardamom-caramel cream cascade.',
    tags: ['Signature Concept', 'Iced'],
    priceLabel: 'Sample Demo Item',
    featuredKey: 'coffee',
  },
  {
    id: 'drinks-v60-single-origin',
    category: 'drinks',
    categoryLabel: 'Drinks',
    code: 'DR.02',
    name: 'Hand-Brewed V60 Single Origin',
    description:
      'Precision manual filter pour highlighting roasted cacao, stone fruit aromatics, and clean balanced finish.',
    tags: ['Manual Brew'],
    priceLabel: 'Sample Demo Item',
  },
  {
    id: 'drinks-smoked-citrus-tonic',
    category: 'drinks',
    categoryLabel: 'Drinks',
    code: 'DR.03',
    name: 'Charred Blood Orange & Rosemary Cooler',
    description:
      'Flame-kissed citrus reduction lifted with botanical tonic, crushed ice, and fresh charred rosemary sprig.',
    tags: ['Zero-Proof'],
    priceLabel: 'Sample Demo Item',
  },
];

export const FEATURED_SHOWCASE = [
  {
    id: 'feat-steak',
    code: '01',
    category: 'Hearth Main',
    title: 'Charcoal-Seared Prime Striploin',
    caption: 'Illustrative Concept Plate — Flame-seared crust with smoked herb butter and dark sea salt.',
    imageKey: 'steak',
    menuCategory: 'main-courses',
  },
  {
    id: 'feat-burger',
    code: '02',
    category: 'Cast-Iron Burger',
    title: 'Coal-Smashed Double Wagyu',
    caption: 'Illustrative Concept Plate — Aged cheddar melt, caramelized shallots, and toasted brioche.',
    imageKey: 'burger',
    menuCategory: 'burgers',
  },
  {
    id: 'feat-coffee',
    code: '03',
    category: 'Brew Bar',
    title: 'Spiced Cream Iced Espresso',
    caption: 'Illustrative Concept Pour — Slow-layered dark roast over crystal ice in smoked glass.',
    imageKey: 'coffee',
    menuCategory: 'drinks',
  },
  {
    id: 'feat-dessert',
    code: '04',
    category: 'Pastry & Ember',
    title: 'Burnt-Honey Dark Chocolate Tart',
    caption: 'Illustrative Concept Dessert — Warm bitter-sweet ganache paired with vanilla bean gelato.',
    imageKey: 'dessert',
    menuCategory: 'desserts',
  },
];
