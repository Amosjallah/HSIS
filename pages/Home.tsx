import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ChevronLeft, Award, Heart, Globe, BookOpen } from 'lucide-react';
import { TEAM_MEMBERS, GALLERY_IMAGES } from '../constants';

const HERO_SLIDES = [
  {
    image: "https://lh3.googleusercontent.com/p/AF1QipPNTvWEa85FOMxIY6eBRAqXsg7__8nwRJm10jkh=s680-w680-h510-rw",
    title: "Shaping Future Leaders",
    subtitle: "Quality education from Crèche to JHS in the heart of Bortianor."
  },
  {
    image: "https://lh3.googleusercontent.com/p/AF1QipOAPYe-VE9SrFqZQUAYrFeIInLGjGdLpBae2i3r=s680-w680-h510-rw",
    title: "Excellence in Education",
    subtitle: "Integrating National & British curricula to build confident, intelligent learners."
  },
  {
    image: "https://lh3.googleusercontent.com/p/AF1QipM0A3rpiMN5U0ZyuNMV6nVXDocELvbz_vEpA4Lw=s680-w680-h510-rw",
    title: "Nurturing Environment",
    subtitle: "Safe, clean, and child-friendly facilities designed for holistic growth."
  }
];

export const Home: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));

  return (
    <div className="animate-in fade-in duration-500">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden bg-hsis-grey">
        {/* Background Slides */}
        {HERO_SLIDES.map((slide, index) => (
          <div 
            key={index}
            className={`absolute inset-0 z-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ backgroundImage: `url("${slide.image}")` }}
          >
            {/* Dark Overlay for text readability */}
            <div className="absolute inset-0 bg-hsis-grey/70 mix-blend-multiply"></div>
            <div className="absolute inset-0 bg-black/30"></div>
          </div>
        ))}

        {/* Content */}
        <div className="container mx-auto px-4 z-10 text-center text-white max-w-4xl relative">
          <span className="inline-block px-4 py-1 border border-hsis-gold text-hsis-gold text-sm tracking-widest uppercase mb-4 rounded-full bg-black/20 backdrop-blur-sm animate-in fade-in slide-in-from-bottom-2 duration-700">
            Est. 2005
          </span>
          
          <div className="min-h-[180px] flex flex-col justify-center items-center">
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight transition-all duration-500">
              {HERO_SLIDES[currentSlide].title.split(' ').map((word, i) => {
                 const highlightWords = ['Leaders', 'Education', 'Environment'];
                 const isHighlight = highlightWords.some(h => word.includes(h));
                 return isHighlight ? (
                   <span key={i} className="text-hsis-gold"> {word}</span>
                 ) : (
                   <span key={i}> {word}</span>
                 );
              })}
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-6 max-w-2xl mx-auto font-light leading-relaxed">
              {HERO_SLIDES[currentSlide].subtitle}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
            <Link 
              to="/admissions" 
              className="bg-hsis-gold text-hsis-grey font-bold text-lg px-8 py-4 rounded-full hover:bg-white hover:scale-105 transition-all shadow-lg flex items-center justify-center gap-2"
            >
              Enroll Now <ChevronRight className="w-5 h-5" />
            </Link>
            <Link 
              to="/facilities" 
              className="border-2 border-white text-white font-semibold text-lg px-8 py-4 rounded-full hover:bg-white hover:text-hsis-grey transition-all flex items-center justify-center"
            >
              Book a Tour
            </Link>
          </div>
        </div>

        {/* Navigation Controls */}
        <button 
          onClick={prevSlide}
          className="absolute left-4 md:left-8 z-20 p-2 rounded-full bg-black/20 hover:bg-white/20 text-white backdrop-blur-sm transition-colors border border-white/10 hidden md:block"
          aria-label="Previous Slide"
        >
          <ChevronLeft className="w-8 h-8" />
        </button>
        <button 
          onClick={nextSlide}
          className="absolute right-4 md:right-8 z-20 p-2 rounded-full bg-black/20 hover:bg-white/20 text-white backdrop-blur-sm transition-colors border border-white/10 hidden md:block"
          aria-label="Next Slide"
        >
          <ChevronRight className="w-8 h-8" />
        </button>

        {/* Pagination Dots */}
        <div className="absolute bottom-8 z-20 flex gap-3">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === currentSlide ? 'bg-hsis-gold w-8' : 'bg-white/50 hover:bg-white w-2'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Intro Stats */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard 
              icon={<Award className="w-10 h-10 text-hsis-gold" />}
              title="Excellence"
              desc="Over 19 years of educational success."
            />
            <FeatureCard 
              icon={<Globe className="w-10 h-10 text-hsis-gold" />}
              title="Curriculum"
              desc="Blend of National & British standards."
            />
            <FeatureCard 
              icon={<Heart className="w-10 h-10 text-hsis-gold" />}
              title="Care"
              desc="Highly qualified, caring teachers."
            />
            <FeatureCard 
              icon={<BookOpen className="w-10 h-10 text-hsis-gold" />}
              title="Foundation"
              desc="Strong moral and academic roots."
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <img 
              src="https://picsum.photos/seed/students/800/600" 
              alt="Students learning" 
              className="rounded-2xl shadow-2xl"
            />
          </div>
          <div className="md:w-1/2">
            <span className="text-hsis-gold font-bold tracking-wider uppercase text-sm mb-2 block">About Hill Star</span>
            <h2 className="text-4xl font-serif font-bold text-hsis-grey mb-6">Who We Are</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              HSIS is a dynamic co-educational international school in Bortianor, Accra. We provide world-class learning from Early Childhood through Junior Secondary. Our mission is to raise children who are not only academically brilliant but also morally sound and socially responsible.
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "Safe, clean, child-friendly environment",
                "Affordable quality education",
                "Modern classrooms & learning resources",
                "Small class sizes for personalized attention"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-700">
                  <div className="w-2 h-2 bg-hsis-gold rounded-full"></div>
                  {item}
                </li>
              ))}
            </ul>
            <Link to="/about" className="text-hsis-grey font-bold border-b-2 border-hsis-gold hover:text-hsis-gold transition-colors inline-flex items-center gap-2">
              Learn More About Us <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Mission Banner */}
      <section className="bg-hsis-grey py-16 text-white text-center">
        <div className="container mx-auto px-4 max-w-4xl">
           <QuoteIcon className="w-12 h-12 text-hsis-gold mx-auto mb-6 opacity-50" />
           <h3 className="text-2xl md:text-4xl font-serif leading-relaxed italic mb-8">
             "Our goal is to build confident, intelligent, and globally ready learners who are prepared to lead in a changing world."
           </h3>
           <div className="flex gap-4 justify-center">
              <div className="bg-white/10 px-6 py-2 rounded-full border border-white/20">Integrity</div>
              <div className="bg-white/10 px-6 py-2 rounded-full border border-white/20">Discipline</div>
              <div className="bg-white/10 px-6 py-2 rounded-full border border-white/20">Excellence</div>
           </div>
        </div>
      </section>

      {/* Our Members (Team) */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
            <div className="text-center mb-16">
                <span className="text-hsis-gold font-bold tracking-wider uppercase text-sm">Leadership</span>
                <h2 className="text-4xl font-serif font-bold text-hsis-grey mt-2">Meet Our Dedicated Team</h2>
                <div className="w-24 h-1 bg-hsis-gold mx-auto mt-6 rounded-full"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {TEAM_MEMBERS.map((member, idx) => (
                <div key={idx} className="group text-center">
                  <div className="relative mb-6 mx-auto w-48 h-48 overflow-hidden rounded-full border-4 border-gray-50 shadow-lg group-hover:border-hsis-gold transition-colors duration-300">
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                    />
                  </div>
                  <h3 className="text-xl font-bold text-hsis-grey">{member.name}</h3>
                  <p className="text-hsis-gold font-medium text-sm mt-1">{member.role}</p>
                </div>
              ))}
            </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-gray-50">
         <div className="container mx-auto px-4">
             <div className="text-center mb-12">
                <h2 className="text-4xl font-serif font-bold text-hsis-grey">Life at Hill Star</h2>
                <p className="text-gray-600 mt-4 max-w-2xl mx-auto">From classroom activities to sports and cultural events, our students are always engaged in learning and fun.</p>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
               {GALLERY_IMAGES.map((img, idx) => (
                 <div key={idx} className="group relative overflow-hidden rounded-xl shadow-md cursor-pointer h-64">
                   <img 
                    src={img.url} 
                    alt={img.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                     <p className="text-white font-bold text-lg translate-y-4 group-hover:translate-y-0 transition-transform duration-300">{img.title}</p>
                   </div>
                 </div>
               ))}
             </div>
             
             <div className="text-center mt-12">
               <Link to="/facilities" className="inline-flex items-center gap-2 text-hsis-grey font-bold hover:text-hsis-gold transition-colors">
                 View Our Facilities <ChevronRight className="w-5 h-5" />
               </Link>
             </div>
         </div>
      </section>

    </div>
  );
};

const FeatureCard = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
  <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-lg hover:shadow-xl transition-shadow text-center group">
    <div className="mb-6 inline-block p-4 bg-gray-100 rounded-full group-hover:bg-hsis-gold/20 transition-colors">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
    <p className="text-gray-600">{desc}</p>
  </div>
);

// Simple Quote Icon component for the banner
const QuoteIcon = ({ className }: { className?: string }) => (
  <svg 
    className={className} 
    fill="currentColor" 
    viewBox="0 0 24 24" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H12.017V5H22.017V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM5.0166 21L5.0166 18C5.0166 16.8954 5.91203 16 7.0166 16H10.0166C10.5689 16 11.0166 15.5523 11.0166 15V9C11.0166 8.44772 10.5689 8 10.0166 8H6.0166C5.46432 8 5.0166 8.44772 5.0166 9V11C5.0166 11.5523 4.56889 12 4.0166 12H3.0166V5H13.0166V15C13.0166 18.3137 10.3303 21 7.0166 21H5.0166Z" />
  </svg>
);