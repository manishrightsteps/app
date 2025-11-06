import { BookOpen, GraduationCap, Trophy, Target, Award,  Lightbulb, Star} from "lucide-react"

export const UpperSecondaryData = {
    curriculumData: {
        title: "GCSE Curriculum",
        description:
            "Our GCSE curriculum provides comprehensive coverage of all National Curriculum subjects, building upon Key Stage 3 foundations while preparing students for outstanding examination results and future academic success.",
        icon: BookOpen,
        accentColor: "rose",
        examBoards: ['AQA', 'Edexcel', 'OCR', 'WJEC', 'CCEA'],
        filterLabel: "Filter by Exam Board",
        subjects: [
            {
                name: 'English Language & Literature',
                description: 'Advanced reading, writing, poetry, and Shakespeare studies',
                examBoards: ['AQA', 'Edexcel', 'OCR', 'WJEC', 'CCEA']
            },
            {
                name: 'Mathematics',
                description: 'Algebra, geometry, statistics, and mathematical reasoning',
                examBoards: ['AQA', 'Edexcel', 'OCR', 'WJEC', 'CCEA']
            },
            {
                name: 'Science',
                description: 'Separate sciences: Biology, Chemistry, and Physics fundamentals',
                examBoards: ['AQA', 'Edexcel', 'OCR', 'WJEC', 'CCEA']
            },
            {
                name: 'History',
                description: 'Medieval to modern history, source analysis, and historical enquiry',
                examBoards: ['AQA', 'Edexcel', 'OCR', 'WJEC', 'CCEA']
            },
            {
                name: 'Geography',
                description: 'Physical processes, human geography, and fieldwork skills',
                examBoards: ['AQA', 'Edexcel', 'OCR', 'WJEC', 'CCEA']
            },
            {
                name: 'Modern Foreign Languages',
                description: 'French, Spanish, Mandarin, and Arabic language and culture',
                examBoards: ['AQA', 'Edexcel', 'OCR', 'WJEC']
            },
            {
                name: 'Computing',
                description: 'Programming, algorithms, and digital systems',
                examBoards: ['AQA', 'Edexcel', 'OCR']
            },
            {
                name: 'Business and Economics',
                description: 'Entrepreneurship, financial literacy, and economic principles',
                examBoards: ['AQA', 'Edexcel', 'OCR', 'WJEC']
            },
            {
                name: 'Statistics',
                description: 'Data analysis, probability, and statistical interpretation',
                examBoards: ['Edexcel', 'OCR']
            },
            {
                name: 'Computer Science',
                description: 'Advanced programming, software development, and computational thinking',
                examBoards: ['AQA', 'Edexcel', 'OCR']
            },
            {
                name: 'Religious Studies',
                description: 'World religions, ethics, and philosophical thinking',
                examBoards: ['AQA', 'Edexcel', 'OCR', 'WJEC']
            }
        ]
    },
    learningFeatures: [
        {
            icon: <GraduationCap className="h-6 w-6 text-brightpath-600" />,
            title: 'GCSE Excellence',
            description: 'Comprehensive preparation for achieving top grades in GCSE examinations'
        },
        {
            icon: <Trophy className="h-6 w-6 text-brightpath-600" />,
            title: 'University Preparation',
            description: 'Foundation skills for A-Level studies and university applications'
        },
        {
            icon: <Target className="h-6 w-6 text-brightpath-600" />,
            title: 'Exam Techniques',
            description: 'Specialized training in exam strategies and time management'
        },
        {
            icon: <Award className="h-6 w-6 text-brightpath-600" />,
            title: 'Career Guidance',
            description: 'Comprehensive support for post-16 education and career planning'
        }
    ],
    satsSection: {
        title: "GCSE Excellence Programme",
        subtitle: "Achieve Outstanding GCSE Results",
        description: "Our comprehensive GCSE programme is designed to maximize academic achievement across all subjects. With specialized training in exam techniques, time management, and subject mastery, we prepare students for exceptional results in their final examinations.",
        image: {
            src: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800&auto=format&fit=crop",
            alt: "Student achieving GCSE success through dedicated study",
        },
        features: [
            "Comprehensive coverage of all GCSE subjects",
            "Advanced exam techniques and strategies",
            "Intensive practice assessments and mock exams",
            "Individual feedback and targeted improvement",
        ],
    },
    grammarSchoolSection: {
        title: "A-Level Preparation Pathway",
        image: {
            src: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?q=80&w=800&auto=format&fit=crop",
            alt: "Advanced study preparation for A-Level succes"
        },
        heading: "Foundation for Sixth Form Success",
        description: "Our GCSE programme goes beyond just exam success - we prepare students for the transition to A-Level studies. By developing advanced analytical skills, independent learning capabilities, and subject specialization awareness, students are ready for sixth form excellence.",
        features: [
            "Advanced analytical and critical thinking skills",
            "Independent research and study techniques",
            "Subject specialization guidance and exploration",
            "University application preparation support",
            "Career pathway planning and guidance"
        ],
        highlight: {
            text: "✨ Sixth Form Ready: Building the foundation for A-Level and university success"
        }
    },
    gcsePathwayData: {
        title: "GCSE Success Pathway",
        steps: [
            {
                icon: Target,
                title: "Year 10: Foundation",
                description: "Build strong subject knowledge and develop exam techniques"
            },
            {
                icon: Lightbulb,
                title: "Year 11: Excellence",
                description: "Intensive exam preparation and practice assessments"
            },
            {
                icon: GraduationCap,
                title: "Results: Success",
                description: "Achieve target grades and progress to next level"
            }
        ]
    },
    educationalJourneySection: {
        title: "Continue Your Child's Educational Journey",
        description: "Discover our comprehensive educational programmes designed to support your child through every stage of their learning journey.",
        programmes: [
            {
                id: "lower-secondary",
                title: "Primary School",
                subtitle: "Key Stage 2, Years 3-6",
                description: "Build strong academic foundations with our comprehensive primary curriculum.",
                icon: BookOpen,
                colors: {
                    gradient: "bg-gradient-to-br from-green-50 to-emerald-50",
                    iconBg: "bg-green-600",
                    border: "border-green-100 hover:border-green-200",
                    text: "text-green-600"
                },
                route: "/primary-school"
            },
            {
                id: "upper-secondary",
                title: "Lower Secondary",
                subtitle: "Key Stage 3, Years 7-9",
                description: "Bridge primary education and GCSE studies with comprehensive Key Stage 3 curriculum.",
                icon: Award,
                colors: {
                    gradient: "bg-gradient-to-br from-blue-50 to-indigo-50",
                    iconBg: "bg-blue-600",
                    border: "border-blue-100 hover:border-blue-200",
                    text: "text-blue-600"
                },
                route: "/lower-secondary"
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