
import React from 'react';
import { 
  Globe, Leaf, Droplets, Wind, FileText, Video, Layers, 
  ImageIcon, ClipboardCheck, TrendingUp, BarChart2, PieChart 
} from 'lucide-react';
import { 
  ProjectInfo, Partner, LTT, TimelineItem, Criteria, 
  Activity, OutputItem, SurveyItem, Challenge, Pledge 
} from './types';

export const PROJECT_INFO: ProjectInfo = {
  title: "E.A.R.T.H.",
  subtitle: "Environmental Action, Responsibility, and Thriving Humanity",
  description: "A small-scale partnership in school education aiming to raise climate awareness, promote sustainable habits, and encourage responsible resource use among students and teachers across Europe.",
  objectives: [
    "Raise climate awareness and promote sustainable habits.",
    "Encourage responsible resource use (water, energy, waste).",
    "Foster European cooperation and intercultural understanding.",
    "Empower students to take action in their schools and communities."
  ]
};

export const PARTNERS: Partner[] = [
  {
    id: "RO",
    country: "Romania",
    role: "Coordinator",
    school: "Liceul Tehnologic Grigore Antipa",
    city: "Bacau",
    desc: "A technology high school with a rich history of integrating environmental education into lessons and managing European-funded initiatives.",
    flag: "🇷🇴"
  },
  {
    id: "ES",
    country: "Spain",
    role: "Partner",
    school: "CENTRO ESCOLAR SAN FRANCISCO",
    city: "Barcelona",
    desc: "Focuses on emotional education and project-based learning. Committed to raising environmentally conscious citizens through urban sustainability efforts.",
    flag: "🇪🇸"
  },
  {
    id: "TR",
    country: "Türkiye",
    role: "Partner",
    school: "Isparta Anadolu Lisesi",
    city: "Isparta",
    desc: "Aims for academic excellence and instills environmental responsibility. Works closely with local bodies on projects like lake protection and endemic plants.",
    flag: "🇹🇷"
  },
  {
    id: "GR",
    country: "Greece",
    role: "Partner",
    school: "1st GYMNASIO RAFINAS",
    city: "Rafina",
    desc: "Active in the European Blue Schools network. Focuses on marine conservation, reducing plastic waste, and coastal ecosystem protection.",
    flag: "🇬🇷"
  }
];

export const LTTS: LTT[] = [
  {
    id: "ltt1",
    shortTitle: "LTT1 - Greece",
    fullTitle: "Exploring and Protecting Ecosystems",
    date: "16/02/2026 - 19/02/2026",
    location: "Greece",
    theme: "Marine Conservation & Biodiversity",
    description: "Students will explore coastal ecosystems, participate in beach clean-ups, and learn about marine biodiversity.",
    activities: [
      "Coastal clean-up and digital storytelling workshop.",
      "Aleppo Pine Forest visit and plant identification.",
      "Creating documentaries on plastic waste impacts.",
      "Workshops on marine ecosystem vulnerability."
    ],
    icon: <Globe className="w-6 h-6" />
  },
  {
    id: "ltt2",
    shortTitle: "LTT2 - Spain",
    fullTitle: "The Green Explorer Challenge",
    date: "01/06/2026 - 04/06/2026",
    location: "Spain",
    theme: "Urban Sustainability & Zero Waste",
    description: "Focuses on sustainability in an urban setting including zero-waste and eco-mobility.",
    activities: [
      "City Treasure Hunt for eco-friendly spots.",
      "Urban Farm and Rooftop Garden visits.",
      "Zero-Waste Kitchen Challenge.",
      "Eco-Mobility Adventure (tracking CO2 savings)."
    ],
    icon: <Leaf className="w-6 h-6" />
  },
  {
    id: "ltt3",
    shortTitle: "LTT3 - Türkiye",
    fullTitle: "Sustainable Solutions for a Thirsty Planet",
    date: "02/11/2026 - 05/11/2026",
    location: "Türkiye",
    theme: "Water Conservation",
    description: "Addressing water scarcity and pollution. Participants will visit Lake Eğirdir.",
    activities: [
      "Visit to Lake Eğirdir for pollution analysis.",
      "Water footprint workshop and calculation.",
      "Microplastic investigation in water samples.",
      "Visit to a Municipality Water Treatment Facility."
    ],
    icon: <Droplets className="w-6 h-6" />
  },
  {
    id: "ltt4",
    shortTitle: "LTT4 - Romania",
    fullTitle: "Small Steps, Big Change",
    date: "18/01/2027 - 21/01/2027",
    location: "Romania",
    theme: "Energy, Waste & Climate Adaptation",
    description: "Final mobility focusing on renewable energy and practical eco-habits.",
    activities: [
      "Eco-Explorer City Treasure Hunt.",
      "Visit to a solar farm or wind energy site.",
      "Carpathian Mountains field trip on climate adaptation.",
      "Outdoor survival and eco-friendly camping skills."
    ],
    icon: <Wind className="w-6 h-6" />
  }
];

