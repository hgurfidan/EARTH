
import { ReactNode } from 'react';

export type PageType = 'home' | 'activities' | 'outputs' | 'surveys' | 'ecohub' | 'partners' | string;

export interface ProjectInfo {
  title: string;
  subtitle: string;
  description: string;
  objectives: string[];
}

export interface Partner {
  id: string;
  country: string;
  role: 'Coordinator' | 'Partner';
  school: string;
  city: string;
  desc: string;
  flag: string;
}

export interface LTT {
  id: string;
  shortTitle: string;
  fullTitle: string;
  date: string;
  location: string;
  theme: string;
  description: string;
  activities: string[];
  icon: ReactNode;
}

export interface TimelineItem {
  date: string;
  title: string;
  type: 'milestone' | 'mobility';
}

export interface Criteria {
  label: string;
  points: number;
  desc: string;
}

export interface Activity {
  id: number;
  title: string;
  category: string;
  image: string;
  desc: string;
}

export interface OutputItem {
  id: number;
  category: string;
  title: string;
  type: string;
  description: string;
  icon: ReactNode;
}

export interface SurveyItem {
  id: number;
  title: string;
  status: 'Completed' | 'Active' | 'Upcoming' | 'Planned';
  description: string;
  type: string;
  statLabel: string;
  statValue: string;
  targetValue: string;
  icon: ReactNode;
}

export interface Challenge {
  id: number;
  month: string;
  title: string;
  desc: string;
  status: string;
}

export interface Pledge {
  id: number;
  name: string;
  text: string;
  color: string;
}
