import React from "react";
import MenuItem from "./MenuItem";
import SectionHeaders from "./SectionHeaders";

const menuItems = [
  {
    id: 1,
    name: "Pepperoni Pizza",
    description:
      "Classic pepperoni with mozzarella cheese and special tomato sauce",
    price: 12.99,
    rating: 4.8,
    image: "/pizza.png",
    tag: "Best Seller",
  },
  {
    id: 2,
    name: "Margherita Pizza",
    description: "Fresh mozzarella, tomatoes, and basil on a crispy crust",
    price: 10.99,
    rating: 4.6,
    image: "/pizza.png",
    tag: "Popular",
  },
  {
    id: 3,
    name: "BBQ Chicken Pizza",
    description: "Grilled chicken, BBQ sauce, red onions, and cilantro",
    price: 14.99,
    rating: 4.7,
    image: "/pizza.png",
    tag: "New",
  },
  {
    id: 4,
    name: "Vegetarian Pizza",
    description: "Bell peppers, mushrooms, olives, onions, and tomatoes",
    price: 11.99,
    rating: 4.5,
    image: "/pizza.png",
    tag: null,
  },
  {
    id: 5,
    name: "Meat Lovers Pizza",
    description: "Pepperoni, sausage, bacon, and ham with extra cheese",
    price: 15.99,
    rating: 4.9,
    image: "/pizza.png",
    tag: "Hot",
  },
  {
    id: 6,
    name: "Hawaiian Pizza",
    description: "Ham, pineapple, and mozzarella on tomato sauce",
    price: 13.99,
    rating: 4.4,
    image: "/pizza.png",
    tag: null,
  },
];

export default function Menu() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <SectionHeaders subHeader="Our Menu" mainHeader="Check Out Our Menu" desc="Handcrafted pizzas made with the freshest ingredients" />

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          <MenuItem menuItems={menuItems} />
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="px-8 py-4 bg-white text-red-600 font-bold rounded-2xl border-2 border-red-200 hover:bg-red-600 hover:text-white hover:border-red-600 transition-all duration-300">
            View Full Menu
          </button>
        </div>
      </div>
    </section>
  );
}
