export const chefs = [
  {
    id: 1,
    name: 'Lakshmi Iyer',
    location: 'Jayanagar, Bangalore',
    specialty: 'South Indian',
    rating: 4.8,
    mealsServed: 156,
    available: true,
    image: '👩‍🍳',
    description: 'Traditional South Indian home-cooked meals with 15 years experience'
  },
  {
    id: 2,
    name: 'Meera Sharma',
    location: 'Indiranagar, Bangalore',
    specialty: 'North Indian',
    rating: 4.7,
    mealsServed: 203,
    available: true,
    image: '👩‍🍳',
    description: 'Authentic North Indian cuisine, specializing in diabetic-friendly recipes'
  },
  {
    id: 3,
    name: 'Anjali Reddy',
    location: 'Koramangala, Bangalore',
    specialty: 'Multi-cuisine',
    rating: 4.9,
    mealsServed: 189,
    available: false,
    image: '👩‍🍳',
    description: 'Multi-cuisine expert with nutrition certification'
  },
  {
    id: 4,
    name: 'Priya Das',
    location: 'Whitefield, Bangalore',
    specialty: 'Bengali',
    rating: 4.6,
    mealsServed: 134,
    available: true,
    image: '👩‍🍳',
    description: 'Traditional Bengali recipes adapted for diabetic diet'
  },
  {
    id: 5,
    name: 'Kavita Patel',
    location: 'HSR Layout, Bangalore',
    specialty: 'Gujarati',
    rating: 4.8,
    mealsServed: 178,
    available: true,
    image: '👩‍🍳',
    description: 'Gujarati thali specialist with low-GI options'
  },
  {
    id: 6,
    name: 'Sunita Nair',
    location: 'BTM Layout, Bangalore',
    specialty: 'Kerala',
    rating: 4.7,
    mealsServed: 142,
    available: true,
    image: '👩‍🍳',
    description: 'Kerala cuisine expert focusing on healthy cooking methods'
  }
];

export const meals = {
  1: [
    { id: 101, chefId: 1, name: 'Diabetic Thali', description: 'Brown rice, dal, sabzi, salad', carbs: '45g', calories: 380, price: 180, category: 'Lunch' },
    { id: 102, chefId: 1, name: 'Ragi Dosa', description: 'Finger millet dosa with chutney', carbs: '35g', calories: 250, price: 100, category: 'Breakfast' },
    { id: 103, chefId: 1, name: 'Oats Upma', description: 'Oats with vegetables and peanuts', carbs: '32g', calories: 280, price: 120, category: 'Breakfast' },
    { id: 104, chefId: 1, name: 'Sambar Rice', description: 'Brown rice with mixed vegetable sambar', carbs: '42g', calories: 350, price: 160, category: 'Lunch' }
  ],
  2: [
    { id: 201, chefId: 2, name: 'Multigrain Roti with Dal', description: '2 rotis, dal tadka, cucumber raita', carbs: '38g', calories: 320, price: 150, category: 'Lunch' },
    { id: 202, chefId: 2, name: 'Paneer Bhurji', description: 'Scrambled cottage cheese with vegetables', carbs: '15g', calories: 280, price: 180, category: 'Dinner' },
    { id: 203, chefId: 2, name: 'Vegetable Khichdi', description: 'Mixed dal and rice with vegetables', carbs: '40g', calories: 300, price: 140, category: 'Lunch' },
    { id: 204, chefId: 2, name: 'Besan Chilla', description: 'Gram flour pancake with mint chutney', carbs: '28g', calories: 220, price: 110, category: 'Breakfast' }
  ],
  3: [
    { id: 301, chefId: 3, name: 'Low-GI Biryani', description: 'Brown rice biryani with chicken', carbs: '42g', calories: 400, price: 220, category: 'Lunch' },
    { id: 302, chefId: 3, name: 'Grilled Fish Thali', description: 'Grilled fish with quinoa and salad', carbs: '30g', calories: 380, price: 250, category: 'Dinner' },
    { id: 303, chefId: 3, name: 'Protein Bowl', description: 'Chickpeas, quinoa, vegetables, yogurt', carbs: '35g', calories: 340, price: 190, category: 'Lunch' },
    { id: 304, chefId: 3, name: 'Vegetable Soup Combo', description: 'Mixed vegetable soup with multigrain bread', carbs: '25g', calories: 200, price: 130, category: 'Dinner' }
  ],
  4: [
    { id: 401, chefId: 4, name: 'Bengali Fish Curry', description: 'Fish curry with brown rice', carbs: '40g', calories: 360, price: 210, category: 'Lunch' },
    { id: 402, chefId: 4, name: 'Moong Dal Khichuri', description: 'Yellow lentil rice with vegetables', carbs: '38g', calories: 290, price: 150, category: 'Lunch' },
    { id: 403, chefId: 4, name: 'Shukto', description: 'Mixed vegetable Bengali curry with roti', carbs: '36g', calories: 310, price: 170, category: 'Dinner' },
    { id: 404, chefId: 4, name: 'Egg Curry', description: 'Boiled eggs in light gravy with brown rice', carbs: '42g', calories: 350, price: 180, category: 'Lunch' }
  ],
  5: [
    { id: 501, chefId: 5, name: 'Gujarati Thali', description: 'Bajra roti, dal, vegetables, buttermilk', carbs: '44g', calories: 370, price: 190, category: 'Lunch' },
    { id: 502, chefId: 5, name: 'Dhokla', description: 'Steamed gram flour cake', carbs: '30g', calories: 180, price: 90, category: 'Breakfast' },
    { id: 503, chefId: 5, name: 'Methi Thepla', description: 'Fenugreek flatbread with yogurt', carbs: '35g', calories: 250, price: 120, category: 'Breakfast' },
    { id: 504, chefId: 5, name: 'Kadhi Khichdi', description: 'Yogurt curry with rice and lentils', carbs: '40g', calories: 320, price: 160, category: 'Lunch' }
  ],
  6: [
    { id: 601, chefId: 6, name: 'Kerala Sadya (Mini)', description: 'Rice, sambar, avial, thoran, pachadi', carbs: '48g', calories: 390, price: 200, category: 'Lunch' },
    { id: 602, chefId: 6, name: 'Appam with Stew', description: 'Rice pancakes with vegetable stew', carbs: '38g', calories: 300, price: 170, category: 'Dinner' },
    { id: 603, chefId: 6, name: 'Puttu Kadala', description: 'Steamed rice cake with chickpea curry', carbs: '42g', calories: 330, price: 150, category: 'Breakfast' },
    { id: 604, chefId: 6, name: 'Fish Moilee', description: 'Fish in coconut milk with brown rice', carbs: '40g', calories: 370, price: 220, category: 'Lunch' }
  ]
};
