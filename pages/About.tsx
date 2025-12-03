import React from 'react';

export const About: React.FC = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-hsis-grey py-20 text-center text-white">
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">About Our School</h1>
        <p className="text-gray-300 max-w-2xl mx-auto px-4">Founded in 2005, nurturing well-rounded students in Ga South.</p>
      </div>

      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto space-y-12">
          
          <div className="prose prose-lg text-gray-600 max-w-none">
            <h2 className="text-3xl font-serif font-bold text-hsis-grey mb-6">Our History & Mission</h2>
            <p className="mb-6">
              Hill Star International School (HSIS) has grown into one of the most respected educational institutions in the Ga South Municipality. We are committed to nurturing well-rounded students by combining academic excellence with character training, creativity, leadership skills, and global awareness.
            </p>
            <p>
              We run a comprehensive system from <strong className="text-hsis-grey">Crèche to JHS</strong>, ensuring continuity, stability, and quality throughout a child’s learning journey. Our unique blend of National and British curricula prepares students not just for exams, but for life.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="p-8 bg-yellow-50 border border-hsis-gold/20 rounded-xl">
              <h3 className="text-4xl font-bold text-hsis-grey mb-2">2005</h3>
              <p className="text-gray-600 font-medium">Established</p>
            </div>
            <div className="p-8 bg-gray-100 border border-gray-200 rounded-xl">
              <h3 className="text-4xl font-bold text-hsis-grey mb-2">100%</h3>
              <p className="text-gray-600 font-medium">Pass Rate</p>
            </div>
            <div className="p-8 bg-gray-50 border border-gray-200 rounded-xl">
              <h3 className="text-4xl font-bold text-hsis-grey mb-2">19+</h3>
              <p className="text-gray-600 font-medium">Years of Excellence</p>
            </div>
          </div>

          <div className="bg-hsis-grey rounded-2xl p-10 text-white text-center">
            <h3 className="text-2xl font-serif font-bold mb-4">Our Core Values</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {['Discipline', 'Integrity', 'Excellence', 'Creativity', 'Leadership'].map(val => (
                <span key={val} className="bg-white/10 px-6 py-2 rounded-full border border-white/20 backdrop-blur-sm">
                  {val}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};