import menu_1 from "../assets/seafood.webp"
import menu_2 from "../assets/poultry.webp";

import menu_3 from "../assets/mutton1.webp";

import menu_4 from "../assets/groceries.webp";

import menu_5 from "../assets/groceries.webp";
import item_1 from "../assets/1755155340939-top-view-fresh-fish-lemon-slices-knife-pomegranate-seeds-bowl-kitchen-table.webp";
import item_2 from "../assets/no-image.webp";


export const menu_List = [
  {
    menu_name: "Seafood",
    menu_image: menu_1,
  },
  {
    menu_name: "Poultry",
    menu_image: menu_2,
  },
  {
    menu_name: "Mutton",
    menu_image: menu_3,
  },
  {
    menu_name: "Ready to cook",
    menu_image: menu_4,
  },
  {
    menu_name: " kitchen groceries",
    menu_image: menu_5,
  },
];
export const item_list = [
  // 🐟 Seafood
  {
    id: 1,
    category: "Seafood",
    name: "Rohu (1kg - 1.5kg)",
    description: "Rui / Rohu Machha / Kendai / Reba",
    price: "₹419/kg",
    image: item_1,
  },
  {
    id: 2,
    category: "Seafood",
    name: "Rohu (1.5kg - 2.5kg)",
    description: "Freshwater Rohu Fish",
    price: "₹679/kg",
    image: item_1,
  },
  {
    id: 3,
    category: "Seafood",
    name: "Rohu (2.5kg - 3.5kg)",
    description: "Premium Rohu Fish",
    price: "₹999/kg",
    image: item_1,
  },
  {
    id: 4,
    category: "Seafood",
    name: "Big Rohu (4.5kg - 6kg)",
    description: "Jumbo Rohu / Large Rohu",
    price: "₹1610/kg",
    image: item_1,
  },

  // 🍗 Chicken
  {
    id: 5,
    category: "Poultry",
    name: "Chicken Curry Cut - Small",
    description: "Small Cut Chicken / Curry Pieces / Desi Curry Cut",
    price: "₹240/kg",
    image: menu_2,
  },
  {
    id: 6,
    category: "Poultry",
    name: "Chicken Curry Cut - Medium",
    description: "Regular Curry Cut / Skinless Chicken",
    price: "₹315/kg",
    image: item_2,
  },
  {
    id: 7,
    category: "Poultry",
    name: "Country Chicken Curry Cut",
    description: "Natural Local Chicken / Desi Chicken Curry Cut",
    price: "₹290/kg",
    image: item_2,
  },
  {
    id: 8,
    category: "Poultry",
    name: "Chicken Full Leg - Thigh",
    description: "Full Leg / Thigh / Leg Quarter",
    price: "₹880/kg",
    image: item_2,
  },

  // 🐐 Mutton
  {
    id: 9,
    category: "Mutton",
    name: "Premium Goat Curry Cut",
    description: "Mutton Curry Cut / Desi Goat Cut / Bone-in Mutton",
    price: "₹490/kg",
    image: menu_3,
  },
  {
    id: 10,
    category: "Mutton",
    name: "Premium Fatless Goat Cut",
    description: "Lean Goat Curry Cut / Trimmed Mutton",
    price: "₹525/kg",
    image: item_2,
  },
  {
    id: 11,
    category: "Mutton",
    name: "Premium Lamb Curry Cut",
    description: "Tender Lamb Pieces / English Mutton Cut",
    price: "₹555/kg",
    image: item_2,
  },
  {
    id: 12,
    category: "Mutton",
    name: "Premium Fatless Lamb Cut",
    description: "Lean Lamb Cut / Low Fat / Trimmed Lamb Cubes",
    price: "₹590/kg",
    image: item_2,
  },
];