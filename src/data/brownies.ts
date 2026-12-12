export type BrownieCategory = 'chocolate' | 'nutty' | 'special';

export interface BoxTheme {
  primaryHex: string;
  secondaryHex: string;
  accentHex: string;
  textHex: string;
  badgeText: string;
  cocoaLabel: string;
  flavourTag: string;
  ribbonHex: string;
}

export interface BrownieProduct {
  id: string;
  name: string;
  shortName: string;
  subtitle: string;
  category: BrownieCategory;
  categoryLabel: string;
  isBestSeller: boolean;
  priceInr: number;
  weightGrams: number;
  piecesPerBox: number;
  image: string;
  description: string;
  tastingNotes: string;
  ingredients: string[];
  boxTheme: BoxTheme;
}

export const CRAFTSMANSHIP_IMAGE =
  '/src/assets/images/brownie_craftsmanship_1797059778148.jpg';

export const BROWNIES: BrownieProduct[] = [
  {
    id: 'classic-chocolate',
    name: 'Classic Chocolate Brownie',
    shortName: 'Classic',
    subtitle: 'Signature Crackle-Top Heritage',
    category: 'chocolate',
    categoryLabel: 'Chocolate',
    isBestSeller: true,
    priceInr: 60,
    weightGrams: 65,
    piecesPerBox: 1,
    image: '/src/assets/images/classic_chocolate_brownie_1797059777658.jpg',
    description:
      'Our flagship patisserie brownie with a delicate paper-thin crackle crust and a dense, velvety 70% Belgian dark cocoa center.',
    tastingNotes: 'Roasted cacao, browned cultured butter, whisper of sea salt',
    ingredients: [
      '70% Belgian Dark Couverture',
      'Cultured Normandy-Style Butter',
      'Organic Cane Sugar',
      'Free-Range Eggs',
      'Maldon Sea Salt',
    ],
    boxTheme: {
      primaryHex: '#F7B5C9',
      secondaryHex: '#4A1F14',
      accentHex: '#FFF6EB',
      textHex: '#2D150E',
      badgeText: '100% BELGIAN COCOA',
      cocoaLabel: '70% DARK',
      flavourTag: 'Classic',
      ribbonHex: '#D49B54',
    },
  },
  {
    id: 'walnut-brownie',
    name: 'Walnut Brownie',
    shortName: 'Walnut',
    subtitle: 'Toasted Kashmiri Walnut Crunch',
    category: 'nutty',
    categoryLabel: 'Nutty',
    isBestSeller: false,
    priceInr: 80,
    weightGrams: 70,
    piecesPerBox: 1,
    image: '/src/assets/images/walnut_brownie_1797059778056.jpg',
    description:
      'Slow-roasted Kashmiri walnut halves folded generously through dark espresso-kissed batter and crowned with caramelized walnut shards.',
    tastingNotes: 'Toasted walnut butter, dark roast espresso, silky cocoa',
    ingredients: [
      'Roasted Kashmiri Walnuts',
      '66% Single-Origin Chocolate',
      'Cultured Butter',
      'Arabica Espresso Reduction',
      'Raw Demerara Sugar',
    ],
    boxTheme: {
      primaryHex: '#F2C57C',
      secondaryHex: '#3A1D12',
      accentHex: '#FFF8EE',
      textHex: '#2D150E',
      badgeText: 'ROASTED WALNUTS',
      cocoaLabel: '66% COCOA',
      flavourTag: 'Walnut',
      ribbonHex: '#8A4F24',
    },
  },
  {
    id: 'oreo-brownie',
    name: 'Oreo Brownie',
    shortName: 'Oreo',
    subtitle: 'Cookies & Vanilla Cream Swirl',
    category: 'special',
    categoryLabel: 'Special',
    isBestSeller: false,
    priceInr: 90,
    weightGrams: 75,
    piecesPerBox: 1,
    image: '/src/assets/images/oreo_brownie_1797059778471.jpg',
    description:
      'Fudgy dark cocoa base layered with dark sandwich cookies, finished with a whipped vanilla cream swirl and crisp cookie crumble.',
    tastingNotes: 'Crushed dark wafer, sweet vanilla cream, deep Dutch cocoa',
    ingredients: [
      'Dark Cocoa Sandwich Cookies',
      'Whipped Vanilla Bean Cream',
      '64% Belgian Dark Chocolate',
      'Cultured Butter',
      'Dutched Black Cocoa',
    ],
    boxTheme: {
      primaryHex: '#E8DFD5',
      secondaryHex: '#23130E',
      accentHex: '#FFFDF9',
      textHex: '#23130E',
      badgeText: 'COOKIES & CREAM',
      cocoaLabel: '64% COCOA',
      flavourTag: 'Oreo',
      ribbonHex: '#C9896B',
    },
  },
  {
    id: 'chocolate-fudge',
    name: 'Chocolate Fudge Brownie',
    shortName: 'Fudge',
    subtitle: 'Molten Dark Ganache Core',
    category: 'chocolate',
    categoryLabel: 'Chocolate',
    isBestSeller: true,
    priceInr: 100,
    weightGrams: 75,
    piecesPerBox: 1,
    image: '/src/assets/images/chocolate_fudge_brownie_1797059777371.jpg',
    description:
      'Baked just until the edges set while locking in a luscious, spoonable molten ganache river of warm Belgian chocolate fudge.',
    tastingNotes: 'Liquid dark chocolate ganache, Madagascar vanilla bean, pure velvet',
    ingredients: [
      '72% Dark Chocolate Ganache',
      'Heavy Dairy Cream',
      'Madagascar Bourbon Vanilla',
      'Dutch-Processed Cacao',
      'Cultured Butter',
    ],
    boxTheme: {
      primaryHex: '#5D2A1C',
      secondaryHex: '#F7B5C9',
      accentHex: '#FFF5EA',
      textHex: '#FFF6EB',
      badgeText: 'MOLTEN GANACHE',
      cocoaLabel: '72% FUDGE',
      flavourTag: 'Fudge',
      ribbonHex: '#F2B872',
    },
  },
  {
    id: 'double-chocolate',
    name: 'Double Chocolate Brownie',
    shortName: 'Double Choc',
    subtitle: 'Twin-Origin Dark & Milk Chunks',
    category: 'chocolate',
    categoryLabel: 'Chocolate',
    isBestSeller: true,
    priceInr: 110,
    weightGrams: 80,
    piecesPerBox: 1,
    image: '/src/assets/images/double_chocolate_brownie_1797059778495.jpg',
    description:
      'Studded inside and out with hand-chopped 70% dark and 45% caramelized milk couverture chunks that melt into rich pockets.',
    tastingNotes: 'Caramelized milk chocolate, bittersweet dark shards, cocoa nibs',
    ingredients: [
      '70% Dark Couverture Chunks',
      '45% Caramelized Milk Chocolate',
      'Single-Estate Cacao Powder',
      'Cultured Butter',
      'Fleur de Sel',
    ],
    boxTheme: {
      primaryHex: '#DF8B77',
      secondaryHex: '#2D150E',
      accentHex: '#FFF7EE',
      textHex: '#2D150E',
      badgeText: 'TWIN COUVERTURE',
      cocoaLabel: 'DOUBLE CHOC',
      flavourTag: 'Double Choc',
      ribbonHex: '#3A1C12',
    },
  },
  {
    id: 'red-velvet',
    name: 'Red Velvet Brownie',
    shortName: 'Red Velvet',
    subtitle: 'Crimson Cocoa & Cream Cheese Swirl',
    category: 'special',
    categoryLabel: 'Special',
    isBestSeller: false,
    priceInr: 90,
    weightGrams: 70,
    piecesPerBox: 1,
    image: '/src/assets/images/red_velvet_brownie_1797060188497.jpg',
    description:
      'Velvety crimson cocoa brownie marbled with tangy Madagascar vanilla cream cheese ribbons for a rich, silky finish.',
    tastingNotes: 'Light Dutch cocoa, whipped cream cheese, Madagascar vanilla',
    ingredients: [
      'Natural Crimson Cacao Batter',
      'Artisanal Cream Cheese Swirl',
      'Cultured Butter',
      'Madagascar Vanilla Extract',
      'Pure Cane Sugar',
    ],
    boxTheme: {
      primaryHex: '#B83344',
      secondaryHex: '#FFF6EB',
      accentHex: '#FFFDF9',
      textHex: '#FFF6EB',
      badgeText: 'CREAM CHEESE SWIRL',
      cocoaLabel: 'RED VELVET',
      flavourTag: 'Red Velvet',
      ribbonHex: '#F7B5C9',
    },
  },
  {
    id: 'choco-chip',
    name: 'Choco Chip Brownie',
    shortName: 'Choco Chip',
    subtitle: 'Triple-Chip Crackled Square',
    category: 'chocolate',
    categoryLabel: 'Chocolate',
    isBestSeller: false,
    priceInr: 70,
    weightGrams: 68,
    piecesPerBox: 1,
    image: '/src/assets/images/choco_chip_brownie_1797060187952.jpg',
    description:
      'Classic chewy cocoa fudge brownie generously topped and folded with semi-sweet dark and creamy milk chocolate chips.',
    tastingNotes: 'Semi-sweet chocolate chips, caramelized edges, fudgy center',
    ingredients: [
      '54% Semi-Sweet Chocolate Chips',
      'Belgian Milk Chocolate Drops',
      'Cultured Butter',
      'Dutch Cocoa Powder',
      'Brown Sugar',
    ],
    boxTheme: {
      primaryHex: '#E8B899',
      secondaryHex: '#2D150E',
      accentHex: '#FFF7EE',
      textHex: '#2D150E',
      badgeText: 'TRIPLE CHOCO CHIPS',
      cocoaLabel: '54% CHIPS',
      flavourTag: 'Choco Chip',
      ribbonHex: '#5D2E1E',
    },
  },
  {
    id: 'lotus-biscoff',
    name: 'Lotus Biscoff Brownie',
    shortName: 'Biscoff',
    subtitle: 'Caramelized Speculoos & Cookie Crown',
    category: 'special',
    categoryLabel: 'Special',
    isBestSeller: true,
    priceInr: 120,
    weightGrams: 82,
    piecesPerBox: 1,
    image: '/src/assets/images/lotus_biscoff_brownie_1797060188047.jpg',
    description:
      'Decadent dark chocolate brownie drenched in warm caramelized Lotus Biscoff spread and crowned with a crisp spiced speculoos biscuit.',
    tastingNotes: 'Caramelized cinnamon biscuit, browned butter, 70% dark chocolate',
    ingredients: [
      'Lotus Biscoff Caramel Spread',
      'Whole Speculoos Biscuit',
      '70% Belgian Dark Chocolate',
      'Cultured Butter',
      'Pinch of Cinnamon',
    ],
    boxTheme: {
      primaryHex: '#D98E4B',
      secondaryHex: '#2D150E',
      accentHex: '#FFF8F0',
      textHex: '#2D150E',
      badgeText: 'SPECULOOS CROWN',
      cocoaLabel: 'BISCOFF',
      flavourTag: 'Biscoff',
      ribbonHex: '#3A1C12',
    },
  },
];

