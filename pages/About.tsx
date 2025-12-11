import React from 'react';
import { Target, Lightbulb, Users, Clock, CheckCircle2, BookOpen, Monitor, Trophy, Palette, Bus, Baby, GraduationCap, Pencil } from 'lucide-react';
import { TEAM_MEMBERS, GALLERY_IMAGES } from '../constants';

export const About: React.FC = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Hero Section */}
      <div className="bg-hsis-grey py-24 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-500 to-gray-900"></div>
        <div className="container mx-auto px-4 relative z-10">
          <span className="text-hsis-gold font-bold tracking-widest uppercase text-sm mb-4 block">Since 2005</span>
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">About Hill Star</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto font-light leading-relaxed">
            Nurturing excellence, character, and global citizens in the heart of Ga South.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-20">
        
        {/* Our Story Section */}
        <div className="flex flex-col md:flex-row items-center gap-16 mb-24">
          <div className="md:w-1/2 relative">
            <div className="absolute top-4 -left-4 w-full h-full border-2 border-hsis-gold rounded-2xl z-0"></div>
            <img 
              src={GALLERY_IMAGES[1].url} // Campus Grounds
              alt="Hill Star Campus" 
              className="rounded-2xl shadow-2xl relative z-10 w-full h-[450px] object-cover"
            />
          </div>
          <div className="md:w-1/2">
            <h2 className="text-4xl font-serif font-bold text-hsis-grey mb-6">A Legacy of Excellence</h2>
            <div className="prose prose-lg text-gray-600">
              <p className="mb-4 text-lg leading-relaxed">
                Founded in 2005, <strong>Hill Star International School (HSIS)</strong> began with a simple yet profound vision: to provide affordable, world-class education to the children of Weija and its environs. What started as a modest institution has grown into a premier centre of learning in the Ga South Municipality.
              </p>
              <p className="text-lg leading-relaxed">
                Over the past 19 years, we have consistently evolved, expanding our facilities and refining our curriculum to meet international standards while maintaining strong Ghanaian moral values.
              </p>
            </div>
          </div>
        </div>

        {/* Leadership Message */}
        <div className="bg-gray-50 rounded-3xl p-8 md:p-16 mb-24 border border-gray-100 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 opacity-5 pointer-events-none">
             <Users className="w-96 h-96" />
          </div>
          
          <div className="flex flex-col md:flex-row gap-12 items-center relative z-10">
            <div className="md:w-1/3 text-center">
               <div className="w-56 h-56 mx-auto rounded-full overflow-hidden border-4 border-white shadow-xl mb-6">
                 <img 
                   src={TEAM_MEMBERS[0].image} 
                   alt={TEAM_MEMBERS[0].name} 
                   className="w-full h-full object-cover" 
                 />
               </div>
               <h3 className="text-2xl font-bold text-hsis-grey">{TEAM_MEMBERS[0].name}</h3>
               <p className="text-hsis-gold font-bold tracking-wide uppercase text-sm mt-1">{TEAM_MEMBERS[0].role}</p>
            </div>
            <div className="md:w-2/3">
              <h3 className="text-3xl font-serif font-bold text-hsis-grey mb-6">Message from the Headmistress</h3>
              <p className="text-gray-600 italic leading-relaxed text-xl mb-6 font-serif">
                "At Hill Star, we believe that every child is a unique individual with the potential to shine. Our role is to provide the nurturing environment, the academic rigor, and the moral compass they need to navigate the world. We don't just teach subjects; we raise future leaders who are confident, compassionate, and capable."
              </p>
            </div>
          </div>
        </div>

        {/* Mission & Vision Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-hsis-grey text-white p-10 rounded-2xl relative overflow-hidden group shadow-xl">
            <div className="absolute -top-10 -right-10 opacity-10 transform group-hover:scale-110 transition-transform duration-700">
              <Target className="w-48 h-48" />
            </div>
            <h3 className="text-3xl font-serif font-bold mb-6 flex items-center gap-3">
              <span className="bg-hsis-gold text-hsis-grey p-2 rounded-lg"><Target className="w-6 h-6" /></span>
              Mission Statement
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed relative z-10">
              To nurture confident, disciplined, and academically strong students through innovative teaching and a caring environment.
            </p>
          </div>
          
          <div className="bg-white text-hsis-grey border border-gray-200 p-10 rounded-2xl relative overflow-hidden group shadow-xl">
             <div className="absolute -top-10 -right-10 opacity-5 transform group-hover:scale-110 transition-transform duration-700">
              <Lightbulb className="w-48 h-48" />
            </div>
            <h3 className="text-3xl font-serif font-bold mb-6 flex items-center gap-3">
              <span className="bg-hsis-grey text-hsis-gold p-2 rounded-lg"><Lightbulb className="w-6 h-6" /></span>
              Vision Statement
            </h3>
            <p className="text-gray-600 text-lg leading-relaxed relative z-10">
              To be the leading international school in Ga South, producing globally excellent learners.
            </p>
          </div>
        </div>

        {/* Educational Philosophy */}
        <div className="bg-hsis-gold/10 rounded-2xl p-10 text-center mb-24 border border-hsis-gold/20">
          <h2 className="text-3xl font-serif font-bold text-hsis-grey mb-4">Educational Philosophy</h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed italic">
            "We combine the National and British Curricula to promote critical thinking, communication, creativity, and character-building."
          </p>
        </div>

        {/* School Structure Overview */}
        <div className="mb-24">
           <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold text-hsis-grey">School Structure Overview</h2>
            <p className="text-gray-600 mt-3">Comprehensive education for every stage of development.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <StructureCard title="Crèche" icon={<Baby className="w-8 h-8" />} color="bg-pink-100 text-pink-700" />
            <StructureCard title="Nursery" icon={<CheckCircle2 className="w-8 h-8" />} color="bg-purple-100 text-purple-700" />
            <StructureCard title="Kindergarten" icon={<Pencil className="w-8 h-8" />} color="bg-yellow-100 text-yellow-700" />
            <StructureCard title="Primary" icon={<BookOpen className="w-8 h-8" />} color="bg-blue-100 text-blue-700" />
            <StructureCard title="JHS" icon={<GraduationCap className="w-8 h-8" />} color="bg-hsis-grey text-white" />
          </div>
        </div>

        {/* Extracurricular Activities */}
        <div className="flex flex-col md:flex-row gap-12 items-center mb-24">
          <div className="md:w-1/2">
             <img 
              src={GALLERY_IMAGES[2].url} // Student Activities
              alt="Extracurricular Activities" 
              className="rounded-2xl shadow-xl w-full h-full object-cover min-h-[400px]"
             />
          </div>
          <div className="md:w-1/2">
             <h2 className="text-3xl font-serif font-bold text-hsis-grey mb-6">Extracurricular Activities</h2>
             <p className="text-gray-600 mb-8">
               We believe learning extends beyond the classroom. Our students engage in various clubs and activities to build skills and passions.
             </p>
             <div className="space-y-4">
               <ActivityItem title="Reading Club" icon={<BookOpen className="w-5 h-5" />} />
               <ActivityItem title="ICT Club" icon={<Monitor className="w-5 h-5" />} />
               <ActivityItem title="Sports" icon={<Trophy className="w-5 h-5" />} />
               <ActivityItem title="Creative Arts" icon={<Palette className="w-5 h-5" />} />
               <ActivityItem title="Excursions" icon={<Bus className="w-5 h-5" />} />
             </div>
          </div>
        </div>

        {/* Core Values (Simplified Grid) */}
        <div className="text-center border-t border-gray-200 pt-16">
          <h2 className="text-3xl font-serif font-bold text-hsis-grey mb-8">Our Core Values</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {['Excellence', 'Integrity', 'Discipline', 'Faith'].map((val, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl shadow-md border border-gray-100 font-bold text-gray-800">
                {val}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

const StructureCard = ({ title, icon, color }: { title: string, icon: React.ReactNode, color: string }) => (
  <div className={`flex flex-col items-center justify-center p-6 rounded-xl ${color} transition-transform hover:-translate-y-1 shadow-sm`}>
    <div className="mb-3">{icon}</div>
    <span className="font-bold text-lg">{title}</span>
  </div>
);

const ActivityItem = ({ title, icon }: { title: string, icon: React.ReactNode }) => (
  <div className="flex items-center gap-4 bg-white p-4 rounded-lg shadow-sm border border-gray-100 hover:border-hsis-gold transition-colors">
    <div className="bg-hsis-gold/10 p-2 rounded-full text-hsis-gold-dark">
      {icon}
    </div>
    <span className="font-bold text-gray-800">{title}</span>
  </div>
);
