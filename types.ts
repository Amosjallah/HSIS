import React from 'react';

export interface NavItem {
  label: string;
  path: string;
}

export interface AcademicLevel {
  title: string;
  description: string;
  image: string;
}

export interface Facility {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum SchoolInfo {
  Phone = "024 488 5970",
  Address = "WJ 490, Weija, Bortianor, Ga South Municipality",
  Email = "info@hillstar.edu.gh",
  MapUrl = "https://maps.google.com/?q=Hill+Star+International+School+Weija",
}