export const HERO_BROWNIES = BROWNIES.slice(0, 5);

export const WHY_CHOOSE_PILLARS = [
  {
    index: '01',
    title: 'Single-Origin Belgian Couverture',
    detail:
      'We never bake with compound chocolate or vegetable oils. Every tray starts with tempered 70% Belgian couverture melted low and slow.',
  },
  {
    index: '02',
    title: '24-Hour Cold-Rested Batter',
    detail:
      'Resting our batter overnight hydrates the flour and deepens cacao aromatics, creating our trademark paper-thin crackle crust.',
  },
  {
    index: '03',
    title: 'Zero Preservatives, Always Fresh',
    detail:
      'Mixed, baked, and hand-boxed each morning in small 24-piece batches so your brownies arrive warm-hearted and impeccably fudgy.',
  },
  {
    index: '04',
    title: 'Signature Gift-Ready Packaging',
    detail:
      'Housed in embossed keepsake boxes lined with wax parchment to seal moisture and turn every unboxing into a dessert ritual.',
  },
];

export const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Ananya Deshmukh',
    role: 'Art Director · Mumbai',
    ordered: 'Chocolate Fudge & Classic Box',
    quote:
      'The crackle top on the Classic Brownie is unreal, and warming the Chocolate Fudge square for twelve seconds tastes straight out of a Parisian patisserie.',
  },
  {
    id: 't2',
    name: 'Rohan Malhotra',
    role: 'Hospitality Founder · Bengaluru',
    ordered: 'Walnut & Lotus Biscoff Box',
    quote:
      'We ordered twelve BrownieBox gift boxes for our studio anniversary. Every walnut half was crisp, and the Lotus Biscoff brownie disappeared in minutes.',
  },
  {
    id: 't3',
    name: 'Meera Krishnan',
    role: 'Pastry Columnist · New Delhi',
    ordered: 'Red Velvet & Oreo Brownie Box',
    quote:
      'Finally a luxury brownie that balances richness without cloying sweetness. Both the Red Velvet swirl and Oreo Brownie let real cocoa lead the palate.',
  },
];
