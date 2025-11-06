import { Target, Lightbulb, Award, CheckCircle } from "lucide-react";

export const PRIMARY_LEARNING_FEATURES = [
  {
    id: 'personalized-learning',
    icon: Target,
    title: 'Personalized Learning',
    description: 'Adaptive curriculum that adjusts to each child\'s learning pace and style',
    color: 'brightpath-600'
  },
  {
    id: 'interactive-lessons',
    icon: Lightbulb,
    title: 'Interactive Lessons',
    description: 'Engaging multimedia content with games, videos, and hands-on activities',
    color: 'brightpath-600'
  },
  {
    id: 'progress-tracking',
    icon: Award,
    title: 'Progress Tracking',
    description: 'Detailed reports for parents to monitor their child\'s academic development',
    color: 'brightpath-600'
  },
  {
    id: 'qualified-teachers',
    icon: CheckCircle,
    title: 'Qualified Teachers',
    description: 'Expert educators with specialized training in primary education',
    color: 'brightpath-600'
  }
];

export const LEARNING_FEATURES_CONFIG = {
  sectionTitle: 'Why Choose Our Primary School Programme',
  sectionDescription: 'Comprehensive features designed to support your child\'s learning journey'
};