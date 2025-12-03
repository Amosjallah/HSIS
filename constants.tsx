
import React from 'react';
import { BookOpen, User, Users, Sun, ShieldCheck, Gamepad2, GraduationCap, MapPin, Phone, Clock } from 'lucide-react';
import { AcademicLevel, Facility, NavItem } from './types';

export const SCHOOL_NAME = "Hill Star International School";
export const SCHOOL_ESTABLISHED = "2005";

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Academics', path: '/academics' },
  { label: 'Admissions', path: '/admissions' },
  { label: 'Facilities', path: '/facilities' },
  { label: 'Contact', path: '/contact' },
];

export const ACADEMIC_LEVELS: AcademicLevel[] = [
  {
    title: "Crèche",
    description: "A gentle learning foundation with play-based activities designed to stimulate early cognitive development.",
    image: "https://picsum.photos/id/10/800/600"
  },
  {
    title: "Nursery",
    description: "Focusing on early discovery, creativity, and communication skills in a nurturing environment.",
    image: "https://picsum.photos/id/160/800/600"
  },
  {
    title: "Kindergarten",
    description: "Developing literacy, numeracy, motor skills, and building confidence for primary education.",
    image: "https://picsum.photos/id/180/800/600"
  },
  {
    title: "Primary School",
    description: "Integrating National & British curricula to build a strong academic foundation.",
    image: "https://picsum.photos/id/20/800/600"
  },
  {
    title: "Junior High School",
    description: "Advanced subjects, rigorous exam preparation, and leadership training for future success.",
    image: "https://picsum.photos/id/175/800/600"
  }
];

export const FACILITIES: Facility[] = [
  {
    icon: <Users className="w-8 h-8 text-hsis-grey" />,
    title: "Spacious Classrooms",
    description: "Modern, airy learning spaces designed for comfort and focus."
  },
  {
    icon: <BookOpen className="w-8 h-8 text-hsis-grey" />,
    title: "Learning Materials",
    description: "Rich educational toys and resources to support practical learning."
  },
  {
    icon: <Sun className="w-8 h-8 text-hsis-grey" />,
    title: "Clean Playground",
    description: "Safe outdoor spaces for physical activity and recreation."
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-hsis-grey" />,
    title: "Secure Environment",
    description: "Fully supervised premises ensuring the safety of every child."
  },
  {
    icon: <Gamepad2 className="w-8 h-8 text-hsis-grey" />,
    title: "Activity Centers",
    description: "Dedicated areas for reading, arts, and creative expression."
  },
  {
    icon: <GraduationCap className="w-8 h-8 text-hsis-grey" />,
    title: "Science & ICT",
    description: "Facilities to support STEM learning and digital literacy."
  }
];

export const TEAM_MEMBERS = [
  {
    name: "Mrs. Abigail Owusu",
    role: "Headmistress",
    image: "https://lh3.googleusercontent.com/p/AF1QipPS2lkmFCwgmMWKtqjgfV0JzBt7VAB2aEUP4IRF=s680"
  },
  {
    name: "Mr. Emmanuel Mensah",
    role: "Academic Director",
    image: "https://lh3.googleusercontent.com/p/AF1QipPKbzEBrCD7ef402LFzGSCCFE8S6F1oEySp9z5m=s680"
  },
  {
    name: "Ms. Sarah Boateng",
    role: "Preschool Head",
    image: "https://lh3.googleusercontent.com/p/AF1QipPrYnJzj2aGTfMmQe5CIRxpuTptL_srCO0VUBzI=s680"
  },
  {
    name: "Mr. John Koomson",
    role: "Sports Coordinator",
    image: "https://lh3.googleusercontent.com/p/AF1QipPNnbuq19K4wgdWYUFysEG02lNLESdI-FCQMQ7N=s680"
  }
];

export const GALLERY_IMAGES = [
  { url: "https://lh3.googleusercontent.com/gps-cs-s/AG0ilSy3--ubwKLprgSfAKb20neUxAXgFOJx0q7kq9qrg8uG2aIS7BUs0DPPNCwUvc-fksymbpCUTKIe_0GvLsISOritxR1nUegXrreYDE5s59-RwPpokvx-eOxRE2y6xEQSbL1qkZJLXw=s680-w680-h510-rw", title: "School Community" },
  { url: "https://lh3.googleusercontent.com/p/AF1QipN5rvoHwwJi9llwNiplhzzZakNliG5SOQPhIpkm=s680-w680-h510-rw", title: "Campus Grounds" },
  { url: "https://lh3.googleusercontent.com/p/AF1QipP5Xx2-dmQ30t-5Q_M2eJvk_nYIS9vYM36MYp3x=s680", title: "Student Activities" },
  { url: "https://lh3.googleusercontent.com/p/AF1QipMLXdFM139qpi5UE1lIlqaX90qsLVxmEm2zL663=s680", title: "Interactive Learning" },
  { url: "https://lh3.googleusercontent.com/p/AF1QipNVnNFkigqeOX7JSHbUzfn8IkNdUlmmUdfYi2iE=s680", title: "Events & Culture" },
];

export const CONTACT_DETAILS = [
  {
    icon: <MapPin className="w-5 h-5 text-hsis-gold" />,
    text: "WJ 490, Weija (Serving Bortianor & Ga South)",
    action: "Get Directions"
  },
  {
    icon: <Phone className="w-5 h-5 text-hsis-gold" />,
    text: "024 488 5970",
    action: "Call Now"
  },
  {
    icon: <Clock className="w-5 h-5 text-hsis-gold" />,
    text: "Open • Closes 3pm • Reopens 8am",
    action: "View Hours"
  }
];

export const SYSTEM_INSTRUCTION = `
You are the helpful AI Assistant for Hill Star International School (HSIS).
Your goal is to answer questions from parents and students about the school professionally and warmly.
Use the following facts:
- Founded: 2005
- Location: WJ 490, Weija, Bortianor, Ga South Municipality.
- Phone: 024 488 5970
- Curriculum: National & British Curriculum.
- Levels: Crèche, Nursery, Kindergarten, Primary, Junior High School (JHS).
- Colors: Gold, Royal Blue, White.
- Values: Academic excellence, caring environment, character training.
- Facilities: Spacious classrooms, playground, ICT support, secure environment.
- Hours: Opens 8am, Closes 3pm.
If a user asks about fees, politely ask them to contact the school office at 024 488 5970 for the most up-to-date fee structure.
Keep answers concise (under 100 words) and friendly.
`;
