import React from "react";
import SectionHeaders from "./SectionHeaders";
import { FaPhone, FaMapMarkerAlt, FaEnvelope, FaClock } from "react-icons/fa";

export default function AboutUs() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 space-y-20 lg:space-y-28">
      
      {/* About Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div className="space-y-6">
          <SectionHeaders
            subHeader="About Us"
            mainHeader="Learn More About Us"
            desc="Discover the story behind our delicious pizzas and commitment to quality."
          />
          <div className="space-y-4 text-gray-600 leading-relaxed">
            <p>
              At ST Pizza, we believe that great food brings people together. 
              Our journey started with a simple passion for authentic, handcrafted pizzas 
              made with the freshest ingredients.
            </p>
            <p>
              Every pizza we make is a labor of love — from our hand-tossed dough 
              to our signature tomato sauce and premium toppings. We don't just make pizza, 
              we create experiences that keep our customers coming back for more.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-4 pt-2">
            <div className="flex items-center gap-2 px-4 py-2 bg-red-50 rounded-full text-red-600 text-sm font-semibold">
              <span className="w-2 h-2 rounded-full bg-red-500"></span>
              Fresh Ingredients
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-orange-50 rounded-full text-orange-600 text-sm font-semibold">
              <span className="w-2 h-2 rounded-full bg-orange-500"></span>
              Handcrafted
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-green-50 rounded-full text-green-600 text-sm font-semibold">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              Fast Delivery
            </div>
          </div>
        </div>
        
        <div className="relative">
          <div className="aspect-4/3 rounded-2xl overflow-hidden bg-gray-100">
            <img 
              src="/chicken.jpg" 
              alt="Our Kitchen" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-5">
            <div className="text-3xl font-black text-red-600">10+</div>
            <div className="text-sm text-gray-500 font-medium">Years Experience</div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-gray-50 rounded-3xl p-8 sm:p-12 lg:p-16">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <SectionHeaders
            subHeader="Don't hesitate"
            mainHeader="Contact Us"
            desc="Have questions or want to place an order? We're here to help!"
          />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition text-center group">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-red-100 flex items-center justify-center mb-4 group-hover:bg-red-600 transition-colors">
                <FaPhone className="w-6 h-6 text-red-600 group-hover:text-white transition-colors" />
              </div>
              <h4 className="font-bold text-gray-900 mb-1">Phone</h4>
              <p className="text-gray-500 text-sm">+201069418171</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition text-center group">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-orange-100 flex items-center justify-center mb-4 group-hover:bg-orange-500 transition-colors">
                <FaEnvelope className="w-6 h-6 text-orange-600 group-hover:text-white transition-colors" />
              </div>
              <h4 className="font-bold text-gray-900 mb-1">Email</h4>
              <p className="text-gray-500 text-sm">info@stpizza.com</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition text-center group">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-green-100 flex items-center justify-center mb-4 group-hover:bg-green-600 transition-colors">
                <FaMapMarkerAlt className="w-6 h-6 text-green-600 group-hover:text-white transition-colors" />
              </div>
              <h4 className="font-bold text-gray-900 mb-1">Location</h4>
              <p className="text-gray-500 text-sm">Cairo, Egypt</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition text-center group">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-blue-100 flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors">
                <FaClock className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
              </div>
              <h4 className="font-bold text-gray-900 mb-1">Hours</h4>
              <p className="text-gray-500 text-sm">10AM - 12AM</p>
            </div>
          </div>
        </div>
      </section>
      
    </div>
  );
}