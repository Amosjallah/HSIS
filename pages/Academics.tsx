import React from 'react';
import { ACADEMIC_LEVELS } from '../constants';

export const Academics: React.FC = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-gray-100 py-16 text-center">
        <h1 className="text-4xl font-serif font-bold text-hsis-grey mb-4">Academic Programs</h1>
        <p className="text-gray-600">From early years discovery to junior high excellence.</p>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid gap-12">
          {ACADEMIC_LEVELS.map((level, idx) => (
            <div 
              key={idx} 
              className={`flex flex-col md:flex-row gap-8 items-center ${idx % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
            >
              <div className="md:w-1/2 w-full">
                <img 
                  src={level.image} 
                  alt={level.title} 
                  className="w-full h-80 object-cover rounded-2xl shadow-lg hover:scale-[1.02] transition-transform duration-500"
                />
              </div>
              <div className="md:w-1/2 w-full">
                <div className="inline-block w-12 h-1 bg-hsis-gold mb-4"></div>
                <h2 className="text-3xl font-serif font-bold text-hsis-grey mb-4">{level.title}</h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  {level.description}
                </p>
                <div className="flex gap-2 flex-wrap">
                  {idx === 4 && (
                     <span className="bg-gray-200 text-hsis-grey text-xs font-bold px-3 py-1 rounded-full">Exam Prep</span>
                  )}
                  <span className="bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full">Interactive</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 bg-gray-100 rounded-3xl p-10 md:p-16 text-center">
          <h2 className="text-3xl font-serif font-bold text-hsis-grey mb-6">Teaching Approach</h2>
          <p className="max-w-3xl mx-auto text-gray-700 text-lg mb-8">
            We believe in a holistic approach. Our classrooms utilize interactive lessons, 
            technology-assisted learning, small class sizes for individual attention, 
            and continuous assessment to ensure no child is left behind.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             {['Interactive Lessons', 'Tech-Assisted', 'Small Classes', 'Continuous Assessment'].map(tag =>(
               <div key={tag} className="bg-white py-3 rounded-lg shadow-sm font-semibold text-hsis-grey">
                 {tag}
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};