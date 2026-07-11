import Image from 'next/image'
import React from 'react'
import { FaStar, FaFire, FaMotorcycle, FaClock } from 'react-icons/fa'

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-linear-to-br from-orange-50 via-white to-red-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12 py-12 sm:py-16 lg:py-24">
          
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-100 text-red-700 text-sm font-semibold">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
              Fresh & Hot
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black text-gray-900 leading-tight">
              Welcome to{' '}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-red-600 to-orange-500">
                ST PIZZA
              </span>
            </h1>
            
            <p className="text-lg sm:text-xl text-gray-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Delicious pizza made with love and the freshest ingredients. 
              Taste the difference in every bite!
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start pt-2">
              <button className="w-full sm:w-auto px-8 py-4 bg-red-600 text-white font-bold rounded-2xl hover:bg-red-700 hover:shadow-xl hover:shadow-red-600/25 transition-all duration-300 active:scale-95">
                Order Now
              </button>
              <button className="w-full sm:w-auto px-8 py-4 bg-white text-gray-700 font-bold rounded-2xl border-2 border-gray-200 hover:border-red-200 hover:bg-red-50 hover:text-red-600 transition-all duration-300">
                View Menu
              </button>
            </div>
            
            <div className="flex items-center justify-center lg:justify-start gap-6 pt-4 text-sm text-gray-500">
              <div className="flex items-center gap-1">
                <FaStar className="w-5 h-5 text-yellow-500" />
                <span className="font-semibold text-gray-700">4.9</span> Rating
              </div>
              <div className="w-1 h-1 rounded-full bg-gray-300"></div>
              <div className="flex items-center gap-1">
                <FaMotorcycle className="w-4 h-4" />
                <span>Free Delivery</span>
              </div>
              <div className="w-1 h-1 rounded-full bg-gray-300"></div>
              <div className="flex items-center gap-1">
                <FaClock className="w-4 h-4" />
                <span>30 Min</span>
              </div>
            </div>
          </div>
          
          {/* Image */}
          <div className="flex-1 relative">
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 bg-linear-to-tr from-red-200 to-orange-200 rounded-full blur-3xl opacity-30"></div>
              <Image 
                src="/pizza.png" 
                alt="Delicious Pizza" 
                fill
                className="object-cover rounded-3xl shadow-2xl shadow-red-600/10 relative z-10"
                priority
              />
              
              {/* Floating Badge */}
              <div className="absolute  -bottom-4 -left-4 z-20 bg-white rounded-2xl shadow-xl p-4 hidden md:flex items-center gap-3">
                <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                  <FaFire className="text-2xl text-red-500" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">Hot & Spicy</p>
                  <p className="text-sm text-gray-500">Best Seller</p>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  )
}