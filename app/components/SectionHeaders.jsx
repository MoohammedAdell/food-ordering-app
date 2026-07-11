import React from "react";

export default function SectionHeaders({ subHeader, mainHeader, desc }) {
  return (
    <div className="text-center space-y-3 mb-12 lg:mb-16">
      <span className="inline-block px-4 py-1.5 rounded-full bg-red-100 text-red-600 text-sm font-semibold">
        {subHeader}
      </span>
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900">
        Check Out <span className="text-red-600">Our Menu</span>
      </h2>
      {desc && (
        <p className="text-gray-500 text-lg max-w-md mx-auto">{desc}</p>
      )}
    </div>
  );
}
