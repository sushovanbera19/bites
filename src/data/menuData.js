// Central seed data for dishes. This mimics what a Python backend would
// eventually return from something like GET /api/menu
// Replace src/services/api.js internals with real fetch() calls later —
// every page in this app only talks to that service layer, never this file
// directly, so swapping the data source will not require touching UI code.

import platter from "../assets/images/platter.jpeg";
import chef from "../assets/images/chef.jpeg";
import desart from "../assets/images/desart.jpeg";
import dishes from "../assets/images/dishes.png";
import sankes from "../assets/images/sankes.jpeg";
import oip from "../assets/images/OIP.jpeg";

export const categories = [
  "All",
  "Starters",
  "Main Course",
  "Burgers & Sandwiches",
  "Desserts",
  "Beverages",
];

export const menuData = [
  {
    id: 1,
    title: "Chicken Burger",
    category: "Burgers & Sandwiches",
    image: platter,
    rating: 4,
    description:
      "Juicy grilled chicken patty, melted cheese and fresh lettuce stacked in a toasted brioche bun.",
    price: 13.44,
    tags: ["Non Vegetarian", "American", "Main Course"],
    calories: 540,
    isPopular: true,
  },
  {
    id: 2,
    title: "Margherita Pizza",
    category: "Main Course",
    image: dishes,
    rating: 5,
    description:
      "Classic wood-fired pizza with San Marzano tomato sauce, fresh mozzarella and basil.",
    price: 16.0,
    tags: ["Vegetarian", "Italian", "Main Course"],
    calories: 680,
    isPopular: true,
  },
  {
    id: 3,
    title: "Creamy Alfredo Pasta",
    category: "Main Course",
    image: sankes,
    rating: 4,
    description:
      "Fettuccine tossed in a rich parmesan cream sauce, finished with cracked black pepper.",
    price: 14.5,
    tags: ["Vegetarian", "Italian"],
    calories: 610,
    isPopular: true,
  },
  {
    id: 4,
    title: "Club Sandwich",
    category: "Burgers & Sandwiches",
    image: oip,
    rating: 3,
    description:
      "Triple-decker sandwich loaded with grilled chicken, egg, lettuce and crispy bacon.",
    price: 11.25,
    tags: ["Non Vegetarian", "Quick Bite"],
    calories: 460,
  },
  {
    id: 5,
    title: "Grilled Platter",
    category: "Starters",
    image: chef,
    rating: 5,
    description:
      "Chef's special mixed grill platter with smoky marinated skewers and dips.",
    price: 19.99,
    tags: ["Non Vegetarian", "Chef Special"],
    calories: 720,
    isPopular: true,
  },
  {
    id: 6,
    title: "Chocolate Dessert Platter",
    category: "Desserts",
    image: desart,
    rating: 5,
    description:
      "A decadent trio of chocolate mousse, brownie bites and fresh berries.",
    price: 8.5,
    tags: ["Vegetarian", "Sweet"],
    calories: 390,
    isPopular: true,
  },
  {
    id: 7,
    title: "Fresh Garden Salad",
    category: "Starters",
    image: platter,
    rating: 4,
    description:
      "Crisp seasonal greens, cherry tomatoes and a light citrus vinaigrette.",
    price: 7.0,
    tags: ["Vegan", "Healthy"],
    calories: 210,
  },
  {
    id: 8,
    title: "Iced Berry Cooler",
    category: "Beverages",
    image: oip,
    rating: 4,
    description: "Refreshing blend of mixed berries, mint and sparkling soda.",
    price: 4.5,
    tags: ["Vegan", "Cold"],
    calories: 140,
  },
];

export const getMenuItemById = (id) =>
  menuData.find((item) => String(item.id) === String(id));
