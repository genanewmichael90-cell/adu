
// Fix: Import React to resolve missing namespace 'React'
import React from 'react';

export interface Project {
  id: string;
  name: string;
  description: string;
  url: string;
  tech: string[];
  image: string;
}

export interface Skill {
  name: string;
  level: number;
  icon: React.ReactNode;
}