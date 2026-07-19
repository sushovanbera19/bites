import chef from "../assets/images/chef.jpeg";
import desart from "../assets/images/desart.jpeg";
import platter from "../assets/images/platter.jpeg";
import banner from "../assets/images/Banner.jpeg";

export const blogData = [
  {
    id: 1,
    title: "5 Secrets Behind Our Signature Grill Flavor",
    excerpt:
      "Ever wondered why our grilled dishes taste so distinct? Our head chef breaks down the marination process, wood choice and timing that make the difference.",
    image: chef,
    author: "Chef Antonio",
    date: "2026-06-12",
    category: "Kitchen Stories",
    readTime: "4 min read",
  },
  {
    id: 2,
    title: "A Guide to Pairing Desserts With Your Meal",
    excerpt:
      "Not every dessert suits every dinner. Here is a simple guide to picking the right sweet ending based on what you ordered.",
    image: desart,
    author: "Bites & Bean Team",
    date: "2026-05-28",
    category: "Food Guide",
    readTime: "3 min read",
  },
  {
    id: 3,
    title: "Behind The Scenes: How We Source Fresh Ingredients",
    excerpt:
      "From local farms to your plate — a look at our supply chain and why freshness is non-negotiable for us.",
    image: platter,
    author: "Bites & Bean Team",
    date: "2026-05-10",
    category: "Sustainability",
    readTime: "5 min read",
  },
  {
    id: 4,
    title: "Hosting a Dinner Party? Here's Our Catering Checklist",
    excerpt:
      "Planning an event at home? These are the questions our catering team asks every client before the big day.",
    image: banner,
    author: "Events Desk",
    date: "2026-04-22",
    category: "Events",
    readTime: "6 min read",
  },
];

export const getBlogById = (id) =>
  blogData.find((post) => String(post.id) === String(id));
