import React from "react";
import { FaShoppingCart, FaStar } from "react-icons/fa";
import Image from "next/image";

export default function MenuItem({ menuItems }) {
  return (
    <>
      {menuItems.map((item) => (
        <div
          key={item.id}
          className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
        >
          {/* Image */}
          <div className="relative aspect-square overflow-hidden bg-gray-100">
            <Image
              src={item.image}
              alt={item.name}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
            />
            {item.tag && (
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-red-600 text-white text-xs font-bold">
                {item.tag}
              </span>
            )}
            <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur flex items-center justify-center text-gray-600 hover:text-red-600 hover:bg-white transition-all opacity-0 group-hover:opacity-100">
              <FaShoppingCart className="w-4 h-4" />
            </button>
          </div>

          {/* Content */}
          <div className="p-5 sm:p-6 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900 group-hover:text-red-600 transition-colors">
                {item.name}
              </h3>
              <div className="flex items-center gap-1 text-sm">
                <FaStar className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                <span className="font-semibold text-gray-700">
                  {item.rating}
                </span>
              </div>
            </div>

            <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">
              {item.description}
            </p>

            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
              <span className="text-2xl font-black text-red-600">
                ${item.price}
              </span>
              <button className="flex items-center gap-2 px-5 py-2.5 bg-red-600 text-white text-sm font-bold rounded-xl hover:bg-red-700 active:scale-95 transition-all">
                <FaShoppingCart className="w-4 h-4" />
                Add
              </button>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
