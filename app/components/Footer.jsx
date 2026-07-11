import React from "react";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube, FaPhone, FaMapMarkerAlt, FaEnvelope, FaPizzaSlice } from "react-icons/fa";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-900 to-red-950 text-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-red-600/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
      
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          
          {/* Brand */}
          <div className="space-y-5 sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2 text-2xl font-black">
              <FaPizzaSlice className="text-red-500 text-3xl" />
              <span>
                ST <span className="text-red-500">PIZZA</span>
                <span className="text-orange-500">.</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Delicious pizza made with love and fresh ingredients. Every bite tells a story of passion and quality!
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: FaFacebook, color: "hover:bg-blue-600" },
                { icon: FaInstagram, color: "hover:bg-pink-600" },
                { icon: FaTwitter, color: "hover:bg-sky-500" },
                { icon: FaYoutube, color: "hover:bg-red-600" },
              ].map((social, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className={`w-10 h-10 rounded-xl bg-gray-800/80 flex items-center justify-center text-gray-400 ${social.color} hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-lg`}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-5">
            <h4 className="text-lg font-bold flex items-center gap-2">
              <span className="w-8 h-1 bg-red-500 rounded-full"></span>
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Home", href: "/home" },
                { label: "Menu", href: "/menu" },
                { label: "About Us", href: "/about" },
                { label: "Contact", href: "/contact" },
                { label: "Login", href: "/login" },
              ].map((item) => (
                <li key={item.label}>
                  <Link 
                    href={item.href} 
                    className="group flex items-center gap-2 text-gray-400 hover:text-red-400 transition-all duration-300 text-sm"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-600 group-hover:bg-red-500 transition-colors"></span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-5">
            <h4 className="text-lg font-bold flex items-center gap-2">
              <span className="w-8 h-1 bg-orange-500 rounded-full"></span>
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="group flex items-start gap-3 text-gray-400 text-sm">
                <div className="w-9 h-9 rounded-lg bg-red-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-red-500/20 transition-colors">
                  <FaPhone className="w-4 h-4 text-red-500" />
                </div>
                <div>
                  <p className="text-gray-300 font-medium">Phone</p>
                  <p>+201069418171</p>
                </div>
              </li>
              <li className="group flex items-start gap-3 text-gray-400 text-sm">
                <div className="w-9 h-9 rounded-lg bg-orange-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-orange-500/20 transition-colors">
                  <FaEnvelope className="w-4 h-4 text-orange-500" />
                </div>
                <div>
                  <p className="text-gray-300 font-medium">Email</p>
                  <p>info@stpizza.com</p>
                </div>
              </li>
              <li className="group flex items-start gap-3 text-gray-400 text-sm">
                <div className="w-9 h-9 rounded-lg bg-red-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-red-500/20 transition-colors">
                  <FaMapMarkerAlt className="w-4 h-4 text-red-500" />
                </div>
                <div>
                  <p className="text-gray-300 font-medium">Location</p>
                  <p>Cairo, Egypt</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div className="space-y-5">
            <h4 className="text-lg font-bold flex items-center gap-2">
              <span className="w-8 h-1 bg-red-500 rounded-full"></span>
              Opening Hours
            </h4>
            <ul className="space-y-3">
              {[
                { days: "Mon - Thu", hours: "10:00 - 22:00", active: true },
                { days: "Fri - Sat", hours: "10:00 - 23:00", active: true },
                { days: "Sunday", hours: "12:00 - 22:00", active: false },
              ].map((schedule) => (
                <li 
                  key={schedule.days} 
                  className={`flex items-center justify-between p-3 rounded-xl text-sm ${
                    schedule.active 
                      ? "bg-red-500/10 border border-red-500/20" 
                      : "bg-gray-800/50"
                  }`}
                >
                  <span className="text-gray-300 font-medium">{schedule.days}</span>
                  <span className={`font-bold ${schedule.active ? "text-red-400" : "text-gray-500"}`}>
                    {schedule.hours}
                  </span>
                </li>
              ))}
            </ul>
            
            {/* CTA */}
            <div className="pt-2">
              <Link 
                href="/menu" 
                className="flex items-center justify-center gap-2 w-full py-3 bg-gradient-to-r from-red-600 to-orange-500 rounded-xl font-bold text-sm hover:shadow-lg hover:shadow-red-500/25 transition-all duration-300 hover:scale-[1.02]"
              >
                <FaPizzaSlice className="w-4 h-4" />
                Order Now
              </Link>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800/50 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm flex items-center gap-1">
              <FaPizzaSlice className="w-3 h-3 text-red-600" />
              &copy; 2026 ST Pizza. All Rights Reserved.
            </p>
            <div className="flex items-center gap-6 text-sm">
              <a href="#" className="text-gray-500 hover:text-red-400 transition-colors relative group">
                Privacy Policy
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-500 group-hover:w-full transition-all duration-300"></span>
              </a>
              <a href="#" className="text-gray-500 hover:text-red-400 transition-colors relative group">
                Terms of Service
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-500 group-hover:w-full transition-all duration-300"></span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}