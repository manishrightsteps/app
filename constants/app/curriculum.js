export const CURRICULUM_DATA = [
  {
    id: 'primary-school',
    title: 'Primary School',
    description: 'Key Stage 2, Year 3 - 6 | Age 7 - 11',
    category: 'Primary Education',
    image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=800&q=80',
    duration: '4 years',
    level: 'Primary',
    rating: 4.9,
    students: 4250,
    progress: 65,
    isNew: true,
    buttonText: 'Explore',
    routePath: '/primary-school'
  },
  {
    id: 'lower-secondary',
    title: 'Secondary School',
    description: 'Key Stage 3, Years 7-9 | Ages 11-14',
    category: 'Lower Secondary',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80',
    duration: '3 years',
    level: 'Intermediate',
    rating: 4.8,
    students: 3200,
    progress: 25,
    isFeatured: true,
    buttonText: 'Explore',
    routePath: '/lower-secondary'
  },
  {
    id: 'upper-secondary',
    title: 'Secondary School',
    description: 'Key Stage 4, Years 10 - 11 | Ages 14-16',
    category: 'Upper Secondary',
    image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=800&q=80',
    duration: '2 years',
    level: 'Advanced',
    rating: 4.7,
    students: 1800,
    progress: 25,
    buttonText: 'Explore',
    routePath: '/upper-secondary'
  },
  {
    id: 'life-skills',
    title: 'Beyond the Books',
    description: 'Career planning, Introduction to taxes, Introduction to coding',
    category: 'Life Skills',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80',
    duration: 'Ongoing',
    level: 'Beginner',
    rating: 4.6,
    progress: 25,
    students: 2100,
    buttonText: 'Explore',
    routePath: '/life-skills'
  }
];

export const CURRICULUM_CONFIG = {
  maxRating: 5,
  defaultLevel: 'Beginner',
  progressSteps: 25
};