export const TIMELINE_DATA: TimelineItem[] = [
  { date: "01/10/2025", title: "Project Start", type: "milestone" },
  { date: "16/02/2026", title: "LTT1: Greece", type: "mobility" },
  { date: "01/06/2026", title: "LTT2: Spain", type: "mobility" },
  { date: "02/11/2026", title: "LTT3: Türkiye", type: "mobility" },
  { date: "18/01/2027", title: "LTT4: Romania", type: "mobility" },
  { date: "31/03/2027", title: "Project End", type: "milestone" }
];

export const SELECTION_CRITERIA: Criteria[] = [
  { label: "Letter of Motivation", points: 40, desc: "Why do you want to participate?" },
  { label: "Leadership Skills", points: 10, desc: "Experience in leading initiatives." },
  { label: "Disadvantaged Status", points: 10, desc: "Inclusion priority (economic/social)." },
  { label: "Minority/Immigrant Background", points: 10, desc: "Ensuring diverse participation." },
  { label: "Relevant Skills", points: 10, desc: "Contribution to project activities." },
  { label: "Public Speaking", points: 10, desc: "Ability to represent the school." },
  { label: "English Proficiency", points: 10, desc: "At least A2 level & willing to improve." }
];

export const ACTIVITIES_DATA: Activity[] = [
  { id: 1, title: "Marine Conservation Workshop", category: "LTT1 Greece", image: "🌊", desc: "Students analyzing marine samples and discussing plastic pollution." },
  { id: 2, title: "Urban Garden Planting", category: "LTT2 Spain", image: "🌱", desc: "Planting vegetables in the rooftop garden to learn about urban farming." },
  { id: 3, title: "Lake Eğirdir Analysis", category: "LTT3 Türkiye", image: "💧", desc: "Testing pH levels and checking for microplastics in the lake." },
  { id: 4, title: "Green Energy Site Visit", category: "LTT4 Romania", image: "⚡", desc: "Visiting a wind farm to understand renewable energy sources." },
  { id: 5, title: "School Recycling Campaign", category: "Local Activity", image: "♻️", desc: "Students setting up new recycling bins and posters in corridors." },
  { id: 6, title: "Digital Storytelling", category: "Workshop", image: "💻", desc: "Creating short videos about the impact of climate change." }
];

export const OUTPUTS_DATA: OutputItem[] = [
  { id: 1, category: "Guides & Manuals", title: "The Green Guide", type: "PDF", description: "Comprehensive digital guide for students and teachers.", icon: <FileText className="w-10 h-10 text-emerald-600" /> },
  { id: 2, category: "Digital Media", title: "Marine Impact Documentary", type: "Video", description: "Student-created documentary on marine ecosystems.", icon: <Video className="w-10 h-10 text-blue-500" /> },
  { id: 3, category: "Strategic Plans", title: "School Eco-Action Plans", type: "Document", description: "Customized plans for waste reduction in schools.", icon: <Layers className="w-10 h-10 text-orange-500" /> },
  { id: 4, category: "Student Work", title: "Upcycled Objects Showcase", type: "Gallery", description: "Collection of functional objects from plastic waste.", icon: <ImageIcon className="w-10 h-10 text-purple-500" /> }
];

export const SURVEYS_DATA: SurveyItem[] = [
  { id: 1, title: "Preliminary Awareness Survey", status: "Completed", description: "Measured initial attitudes regarding climate change.", type: "Assessment", statLabel: "Initial Awareness", statValue: "42%", targetValue: "100%", icon: <ClipboardCheck className="w-8 h-8 text-blue-600" /> },
  { id: 2, title: "LTT Mobility Feedback", status: "Active", description: "Participant ratings of learning outcomes.", type: "Satisfaction", statLabel: "Satisfaction Rate", statValue: "92%", targetValue: "100%", icon: <TrendingUp className="w-8 h-8 text-green-600" /> },
  { id: 3, title: "Final Impact Survey", status: "Upcoming", description: "To measure progress at the project end.", type: "Assessment", statLabel: "Target Growth", statValue: "0%", targetValue: "50%", icon: <BarChart2 className="w-8 h-8 text-purple-600" /> },
  { id: 4, title: "Post-Project Follow-up", status: "Planned", description: "Monitor long-term sustainability habits.", type: "Long-term", statLabel: "Retention Goal", statValue: "0%", targetValue: "50%", icon: <PieChart className="w-8 h-8 text-orange-600" /> }
];

export const MONTHLY_CHALLENGES: Challenge[] = [
  { id: 1, month: "April 2026", title: "Plastic-Free Week", desc: "Avoid single-use plastics for an entire week.", status: "Upcoming" },
  { id: 2, month: "May 2026", title: "Meat-Free Mondays", desc: "Try a vegetarian diet every Monday.", status: "Upcoming" }
];

export const PLEDGES: Pledge[] = [
  { id: 1, name: "Student (RO)", text: "I promise to walk to school every sunny day to cut emissions.", color: "bg-yellow-100" },
  { id: 2, name: "Teacher (ES)", text: "I commit to using only digital documents in my classroom.", color: "bg-green-100" },
  { id: 3, name: "Student (TR)", text: "I will start a compost bin in my garden.", color: "bg-blue-100" },
  { id: 4, name: "Student (GR)", text: "I promise to clean the local beach once a month.", color: "bg-pink-100" }
];
