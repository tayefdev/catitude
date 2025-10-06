export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: 'cat' | 'dog' | 'bird' | 'fish' | 'small-pets' | 'reptile';
  description: string;
  inStock: boolean;
  rating: number;
  reviews: number;
  sold?: number;
}

export interface Category {
  id: string;
  name: string;
  slug: 'cat' | 'dog' | 'bird' | 'fish' | 'small-pets' | 'reptile';
  icon: string;
  banner: string;
  bannerImage: string;
  bannerColor: string;
  description: string;
}

export const categories: Category[] = [
  {
    id: '1',
    name: 'Cat',
    slug: 'cat',
    icon: '🐱',
    banner: 'For Cat',
    bannerImage: '/src/assets/banner-cat.jpg',
    bannerColor: 'from-pink-400 to-pink-600',
    description: 'Premium cat food, toys, and accessories'
  },
  {
    id: '2', 
    name: 'Dog',
    slug: 'dog',
    icon: '🐕',
    banner: 'For Dog',
    bannerImage: '/src/assets/banner-dog.jpg',
    bannerColor: 'from-blue-400 to-blue-600',
    description: 'High-quality dog food, treats, and supplies'
  },
  {
    id: '3',
    name: 'Bird',
    slug: 'bird', 
    icon: '🐦',
    banner: 'For Bird',
    bannerImage: '/src/assets/banner-bird.jpg',
    bannerColor: 'from-green-400 to-green-600',
    description: 'Bird food, cages, and care essentials'
  },
  {
    id: '4',
    name: 'Fish',
    slug: 'fish',
    icon: '🐠',
    banner: 'For Fish',
    bannerImage: '/src/assets/banner-fish.jpg',
    bannerColor: 'from-cyan-400 to-cyan-600',
    description: 'Aquarium supplies and fish food'
  },
  {
    id: '5',
    name: 'Small Pets',
    slug: 'small-pets',
    icon: '🐹',
    banner: 'For Small Pets',
    bannerImage: '/src/assets/banner-cat.jpg',
    bannerColor: 'from-orange-400 to-orange-600',
    description: 'Food and accessories for rabbits, hamsters, and more'
  },
  {
    id: '6',
    name: 'Reptile',
    slug: 'reptile',
    icon: '🦎',
    banner: 'For Reptile',
    bannerImage: '/src/assets/banner-cat.jpg',
    bannerColor: 'from-purple-400 to-purple-600',
    description: 'Specialized reptile food and habitat essentials'
  }
];

