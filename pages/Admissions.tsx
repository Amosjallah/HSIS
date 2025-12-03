import React from 'react';
import { FileText, ClipboardCheck, UserCheck, CheckCircle } from 'lucide-react';

export const Admissions: React.FC = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
       <div className="bg-hsis-grey py-16 text-center text-white">
        <h1 className="text-4xl font-serif font-bold mb-4">Join Our Family</h1>
        <p className="text-gray-300">Simple steps to secure your child's future.</p>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
             <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">Admission Process</h2>
             <p className="text-gray-600">HSIS welcomes all learners. Our process is transparent and parent-friendly.</p>
          </div>

          <div className="relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gray-200 z-0"></div>

            <div className="space-y-12 relative z-10">
              <Step 
                num={1} 
                title="Get the Form" 
                desc="Pick up an admission form from the school administration office or download it from our portal."
                icon={<FileText className="w-6 h-6 text-white" />}
                align="left"
              />
              <Step 
                num={2} 
                title="Submit Documents" 
                desc="Return the completed form along with required documents (birth certificate, previous reports)."
                icon={<ClipboardCheck className="w-6 h-6 text-white" />}
                align="right"
              />
              <Step 
                num={3} 
                title="Assessment & Interview" 
                desc="Entrance assessment (where applicable) followed by a brief parent/guardian interview."
                icon={<UserCheck className="w-6 h-6 text-white" />}
                align="left"
              />
              <Step 
                num={4} 
                title="Enrollment" 
                desc="Receive admission letter, pay fees, and receive enrollment confirmation."
                icon={<CheckCircle className="w-6 h-6 text-white" />}
                align="right"
              />
            </div>
          </div>

          <div className="mt-20 text-center">
             <div className="bg-hsis-gold/10 p-8 rounded-2xl border border-hsis-gold">
                <h3 className="text-2xl font-bold text-hsis-gold-dark mb-4">Ready to Apply?</h3>
                <p className="mb-6 text-gray-700">Admissions are currently open for the academic year.</p>
                <a href="tel:0244885970" className="inline-block bg-hsis-grey text-white px-8 py-4 rounded-full font-bold hover:bg-gray-900 transition-colors shadow-lg">
                  Call 024 488 5970
                </a>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

const Step = ({ num, title, desc, icon, align }: { num: number, title: string, desc: string, icon: React.ReactNode, align: 'left' | 'right' }) => (
  <div className={`flex flex-col md:flex-row items-center ${align === 'right' ? 'md:flex-row-reverse' : ''} gap-8`}>
    <div className={`md:w-1/2 flex ${align === 'right' ? 'md:justify-start' : 'md:justify-end'} justify-center`}>
      <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 max-w-sm w-full text-center md:text-left">
        <h3 className="text-xl font-bold text-hsis-grey mb-2">{title}</h3>
        <p className="text-gray-600 text-sm">{desc}</p>
      </div>
    </div>
    
    <div className="relative">
      <div className="w-12 h-12 bg-hsis-gold rounded-full flex items-center justify-center shadow-md z-10 relative">
        {icon}
      </div>
    </div>
    
    <div className="md:w-1/2 hidden md:block"></div>
  </div>
);