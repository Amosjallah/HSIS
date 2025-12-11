import React from 'react';
import { ACADEMIC_LEVELS, GALLERY_IMAGES } from '../constants';

export const Academics: React.FC = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Hero Section with School Image */}
      <div className="relative bg-hsis-grey py-24 text-center text-white overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={GALLERY_IMAGES[1].url} // Using Campus Grounds image
            alt="Hill Star Academics" 
            className="w-full h-full object-cover"
          />
          {/* Overlay to ensure text readability */}
          <div className="absolute inset-0 bg-hsis-grey/80 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-black/30"></div>
        </div>
        
        <div className="relative z-10 container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">Academic Programs</h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto font-light leading-relaxed">
            From early years discovery to junior high excellence, we provide a nurturing path for every stage of your child's growth.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid gap-12">
          {ACADEMIC_LEVELS.map((level, idx) => (
            <div 
              key={idx} 
              className={`flex flex-col md:flex-row gap-8 items-center ${idx % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
            >
              <div className="md:w-1/2 w-full">
                <div className="relative overflow-hidden rounded-2xl shadow-lg group">
                   <img 
                    src={level.image} 
                    alt={level.title} 
                    className="w-full h-80 object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 border-4 border-transparent group-hover:border-hsis-gold/20 rounded-2xl transition-colors pointer-events-none"></div>
                </div>
              </div>
              <div className="md:w-1/2 w-full">
                <div className="inline-block w-12 h-1 bg-hsis-gold mb-4 rounded-full"></div>
                <h2 className="text-3xl font-serif font-bold text-hsis-grey mb-4">{level.title}</h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  {level.description}
                </p>
                <div className="flex gap-2 flex-wrap">
                  {idx === 4 && (
                     <span className="bg-gray-800 text-white text-xs font-bold px-3 py-1 rounded-full border border-gray-700">Exam Prep</span>
                  )}
                  <span className="bg-hsis-gold/10 text-hsis-gold-dark text-xs font-bold px-3 py-1 rounded-full border border-hsis-gold/20">Interactive</span>
                  <span className="bg-gray-100 text-gray-600 text-xs font-bold px-3 py-1 rounded-full">National & British</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 bg-gray-50 rounded-3xl p-10 md:p-16 text-center border border-gray-100 shadow-inner">
          <h2 className="text-3xl font-serif font-bold text-hsis-grey mb-6">Our Teaching Approach</h2>
          <p className="max-w-3xl mx-auto text-gray-700 text-lg mb-10 leading-relaxed">
            We believe in a holistic approach. Our classrooms utilize interactive lessons, 
            technology-assisted learning, small class sizes for individual attention, 
            and continuous assessment to ensure no child is left behind.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             {['Interactive Lessons', 'Tech-Assisted', 'Small Classes', 'Continuous Assessment'].map(tag =>(
               <div key={tag} className="bg-white py-4 rounded-xl shadow-sm border border-gray-100 font-bold text-hsis-grey hover:border-hsis-gold transition-colors">
                 {tag}
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};
