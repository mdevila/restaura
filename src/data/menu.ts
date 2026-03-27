export interface MenuItem {
  id: number
  name: string
  description: string
  price: number
  image: string
  category: 'starters' | 'mains' | 'pasta' | 'drinks' | 'bundles'
  featured?: boolean
}

export const menuItems: MenuItem[] = [
  {
    id: 1,
    name: 'Smoked Beef Brisket',
    description: 'Slow-smoked USDA beef brisket served on a wooden board with grilled vegetables and our signature BBQ glaze.',
    price: 450,
    image: '/images/brisket.png',
    category: 'mains',
    featured: true,
  },
  {
    id: 2,
    name: 'American Cut Pork Ribs',
    description: 'Fall-off-the-bone tender pork ribs glazed with our house-made smoky BBQ sauce.',
    price: 520,
    image: '/images/ribs.png',
    category: 'mains',
    featured: true,
  },
  {
    id: 3,
    name: 'Smoked Pork Ribs with Java Rice',
    description: 'Glazed smoked pork ribs paired with aromatic java rice and our signature dipping sauce.',
    price: 380,
    image: '/images/ribs-rice.png',
    category: 'mains',
    featured: true,
  },
  {
    id: 4,
    name: 'Scorched Grilled Sandwich',
    description: 'Grilled panini stuffed with smoked meat, peppers, and melted cheese. Served with gravy fries.',
    price: 280,
    image: '/images/sandwich.png',
    category: 'starters',
  },
  {
    id: 5,
    name: 'Scorched Chicken Caesar Salad',
    description: 'Crisp romaine lettuce tossed with shaved parmesan, croutons, and tender smoked chicken.',
    price: 250,
    image: '/images/caesar-salad.png',
    category: 'starters',
  },
  {
    id: 6,
    name: 'Smoked Chicken Pesto Pasta',
    description: 'Al dente spaghetti tossed in basil pesto with chunks of house-smoked chicken and garlic bread.',
    price: 320,
    image: '/images/pesto-pasta.png',
    category: 'pasta',
    featured: true,
  },
  {
    id: 7,
    name: 'Pasta Aglio e Olio',
    description: 'Classic garlic and olive oil pasta topped with parmesan and smoked meat bits.',
    price: 280,
    image: '/images/pasta-aglio.png',
    category: 'pasta',
  },
  {
    id: 8,
    name: 'Cheese Spaghetti',
    description: 'Rich tomato-based spaghetti loaded with melted cheese and seasoned ground meat.',
    price: 290,
    image: '/images/spaghetti.png',
    category: 'pasta',
  },
  {
    id: 9,
    name: 'Smokehouse Platter',
    description: 'A generous spread of smoked meats, fries, grilled vegetables, and java rice for sharing.',
    price: 680,
    image: '/images/platter.png',
    category: 'mains',
  },
  {
    id: 10,
    name: 'Groufie Meal Bundle A',
    description: 'Full rack ribs, 500g smoked USDA beef, scorched chicken salad, java rice, and a pitcher of iced tea.',
    price: 1899,
    image: '/images/groufie-meal.png',
    category: 'bundles',
  },
  {
    id: 11,
    name: 'Groufie Meal Bundle B',
    description: 'Half rack ribs, 500g smoked USDA beef, scorched chicken salad, java rice, and a pitcher of lemonade.',
    price: 1499,
    image: '/images/groufie-meal.png',
    category: 'bundles',
  },
  {
    id: 12,
    name: 'Overload Meal',
    description: 'Choose your smoked meat combo with sides and a drink — the ultimate solo feast.',
    price: 399,
    image: '/images/overload-meal.png',
    category: 'bundles',
  },
  {
    id: 13,
    name: 'Cucumber Lemonade',
    description: 'Refreshing house-made cucumber lemonade, perfect with smoky meats.',
    price: 120,
    image: '/images/ribs-rice.png',
    category: 'drinks',
  },
  {
    id: 14,
    name: 'Iced Tea Pitcher',
    description: 'A full pitcher of classic Nestea iced tea — great for sharing.',
    price: 180,
    image: '/images/groufie-meal.png',
    category: 'drinks',
  },
]

export const categories = [
  { value: 'all', label: 'All Items' },
  { value: 'starters', label: 'Starters' },
  { value: 'mains', label: 'Smoked Meats' },
  { value: 'pasta', label: 'Pasta' },
  { value: 'drinks', label: 'Drinks' },
  { value: 'bundles', label: 'Bundles' },
] as const
