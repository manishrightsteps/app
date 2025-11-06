import { BookOpen, Award, Star, Target, Lightbulb, CheckCircle } from 'lucide-react';

export const PrimarySchoolData = {
    appropriateLearning: {
        title: "Age-Appropriate Learning",
        description: "Specially designed for children aged 7-11, our curriculum balances academic rigor with age-appropriate teaching methods that keep young learners engaged and motivated.",
        features: [
            "Visual and interactive learning materials",
            "Gamified assessments and rewards",
            "Regular parent-teacher communication",
            "Safe and supportive online environment",
        ]
    },
    grammarSchoolSection: {
        title: "11+ Grammar School Preparation",
        image: {
            src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop",
            alt: "Students preparing for 11+ exam"
        },
        heading: "Secure Your Child's Grammar School Place",
        description: "Give your child the best chance of success with our specialist 11+ preparation programme. Designed for Years 5 and 6, our comprehensive approach covers all exam components while building confidence and exam technique.",
        features: [
            "Verbal & Non-Verbal Reasoning mastery",
            "Advanced English comprehension and composition",
            "Mathematical problem-solving and speed techniques",
            "Mock exams in real exam conditions",
            "Individual feedback and targeted improvement plans"
        ],
        highlight: {
            text: "✨ Early Bird Advantage: Start in Year 5 for the best preparation timeline"
        }
    },
    LearningFeatures: [
        {
            icon: <Target className="h-6 w-6 text-brightpath-600" />,
            title: 'Personalized Learning',
            description: 'Adaptive curriculum that adjusts to each child\'s learning pace and style'
        },
        {
            icon: <Lightbulb className="h-6 w-6 text-brightpath-600" />,
            title: 'Interactive Lessons',
            description: 'Engaging multimedia content with games, videos, and hands-on activities'
        },
        {
            icon: <Award className="h-6 w-6 text-brightpath-600" />,
            title: 'Progress Tracking',
            description: 'Detailed reports for parents to monitor their child\'s academic development'
        },
        {
            icon: <CheckCircle className="h-6 w-6 text-brightpath-600" />,
            title: 'Qualified Teachers',
            description: 'Expert educators with specialized training in primary education'
        }
    ],
    curriculumOverview: [
        { name: 'English Language & Literature', description: 'Reading, writing, grammar, and creative expression' },
        { name: 'Mathematics', description: 'Numbers, operations, geometry, and problem-solving' },
        { name: 'Science', description: 'Biology, chemistry, physics, and scientific inquiry' },
        { name: 'History', description: 'British history, world history, and historical thinking' },
        { name: 'Geography', description: 'Physical geography, human geography, and map skills' },
        { name: 'Computing', description: 'Digital literacy, coding basics, and online safety' }
    ],
    statsSection: {
        title: "SATs Preparation Excellence",
        subtitle: "Master Key Stage 2 SATs with Confidence",
        description:
            "Our comprehensive SATs preparation programme ensures your child is fully prepared for their Key Stage 2 statutory assessments in Year 6. We cover all essential areas with proven teaching methods and extensive practice materials.",
        image: {
            src: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=800&auto=format&fit=crop",
            alt: "Student studying for SATs exams",
        },
        features: [
            "Complete coverage of English and Mathematics SATs",
            "Past papers and mock exams with detailed feedback",
            "Stress-free exam techniques and confidence building",
            "Progress tracking aligned with National Curriculum standards",
        ],
    },
    educationalJourneySection: {
        title: "Continue Your Child's Educational Journey",
        description: "Discover our comprehensive educational programmes designed to support your child through every stage of their learning journey.",
        programmes: [
            {
                id: "lower-secondary",
                title: "Lower Secondary",
                subtitle: "Key Stage 3, Years 7-9",
                description: "Build on primary foundations with advanced subjects and GCSE preparation.",
                icon: BookOpen,
                colors: {
                    gradient: "bg-gradient-to-br from-green-50 to-emerald-50",
                    iconBg: "bg-green-600",
                    border: "border-green-100 hover:border-green-200",
                    text: "text-green-600"
                },
                route: "/lower-secondary"
            },
            {
                id: "upper-secondary",
                title: "Upper Secondary",
                subtitle: "Key Stage 4, Years 10-11",
                description: "GCSE excellence and preparation for sixth form or further education.",
                icon: Award,
                colors: {
                    gradient: "bg-gradient-to-br from-blue-50 to-indigo-50",
                    iconBg: "bg-blue-600",
                    border: "border-blue-100 hover:border-blue-200",
                    text: "text-blue-600"
                },
                route: "/upper-secondary"
            },
            {
                id: "life-skills",
                title: "Life Skills",
                subtitle: "Essential Skills for Life",
                description: "Develop practical life skills, emotional intelligence, and personal development.",
                icon: Star,
                colors: {
                    gradient: "bg-gradient-to-br from-purple-50 to-violet-50",
                    iconBg: "bg-purple-600",
                    border: "border-purple-100 hover:border-purple-200",
                    text: "text-purple-600"
                },
                route: "/life-skills"
            }
        ]
    },
}