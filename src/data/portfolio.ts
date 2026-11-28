import {
  BarChart3,
  Braces,
  Database,
  FileSpreadsheet,
  Filter,
  LayoutDashboard,
  PieChart,
  Search,
  Table2,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface Skill {
  name: string;
  icon: LucideIcon;
}

export const skills: Skill[] = [
  { name: 'SQL', icon: Database },
  { name: 'Python', icon: Braces },
  { name: 'Excel', icon: FileSpreadsheet },
  { name: 'Power BI', icon: BarChart3 },
  { name: 'Google Sheets', icon: Table2 },
  { name: 'Data Cleaning', icon: Filter },
  { name: 'EDA', icon: Search },
  { name: 'Pivot Tables', icon: LayoutDashboard },
  { name: 'Interactive Dashboards', icon: LayoutDashboard },
  { name: 'Data Visualization', icon: PieChart },
];

export interface Project {
  title: string;
  role?: string;
  description: string;
  link: string;
  tools: string[];
  findings?: string[];
  stats?: { label: string; value: string }[];
}

export const projects: Project[] = [
  {
    title: 'Gym Management System',
    role: 'Team Leader',
    description:
      'A complete analysis project for a Gym Management System. I led the team and did most of the work, handling data cleaning, analysis, and presenting the results.',
    link: 'https://drive.google.com/drive/folders/1kgTR40gWEZls2QosivlHgwllQH7uEIo3',
    tools: ['SQL', 'Excel', 'Data Analysis'],
  },
  {
    title: 'Delivery System — End-to-End SQL Project',
    description:
      'A complete end-to-end SQL project for a Delivery System. I designed the database, created tables, cleaned the data, and wrote complex queries to extract business reports.',
    link: 'https://github.com/alaaosama123/delivery_system_sql',
    tools: ['SQL', 'Database Design', 'Data Cleaning'],
  },
  {
    title: 'Housing Price Analysis Dashboard',
    role: 'Excel',
    description:
      'I built a Housing Price Analysis Dashboard using Excel, where I performed data cleaning, Exploratory Data Analysis (EDA), and built an interactive dashboard to understand the factors affecting house prices.',
    link: '#',
    tools: [
      'Excel',
      'Data Cleaning',
      'EDA',
      'Pivot Tables',
      'Interactive Dashboards',
      'Data Visualization',
    ],
    findings: [
      'House quality (OverallQual) showed a strong relationship with SalePrice. Higher quality homes achieved higher market values.',
      'Living area (GrLivArea) was one of the most influential factors. Larger homes generally sold at higher prices.',
      'Neighborhood played a significant role in pricing.',
      'Garage capacity was positively associated with home value.',
    ],
    stats: [
      { label: 'Total Houses', value: '1,462' },
      { label: 'Average Sale Price', value: '$180.9K' },
      { label: 'Highest Sale Price', value: '$755K' },
      { label: 'Avg Overall Quality', value: '7/10' },
    ],
  },
];

export const contact = {
  email: 'asstigsc@gmail.com',
  whatsapp: 'https://wa.me/201159171055',
  linkedin: 'https://www.linkedin.com/in/alaa-osama-82130b2b2',
  github: 'https://github.com/alaaosama123',
};
