import React from 'react';
import { FACILITIES } from '../constants';

export const Facilities: React.FC = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-gray-900 py-16 text-center text-white">
        <h1 className="text-4xl font-serif font-bold mb-4">Our Facilities</h1>
        <p className="text-gray-400">An environment designed for growth, safety, and happiness.</p>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FACILITIES.map((item, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="bg-gray-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
        
        {/* Image Grid */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          <img src="https://picsum.photos/seed/class/400/400" className="rounded-xl shadow-md w-full h-48 object-cover" alt="Classroom" />
          <img src="https://picsum.photos/seed/play/400/400" className="rounded-xl shadow-md w-full h-48 object-cover" alt="Playground" />
          <img src="https://picsum.photos/seed/comp/400/400" className="rounded-xl shadow-md w-full h-48 object-cover" alt="Computer Lab" />
          <img src="https://picsum.photos/seed/lib/400/400" className="rounded-xl shadow-md w-full h-48 object-cover" alt="Library" />
        </div>
      </div>
    </div>
  );
};