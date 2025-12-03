import React from 'react';
import { Phone, MapPin, Mail, Clock } from 'lucide-react';
import { SchoolInfo } from '../types';

export const Contact: React.FC = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-hsis-gold py-12 text-center text-hsis-grey">
        <h1 className="text-4xl font-serif font-bold mb-2">Get in Touch</h1>
        <p className="font-medium">We'd love to hear from you.</p>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto">
          
          {/* Info Side */}
          <div className="lg:w-1/3 space-y-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h2>
            
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0 text-hsis-grey">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Address</h3>
                  <p className="text-gray-600">{SchoolInfo.Address}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0 text-hsis-grey">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Phone</h3>
                  <p className="text-gray-600">{SchoolInfo.Phone}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0 text-hsis-grey">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Email</h3>
                  <p className="text-gray-600">info@hillstar.edu.gh</p>
                </div>
              </div>

               <div className="flex gap-4">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0 text-hsis-grey">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Hours</h3>
                  <p className="text-gray-600">Mon - Fri: 8:00 AM - 3:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:w-2/3 bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
             <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h2>
             <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                   <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-hsis-gold focus:border-transparent outline-none transition" placeholder="Your name" />
                 </div>
                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                   <input type="tel" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-hsis-gold focus:border-transparent outline-none transition" placeholder="Your phone number" />
                 </div>
               </div>
               <div>
                   <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                   <input type="email" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-hsis-gold focus:border-transparent outline-none transition" placeholder="Your email address" />
               </div>
               <div>
                   <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                   <textarea rows={4} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-hsis-gold focus:border-transparent outline-none transition" placeholder="How can we help you?"></textarea>
               </div>
               <button className="w-full bg-hsis-grey text-white font-bold py-4 rounded-lg hover:bg-gray-900 transition-colors">
                 Send Message
               </button>
             </form>
          </div>
        </div>
      </div>
    </div>
  );
};