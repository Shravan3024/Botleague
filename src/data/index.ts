import type { NavLink, Event, PastResult, BenefitBlock, Category, Advantage, EcosystemForm } from '../types';

export const navLinks: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'League', href: '#league' },
  { label: 'Events', href: '#events' },
  { label: 'Resources', href: '#resources' },
];

export const upcomingEvents: Event[] = [
  {
    title: 'Event in Mumbai',
    date: '11/11/25',
    location: 'Location',
    category: 'Category Lorem',
  },
  {
    title: 'Event in Delhi',
    date: '11/11/25',
    location: 'Location',
    category: 'Category',
  },
];

export const pastResults: PastResult[] = [
  { title: 'Bengaluru Regionals', description: 'Lorem Ipsum' },
  { title: 'Bengaluru Regionals', description: 'Lorem Ipsum' },
  { title: 'Bengaluru Regionals', description: 'Lorem Ipsum' },
];

export const benefitBlocks: BenefitBlock[] = [
  {
    number: '1.',
    heading: 'STRUCTURED EVENTS',
    description: '"From one-off events to a multi-round competitive season."',
  },
  {
    number: '2.',
    heading: 'DIGITAL IDENTITY',
    description: '"Your professional robotics legacy, tracked and verified."',
  },
  {
    number: '3.',
    heading: 'NATIONAL RANKING',
    description: '"Benchmark your skills against the best engineers in India."',
  },
  {
    number: '4.',
    heading: 'CAREER PATHWAY',
    description: '"Turning artistic visions into real-world industry opportunities."',
  },
];

export const categories: Category[] = [
  {
    icon: 'castle',
    title: 'MINI MAKERS',
    description: 'Where Creativity Meets Logic.',
  },
  {
    icon: 'university',
    title: 'JUNIOR INNOVATORS',
    description: 'Engineering & Strategy Fundamentals.',
  },
  {
    icon: 'cog',
    title: 'YOUNG ENGINEERS',
    description: 'Advanced Wireless & Autonomous Control.',
  },
  {
    icon: 'brain',
    title: 'ROBO MINDS',
    description: 'Elite Professional Sports & Robotics.',
  },
];

export const advantages: Advantage[] = [
  {
    title: 'NATIONAL RECOGNITION',
    description: '',
  },
  {
    title: 'FAIR JUDGING',
    description: '',
  },
  {
    title: 'CAREER OPS',
    description: '"Bridge the gap between arena victories and top-tier tech placements."',
  },
  {
    title: 'HIGH - ENERGY ECO',
    description: '"Join a nationwide community of elite innovators and robotics athletes."',
  },
];

export const ecosystemForms: EcosystemForm[] = [
  {
    title: 'BECOME IN JUDGE',
    fields: ['Name', 'Location', 'Email'],
  },
  {
    title: 'VOLUNTEER',
    fields: ['Name', 'Location', 'Email'],
  },
  {
    title: 'COMMUNITY MEMBER',
    fields: ['Name', 'Location', 'Email'],
  },
];

export const sponsors = [
  { name: 'NIT DELHI', abbr: 'ND' },
  { name: 'INDIAN BIT', abbr: 'IB' },
  { name: 'NIT SILCHAR', abbr: 'NS' },
  { name: 'ROBO', abbr: 'RB' },
  { name: 'IIT BOMBAY', abbr: 'IB' },
  { name: 'Extreme Robotics', abbr: 'ER' },
  { name: 'ROBO COMPANY', abbr: 'RC' },
];