export const sampleProducts: Product[] = [
  // Cat Products (24 items)
  {
    id: 'cat-1',
    name: 'Premium Cat Dry Food Chicken',
    price: 850,
    originalPrice: 950,
    image: '/src/assets/product-cat-food-1.jpg',
    category: 'cat',
    description: 'High-protein chicken-based cat food for adult cats. Made with real chicken and essential nutrients.',
    inStock: true,
    rating: 4.5,
    reviews: 127,
    sold: 340
  },
  {
    id: 'cat-2',
    name: 'Whiskas Ocean Fish Flavor',
    price: 720,
    image: '/src/assets/product-cat-food-2.jpg',
    category: 'cat',
    description: 'Complete and balanced nutrition with ocean fish flavor that cats love.',
    inStock: true,
    rating: 4.3,
    reviews: 89
  },
  {
    id: 'cat-3',
    name: 'Cat Dry Food Tuna',
    price: 680,
    originalPrice: 780,
    image: '/src/assets/product-cat-food-3.jpg',
    category: 'cat',
    description: 'Nutritious dry food with real tuna, perfect for maintaining your cat\'s health.',
    inStock: true,
    rating: 4.4,
    reviews: 156
  },
  {
    id: 'cat-4',
    name: 'Kitten Milk Formula',
    price: 420,
    image: '/src/assets/product-cat-food-4.jpg',
    category: 'cat',
    description: 'Specially formulated milk replacement for kittens under 6 months.',
    inStock: true,
    rating: 4.7,
    reviews: 203
  },
  {
    id: 'cat-5',
    name: 'Royal Canin Persian',
    price: 1250,
    image: '/src/assets/product-cat-food-5.jpg',
    category: 'cat',
    description: 'Breed-specific nutrition for Persian cats with long hair.',
    inStock: true,
    rating: 4.8,
    reviews: 95
  },
  {
    id: 'cat-6',
    name: 'Hill\'s Science Diet',
    price: 1450,
    originalPrice: 1600,
    image: '/src/assets/product-cat-food-6.jpg',
    category: 'cat',
    description: 'Veterinarian recommended nutrition for optimal health.',
    inStock: true,
    rating: 4.9,
    reviews: 312
  },
  {
    id: 'cat-7',
    name: 'Cat Treats Salmon',
    price: 320,
    image: '/api/placeholder/300/300?text=Cat+Salmon+Treats',
    category: 'cat',
    description: 'Delicious salmon treats perfect for training and bonding.',
    inStock: true,
    rating: 4.6,
    reviews: 78
  },
  {
    id: 'cat-8',
    name: 'Indoor Cat Formula',
    price: 980,
    image: '/api/placeholder/300/300?text=Indoor+Cat',
    category: 'cat',
    description: 'Special formula for indoor cats with hairball control.',
    inStock: true,
    rating: 4.4,
    reviews: 142
  },
  {
    id: 'cat-9',
    name: 'Cat Wet Food Variety',
    price: 890,
    originalPrice: 990,
    image: '/api/placeholder/300/300?text=Senior+Cat',
    category: 'cat',
    description: 'Nutrition tailored for cats 7+ years with joint support.',
    inStock: true,
    rating: 4.7,
    reviews: 86
  },
  {
    id: 'cat-10',
    name: 'Cat Wet Food Beef',
    price: 180,
    image: '/api/placeholder/300/300?text=Cat+Beef+Wet',
    category: 'cat',
    description: 'Premium wet food with real beef chunks in gravy.',
    inStock: true,
    rating: 4.5,
    reviews: 234
  },
  {
    id: 'cat-11',
    name: 'Cat Dry Food Grain-Free',
    price: 1120,
    image: '/api/placeholder/300/300?text=Grain+Free+Cat',
    category: 'cat',
    description: 'High-protein, grain-free formula for sensitive cats.',
    inStock: true,
    rating: 4.6,
    reviews: 167
  },
  {
    id: 'cat-12',
    name: 'Cat Hair Ball Control',
    price: 750,
    image: '/api/placeholder/300/300?text=Hairball+Control',
    category: 'cat',
    description: 'Specially formulated to reduce hairball formation.',
    inStock: true,
    rating: 4.3,
    reviews: 119
  },
  {
    id: 'cat-13',
    name: 'Cat Dry Food Organic',
    price: 1350,
    originalPrice: 1500,
    image: '/api/placeholder/300/300?text=Organic+Cat',
    category: 'cat',
    description: 'Certified organic ingredients for natural nutrition.',
    inStock: true,
    rating: 4.8,
    reviews: 203
  },
  {
    id: 'cat-14',
    name: 'Cat Dental Treats',
    price: 280,
    image: '/api/placeholder/300/300?text=Cat+Dental',
    category: 'cat',
    description: 'Helps reduce tartar and freshen breath.',
    inStock: true,
    rating: 4.2,
    reviews: 92
  },
  {
    id: 'cat-15',
    name: 'Multi-Cat Formula',
    price: 1050,
    image: '/api/placeholder/300/300?text=Multi+Cat',
    category: 'cat',
    description: 'Perfect nutrition for households with multiple cats.',
    inStock: true,
    rating: 4.5,
    reviews: 156
  },
  {
    id: 'cat-16',
    name: 'Weight Control Cat Food',
    price: 920,
    image: '/api/placeholder/300/300?text=Weight+Control+Cat',
    category: 'cat',
    description: 'Low-calorie formula for overweight cats.',
    inStock: true,
    rating: 4.4,
    reviews: 134
  },
  {
    id: 'cat-17',
    name: 'Cat Food Turkey & Rice',
    price: 680,
    originalPrice: 750,
    image: '/api/placeholder/300/300?text=Turkey+Rice+Cat',
    category: 'cat',
    description: 'Lean turkey protein with brown rice for easy digestion.',
    inStock: true,
    rating: 4.6,
    reviews: 187
  },
  {
    id: 'cat-18',
    name: 'Kitten Growth Formula',
    price: 820,
    image: '/api/placeholder/300/300?text=Kitten+Growth',
    category: 'cat',
    description: 'Essential nutrients for growing kittens 0-12 months.',
    inStock: true,
    rating: 4.8,
    reviews: 245
  },
  {
    id: 'cat-19',
    name: 'Cat Food Lamb & Vegetables',
    price: 950,
    image: '/api/placeholder/300/300?text=Lamb+Veg+Cat',
    category: 'cat',
    description: 'Novel protein with garden vegetables for variety.',
    inStock: true,
    rating: 4.3,
    reviews: 98
  },
  {
    id: 'cat-20',
    name: 'Sensitive Stomach Cat Food',
    price: 1080,
    image: '/api/placeholder/300/300?text=Sensitive+Cat',
    category: 'cat',
    description: 'Gentle formula for cats with digestive sensitivities.',
    inStock: true,
    rating: 4.7,
    reviews: 176
  },
  {
    id: 'cat-21',
    name: 'Cat Freeze-Dried Treats',
    price: 450,
    originalPrice: 520,
    image: '/api/placeholder/300/300?text=Freeze+Dried+Cat',
    category: 'cat',
    description: 'Pure meat treats with no additives or preservatives.',
    inStock: true,
    rating: 4.9,
    reviews: 67
  },
  {
    id: 'cat-22',
    name: 'High Protein Cat Food',
    price: 1180,
    image: '/api/placeholder/300/300?text=High+Protein+Cat',
    category: 'cat',
    description: 'Extra protein for active and outdoor cats.',
    inStock: true,
    rating: 4.6,
    reviews: 145
  },
  {
    id: 'cat-23',
    name: 'Cat Treats Premium Mix',
    price: 380,
    image: '/api/placeholder/300/300?text=Cat+Variety+Pack',
    category: 'cat',
    description: 'Mixed flavors pack for picky eaters.',
    inStock: true,
    rating: 4.4,
    reviews: 213
  },
  {
    id: 'cat-24',
    name: 'Premium Cat Milk',
    price: 220,
    image: '/api/placeholder/300/300?text=Cat+Milk+Premium',
    category: 'cat',
    description: 'Lactose-free milk specially formulated for cats.',
    inStock: true,
    rating: 4.5,
    reviews: 89
  },
  
  // Dog Products (24 items)
  {
    id: 'dog-1',
    name: 'Pedigree Adult Chicken',
    price: 1200,
    originalPrice: 1350,
    image: '/api/placeholder/300/300?text=Pedigree+Chicken',
    category: 'dog',
    description: 'Complete nutrition for adult dogs with real chicken and vegetables.',
    inStock: true,
    rating: 4.2,
    reviews: 342
  },
  {
    id: 'dog-2',
    name: 'Drools Chicken & Egg',
    price: 950,
    image: '/api/placeholder/300/300?text=Drools+Food',
    category: 'dog',
    description: 'Premium dog food with chicken and egg for strong muscles and shiny coat.',
    inStock: true,
    rating: 4.6,
    reviews: 178
  },
  {
    id: 'dog-3',
    name: 'Royal Canin Medium Adult',
    price: 1580,
    image: '/api/placeholder/300/300?text=Royal+Canin',
    category: 'dog',
    description: 'Scientifically formulated nutrition for medium breed adult dogs.',
    inStock: false,
    rating: 4.8,
    reviews: 267
  },
  {
    id: 'dog-4',
    name: 'Dog Training Treats',
    price: 380,
    image: '/api/placeholder/300/300?text=Dog+Treats',
    category: 'dog',
    description: 'Healthy training treats perfect for rewarding good behavior.',
    inStock: true,
    rating: 4.4,
    reviews: 95
  },
  {
    id: 'dog-5',
    name: 'Puppy Growth Formula',
    price: 1450,
    originalPrice: 1600,
    image: '/api/placeholder/300/300?text=Puppy+Growth',
    category: 'dog',
    description: 'Essential nutrients for growing puppies 2-12 months.',
    inStock: true,
    rating: 4.7,
    reviews: 289
  },
  {
    id: 'dog-6',
    name: 'Large Breed Adult Food',
    price: 1750,
    image: '/api/placeholder/300/300?text=Large+Breed',
    category: 'dog',
    description: 'Specially formulated for large breed dogs over 25kg.',
    inStock: true,
    rating: 4.6,
    reviews: 156
  },
  {
    id: 'dog-7',
    name: 'Senior Dog Formula',
    price: 1320,
    image: '/api/placeholder/300/300?text=Senior+Dog',
    category: 'dog',
    description: 'Age-appropriate nutrition for dogs 7+ years.',
    inStock: true,
    rating: 4.5,
    reviews: 123
  },
  {
    id: 'dog-8',
    name: 'Grain-Free Dog Food',
    price: 1680,
    originalPrice: 1850,
    image: '/api/placeholder/300/300?text=Grain+Free+Dog',
    category: 'dog',
    description: 'High-protein, grain-free formula for sensitive dogs.',
    inStock: true,
    rating: 4.8,
    reviews: 234
  },
  {
    id: 'dog-9',
    name: 'Small Breed Formula',
    price: 890,
    image: '/api/placeholder/300/300?text=Small+Breed',
    category: 'dog',
    description: 'Smaller kibble size perfect for small breed dogs.',
    inStock: true,
    rating: 4.4,
    reviews: 167
  },
  {
    id: 'dog-10',
    name: 'Dog Wet Food Beef',
    price: 280,
    image: '/api/placeholder/300/300?text=Dog+Beef+Wet',
    category: 'dog',
    description: 'Premium wet food with real beef chunks and vegetables.',
    inStock: true,
    rating: 4.3,
    reviews: 198
  },
  {
    id: 'dog-11',
    name: 'Weight Management Dog Food',
    price: 1250,
    image: '/api/placeholder/300/300?text=Weight+Management+Dog',
    category: 'dog',
    description: 'Low-calorie formula for overweight dogs.',
    inStock: true,
    rating: 4.6,
    reviews: 145
  },
  {
    id: 'dog-12',
    name: 'Active Dog High Energy',
    price: 1550,
    originalPrice: 1700,
    image: '/api/placeholder/300/300?text=Active+Dog',
    category: 'dog',
    description: 'High-energy formula for working and active dogs.',
    inStock: true,
    rating: 4.7,
    reviews: 187
  },
  {
    id: 'dog-13',
    name: 'Dental Care Dog Food',
    price: 1180,
    image: '/api/placeholder/300/300?text=Dental+Dog',
    category: 'dog',
    description: 'Helps reduce tartar buildup and promotes oral health.',
    inStock: true,
    rating: 4.2,
    reviews: 112
  },
  {
    id: 'dog-14',
    name: 'Sensitive Skin Dog Food',
    price: 1420,
    image: '/api/placeholder/300/300?text=Sensitive+Skin+Dog',
    category: 'dog',
    description: 'Hypoallergenic formula for dogs with skin allergies.',
    inStock: true,
    rating: 4.8,
    reviews: 203
  },
  {
    id: 'dog-15',
    name: 'Dog Biscuits Variety',
    price: 320,
    image: '/api/placeholder/300/300?text=Dog+Biscuits',
    category: 'dog',
    description: 'Crunchy biscuits in multiple flavors.',
    inStock: true,
    rating: 4.1,
    reviews: 89
  },
  {
    id: 'dog-16',
    name: 'Premium Dog Chews',
    price: 450,
    originalPrice: 520,
    image: '/api/placeholder/300/300?text=Dog+Chews',
    category: 'dog',
    description: 'Long-lasting natural chews for dental health.',
    inStock: true,
    rating: 4.5,
    reviews: 156
  },
  {
    id: 'dog-17',
    name: 'Organic Dog Food',
    price: 1890,
    image: '/api/placeholder/300/300?text=Organic+Dog',
    category: 'dog',
    description: 'Certified organic ingredients for natural nutrition.',
    inStock: true,
    rating: 4.9,
    reviews: 78
  },
  {
    id: 'dog-18',
    name: 'Dog Food Fish & Sweet Potato',
    price: 1350,
    image: '/api/placeholder/300/300?text=Fish+Sweet+Potato',
    category: 'dog',
    description: 'Novel protein with sweet potato for easy digestion.',
    inStock: true,
    rating: 4.4,
    reviews: 134
  },
  {
    id: 'dog-19',
    name: 'Freeze-Dried Dog Treats',
    price: 680,
    image: '/api/placeholder/300/300?text=Freeze+Dried+Dog',
    category: 'dog',
    description: 'Pure meat treats with no additives.',
    inStock: true,
    rating: 4.8,
    reviews: 67
  },
  {
    id: 'dog-20',
    name: 'Joint Support Dog Food',
    price: 1480,
    originalPrice: 1650,
    image: '/api/placeholder/300/300?text=Joint+Support',
    category: 'dog',
    description: 'Added glucosamine and chondroitin for joint health.',
    inStock: true,
    rating: 4.7,
    reviews: 198
  },
  {
    id: 'dog-21',
    name: 'Dog Food Turkey & Barley',
    price: 1180,
    image: '/api/placeholder/300/300?text=Turkey+Barley',
    category: 'dog',
    description: 'Lean turkey with wholesome barley.',
    inStock: true,
    rating: 4.3,
    reviews: 145
  },
  {
    id: 'dog-22',
    name: 'Digestive Care Dog Food',
    price: 1350,
    image: '/api/placeholder/300/300?text=Digestive+Care',
    category: 'dog',
    description: 'Probiotics and prebiotics for healthy digestion.',
    inStock: true,
    rating: 4.6,
    reviews: 176
  },
  {
    id: 'dog-23',
    name: 'All Life Stages Dog Food',
    price: 1250,
    image: '/api/placeholder/300/300?text=All+Life+Stages',
    category: 'dog',
    description: 'Suitable for puppies, adults, and senior dogs.',
    inStock: true,
    rating: 4.4,
    reviews: 234
  },
  {
    id: 'dog-24',
    name: 'Dog Milk Bones',
    price: 280,
    image: '/api/placeholder/300/300?text=Milk+Bones',
    category: 'dog',
    description: 'Classic milk bones for all dog sizes.',
    inStock: true,
    rating: 4.2,
    reviews: 156
  },

  // Bird Products (24 items)
  {
    id: 'bird-1',
    name: 'Premium Bird Seed Mix',
    price: 320,
    image: '/api/placeholder/300/300?text=Bird+Seeds',
    category: 'bird',
    description: 'Nutritious seed mix with sunflower seeds, millet, and other essentials.',
    inStock: true,
    rating: 4.3,
    reviews: 67
  },
  {
    id: 'bird-2',
    name: 'Canary Food Special',
    price: 280,
    originalPrice: 320,
    image: '/api/placeholder/300/300?text=Canary+Food',
    category: 'bird',
    description: 'Specially formulated food for canaries with added vitamins.',
    inStock: true,
    rating: 4.5,
    reviews: 42
  },
  {
    id: 'bird-3',
    name: 'Parakeet Premium Diet',
    price: 450,
    image: '/api/placeholder/300/300?text=Parakeet+Food',
    category: 'bird',
    description: 'Complete nutrition for parakeets with natural ingredients.',
    inStock: true,
    rating: 4.2,
    reviews: 33
  },
  {
    id: 'bird-4',
    name: 'Bird Vitamin Supplement',
    price: 180,
    image: '/api/placeholder/300/300?text=Bird+Vitamins',
    category: 'bird',
    description: 'Essential vitamins and minerals to keep your bird healthy.',
    inStock: true,
    rating: 4.6,
    reviews: 28
  },
  {
    id: 'bird-5',
    name: 'Cockatiel Complete Food',
    price: 380,
    originalPrice: 420,
    image: '/api/placeholder/300/300?text=Cockatiel+Food',
    category: 'bird',
    description: 'Balanced nutrition specifically for cockatiels.',
    inStock: true,
    rating: 4.7,
    reviews: 89
  },
  {
    id: 'bird-6',
    name: 'Parrot Premium Pellets',
    price: 680,
    image: '/api/placeholder/300/300?text=Parrot+Pellets',
    category: 'bird',
    description: 'High-quality pellets for large parrots.',
    inStock: true,
    rating: 4.8,
    reviews: 156
  },
  {
    id: 'bird-7',
    name: 'Finch Seed Blend',
    price: 220,
    image: '/api/placeholder/300/300?text=Finch+Seeds',
    category: 'bird',
    description: 'Small seeds perfect for finches and small birds.',
    inStock: true,
    rating: 4.4,
    reviews: 45
  },
  {
    id: 'bird-8',
    name: 'Bird Treat Sticks Honey',
    price: 150,
    image: '/api/placeholder/300/300?text=Bird+Treat+Sticks',
    category: 'bird',
    description: 'Honey-coated treat sticks for all bird types.',
    inStock: true,
    rating: 4.3,
    reviews: 78
  },
  {
    id: 'bird-9',
    name: 'Lovebird Special Mix',
    price: 350,
    originalPrice: 390,
    image: '/api/placeholder/300/300?text=Lovebird+Mix',
    category: 'bird',
    description: 'Nutritious blend designed for lovebirds.',
    inStock: true,
    rating: 4.6,
    reviews: 67
  },
  {
    id: 'bird-10',
    name: 'Bird Calcium Supplement',
    price: 120,
    image: '/api/placeholder/300/300?text=Bird+Calcium',
    category: 'bird',
    description: 'Essential calcium for egg-laying birds.',
    inStock: true,
    rating: 4.5,
    reviews: 34
  },
  {
    id: 'bird-11',
    name: 'Budgie Daily Diet',
    price: 280,
    image: '/api/placeholder/300/300?text=Budgie+Food',
    category: 'bird',
    description: 'Complete daily nutrition for budgerigars.',
    inStock: true,
    rating: 4.4,
    reviews: 123
  },
  {
    id: 'bird-12',
    name: 'Wild Bird Seed Mix',
    price: 420,
    image: '/api/placeholder/300/300?text=Wild+Bird+Seeds',
    category: 'bird',
    description: 'Attract wild birds to your garden.',
    inStock: true,
    rating: 4.2,
    reviews: 89
  },
  {
    id: 'bird-13',
    name: 'Bird Egg Food Supplement',
    price: 250,
    originalPrice: 280,
    image: '/api/placeholder/300/300?text=Egg+Food',
    category: 'bird',
    description: 'Protein-rich supplement for breeding birds.',
    inStock: true,
    rating: 4.7,
    reviews: 56
  },
  {
    id: 'bird-14',
    name: 'Organic Bird Food',
    price: 580,
    image: '/api/placeholder/300/300?text=Organic+Bird',
    category: 'bird',
    description: 'Certified organic seeds and grains.',
    inStock: true,
    rating: 4.8,
    reviews: 78
  },
  {
    id: 'bird-15',
    name: 'Bird Millet Spray',
    price: 180,
    image: '/api/placeholder/300/300?text=Millet+Spray',
    category: 'bird',
    description: 'Natural millet sprays for foraging behavior.',
    inStock: true,
    rating: 4.6,
    reviews: 92
  },
  {
    id: 'bird-16',
    name: 'Conure Complete Diet',
    price: 520,
    image: '/api/placeholder/300/300?text=Conure+Diet',
    category: 'bird',
    description: 'Specialized nutrition for conures.',
    inStock: true,
    rating: 4.5,
    reviews: 67
  },
  {
    id: 'bird-17',
    name: 'Bird Conditioning Food',
    price: 380,
    originalPrice: 420,
    image: '/api/placeholder/300/300?text=Conditioning+Food',
    category: 'bird',
    description: 'High-energy food for breeding season.',
    inStock: true,
    rating: 4.7,
    reviews: 45
  },
  {
    id: 'bird-18',
    name: 'Hand-Feeding Formula',
    price: 450,
    image: '/api/placeholder/300/300?text=Hand+Feeding',
    category: 'bird',
    description: 'Complete nutrition for hand-feeding baby birds.',
    inStock: true,
    rating: 4.9,
    reviews: 134
  },
  {
    id: 'bird-19',
    name: 'Bird Fruit & Nut Mix',
    price: 680,
    image: '/api/placeholder/300/300?text=Fruit+Nut+Mix',
    category: 'bird',
    description: 'Premium mix with dried fruits and nuts.',
    inStock: true,
    rating: 4.6,
    reviews: 89
  },
  {
    id: 'bird-20',
    name: 'Seed-Free Bird Pellets',
    price: 520,
    image: '/api/placeholder/300/300?text=Seed+Free+Pellets',
    category: 'bird',
    description: 'Complete pellet diet without seeds.',
    inStock: true,
    rating: 4.4,
    reviews: 76
  },
  {
    id: 'bird-21',
    name: 'Bird Probiotic Supplement',
    price: 220,
    originalPrice: 250,
    image: '/api/placeholder/300/300?text=Bird+Probiotic',
    category: 'bird',
    description: 'Supports digestive health in birds.',
    inStock: true,
    rating: 4.8,
    reviews: 123
  },
  {
    id: 'bird-22',
    name: 'Macaw Large Pellets',
    price: 890,
    image: '/api/placeholder/300/300?text=Macaw+Pellets',
    category: 'bird',
    description: 'Large pellets designed for macaws.',
    inStock: true,
    rating: 4.7,
    reviews: 45
  },
  {
    id: 'bird-23',
    name: 'Bird Digestive Aid',
    price: 180,
    image: '/api/placeholder/300/300?text=Digestive+Aid',
    category: 'bird',
    description: 'Natural digestive aid for all birds.',
    inStock: true,
    rating: 4.5,
    reviews: 67
  },
  {
    id: 'bird-24',
    name: 'Premium Mixed Grain',
    price: 420,
    image: '/api/placeholder/300/300?text=Mixed+Grain',
    category: 'bird',
    description: 'High-quality grain mix for all bird species.',
    inStock: true,
    rating: 4.3,
    reviews: 98
  },

  // Fish Products (24 items)
  {
    id: 'fish-1',
    name: 'Goldfish Flake Food',
    price: 150,
    image: '/api/placeholder/300/300?text=Goldfish+Food',
    category: 'fish',
    description: 'High-quality flake food specially made for goldfish.',
    inStock: true,
    rating: 4.1,
    reviews: 124
  },
  {
    id: 'fish-2',
    name: 'Tropical Fish Premium',
    price: 220,
    originalPrice: 250,
    image: '/api/placeholder/300/300?text=Tropical+Fish',
    category: 'fish',
    description: 'Nutritious food for tropical fish with color enhancers.',
    inStock: true,
    rating: 4.4,
    reviews: 89
  },
  {
    id: 'fish-3',
    name: 'Betta Fish Special Food',
    price: 180,
    image: '/api/placeholder/300/300?text=Betta+Food',
    category: 'fish',
    description: 'Premium pellets designed specifically for betta fish.',
    inStock: true,
    rating: 4.7,
    reviews: 156
  },
  {
    id: 'fish-4',
    name: 'Aquarium Water Treatment',
    price: 350,
    image: '/api/placeholder/300/300?text=Water+Treatment',
    category: 'fish',
    description: 'Keeps aquarium water clean and safe for all fish types.',
    inStock: true,
    rating: 4.3,
    reviews: 72
  },
  {
    id: 'fish-5',
    name: 'Cichlid Specialized Food',
    price: 320,
    originalPrice: 360,
    image: '/api/placeholder/300/300?text=Cichlid+Food',
    category: 'fish',
    description: 'High-protein food designed for cichlids.',
    inStock: true,
    rating: 4.6,
    reviews: 98
  },
  {
    id: 'fish-6',
    name: 'Marine Fish Flakes',
    price: 280,
    image: '/api/placeholder/300/300?text=Marine+Flakes',
    category: 'fish',
    description: 'Complete nutrition for saltwater marine fish.',
    inStock: true,
    rating: 4.5,
    reviews: 134
  },
  {
    id: 'fish-7',
    name: 'Koi Fish Premium Food',
    price: 450,
    image: '/api/placeholder/300/300?text=Koi+Food',
    category: 'fish',
    description: 'High-quality pellets for koi and pond fish.',
    inStock: true,
    rating: 4.8,
    reviews: 76
  },
  {
    id: 'fish-8',
    name: 'Frozen Bloodworms',
    price: 120,
    image: '/api/placeholder/300/300?text=Bloodworms',
    category: 'fish',
    description: 'Natural frozen bloodworms for carnivorous fish.',
    inStock: true,
    rating: 4.7,
    reviews: 187
  },
  {
    id: 'fish-9',
    name: 'Algae Wafers',
    price: 180,
    originalPrice: 210,
    image: '/api/placeholder/300/300?text=Algae+Wafers',
    category: 'fish',
    description: 'Sinking wafers for bottom-feeding fish.',
    inStock: true,
    rating: 4.4,
    reviews: 145
  },
  {
    id: 'fish-10',
    name: 'Fish Vitamin Drops',
    price: 220,
    image: '/api/placeholder/300/300?text=Fish+Vitamins',
    category: 'fish',
    description: 'Essential vitamins to boost fish immunity.',
    inStock: true,
    rating: 4.6,
    reviews: 89
  },
  {
    id: 'fish-11',
    name: 'Discus Fish Food',
    price: 380,
    image: '/api/placeholder/300/300?text=Discus+Food',
    category: 'fish',
    description: 'Premium granules for discus fish.',
    inStock: true,
    rating: 4.8,
    reviews: 67
  },
  {
    id: 'fish-12',
    name: 'Aquarium pH Adjuster',
    price: 280,
    image: '/api/placeholder/300/300?text=pH+Adjuster',
    category: 'fish',
    description: 'Safely adjusts and maintains aquarium pH.',
    inStock: true,
    rating: 4.2,
    reviews: 123
  },
  {
    id: 'fish-13',
    name: 'Color Enhancing Food',
    price: 320,
    originalPrice: 370,
    image: '/api/placeholder/300/300?text=Color+Enhancer',
    category: 'fish',
    description: 'Brings out vibrant colors in ornamental fish.',
    inStock: true,
    rating: 4.7,
    reviews: 156
  },
  {
    id: 'fish-14',
    name: 'Fry Baby Fish Food',
    price: 180,
    image: '/api/placeholder/300/300?text=Fry+Food',
    category: 'fish',
    description: 'Ultra-fine food for baby fish.',
    inStock: true,
    rating: 4.9,
    reviews: 98
  },
  {
    id: 'fish-15',
    name: 'Bottom Feeder Pellets',
    price: 220,
    image: '/api/placeholder/300/300?text=Bottom+Feeder',
    category: 'fish',
    description: 'Sinking pellets for catfish and loaches.',
    inStock: true,
    rating: 4.5,
    reviews: 134
  },
  {
    id: 'fish-16',
    name: 'Freeze-Dried Brine Shrimp',
    price: 280,
    originalPrice: 320,
    image: '/api/placeholder/300/300?text=Brine+Shrimp',
    category: 'fish',
    description: 'Natural freeze-dried brine shrimp treat.',
    inStock: true,
    rating: 4.6,
    reviews: 176
  },
  {
    id: 'fish-17',
    name: 'Aquarium Salt',
    price: 120,
    image: '/api/placeholder/300/300?text=Aquarium+Salt',
    category: 'fish',
    description: 'Pure aquarium salt for freshwater fish.',
    inStock: true,
    rating: 4.3,
    reviews: 89
  },
  {
    id: 'fish-18',
    name: 'Pleco Veggie Wafers',
    price: 250,
    image: '/api/placeholder/300/300?text=Pleco+Wafers',
    category: 'fish',
    description: 'Vegetable-based wafers for pleco fish.',
    inStock: true,
    rating: 4.7,
    reviews: 123
  },
  {
    id: 'fish-19',
    name: 'Fish Medication Kit',
    price: 450,
    image: '/api/placeholder/300/300?text=Fish+Medicine',
    category: 'fish',
    description: 'Complete medication kit for common fish diseases.',
    inStock: true,
    rating: 4.4,
    reviews: 67
  },
  {
    id: 'fish-20',
    name: 'Turtle Food Pellets',
    price: 320,
    originalPrice: 380,
    image: '/api/placeholder/300/300?text=Turtle+Food',
    category: 'fish',
    description: 'Balanced nutrition for aquatic turtles.',
    inStock: true,
    rating: 4.5,
    reviews: 145
  },
  {
    id: 'fish-21',
    name: 'Live Plant Fertilizer',
    price: 280,
    image: '/api/placeholder/300/300?text=Plant+Fertilizer',
    category: 'fish',
    description: 'Nutrients for healthy aquarium plants.',
    inStock: true,
    rating: 4.6,
    reviews: 98
  },
  {
    id: 'fish-22',
    name: 'Angelfish Complete Food',
    price: 350,
    image: '/api/placeholder/300/300?text=Angelfish+Food',
    category: 'fish',
    description: 'Specialized nutrition for angelfish.',
    inStock: true,
    rating: 4.8,
    reviews: 76
  },
  {
    id: 'fish-23',
    name: 'Water Conditioner Plus',
    price: 180,
    image: '/api/placeholder/300/300?text=Water+Conditioner',
    category: 'fish',
    description: 'Advanced water conditioner with stress coat.',
    inStock: true,
    rating: 4.4,
    reviews: 167
  },
  {
    id: 'fish-24',
    name: 'Guppy Color Food',
    price: 220,
    originalPrice: 260,
    image: '/api/placeholder/300/300?text=Guppy+Food',
    category: 'fish',
    description: 'Small pellets perfect for guppies and small fish.',
    inStock: true,
    rating: 4.7,
    reviews: 123
  }
];