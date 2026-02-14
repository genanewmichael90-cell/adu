
import React from 'react';
import { 
  Code2, 
  Palette, 
  Globe, 
  Smartphone, 
  Zap, 
  BrainCircuit,
  Layers,
  MousePointer2
} from 'lucide-react';
import { Project, Skill } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    name: 'AFK Portfolio',
    description: 'My primary personal portfolio, highlighting a journey of innovation and design at age 17.',
    url: 'https://afk17.netlify.app',
    tech: ['React', 'Framer Motion', 'Tailwind'],
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    name: 'Mesel Platform',
    description: 'A sleek, interactive application focused on providing high-performance user experiences.',
    url: 'https://mesel.netlify.app',
    tech: ['JavaScript', 'HTML5', 'Modern CSS'],
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '3',
    name: 'Musiqaa Audio',
    description: 'A sophisticated music streaming interface designed for audio enthusiasts.',
    url: 'https://musiqaa.netlify.app',
    tech: ['Web Audio API', 'React', 'UX Design'],
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '4',
    name: 'KB MUN II',
    description: 'The official digital home for the KB Model United Nations conference.',
    url: 'https://kbmun2.netlify.app',
    tech: ['React', 'Events', 'Responsive'],
    image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '5',
    name: 'HealthTracker Blood',
    description: 'Visualizing medical data through clean, intuitive dashboards and graphs.',
    url: 'https://bloodtest1.netlify.app',
    tech: ['Data Viz', 'JavaScript', 'Healthcare'],
    image: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&q=80&w=800'
  }
];

export const SKILLS: Skill[] = [
  { name: 'HTML', level: 88, icon: <Layers className="w-5 h-5" /> },
  { name: 'CSS', level: 84, icon: <Palette className="w-5 h-5" /> },
  { name: 'JavaScript', level: 62, icon: <Code2 className="w-5 h-5" /> },
  { name: 'Responsive Web Design', level: 81, icon: <Smartphone className="w-5 h-5" /> },
  { name: 'UI / UX Basics', level: 45, icon: <MousePointer2 className="w-5 h-5" /> },
  { name: 'Problem Solving', level: 79, icon: <BrainCircuit className="w-5 h-5" /> },
  { name: 'Continuous Learning', level: 100, icon: <Zap className="w-5 h-5" /> },
];
