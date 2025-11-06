import { Target, Lightbulb, Award, Brain, BookOpen, Star } from "lucide-react";

export const LowerSecondaryData = {
    appropriateLearning: {
        title: "Teenage Learning Approach",
        description: "Specially designed for teenagers aged 11-14, our approach recognizes the unique developmental needs of this age group, fostering independence while providing structured support.",
        features: [
            "Subject-specific virtual laboratories",
            "Collaborative learning platforms",
            "Career exploration modules",
            "Peer-to-peer learning opportunities",
        ]
    },
    learningFeatures: [
        {
            icon: <Target className="h-6 w-6 text-brightpath-600" />,
            title: 'GCSE Preparation',
            description: 'Structured foundation building for successful GCSE outcomes in Years 10-11'
        },
        {
            icon: <Brain className="h-6 w-6 text-brightpath-600" />,
            title: 'Critical Thinking',
            description: 'Develop analytical skills and independent learning capabilities'
        },
        {
            icon: <Award className="h-6 w-6 text-brightpath-600" />,
            title: 'Subject Specialization',
            description: 'Explore diverse subjects to discover strengths and interests'
        },
        {
            icon: <Lightbulb className="h-6 w-6 text-brightpath-600" />,
            title: 'Project-Based Learning',
            description: 'Hands-on projects that connect learning to real-world applications'
        }
    ],
    curriculumData: {
        title: "Curriculum Overview",
        description:
            "Our Key Stage 3 curriculum provides comprehensive coverage of all National Curriculum subjects, building upon primary education foundations while preparing students for GCSE-level studies.",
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
    satsSection: {
        title: "GCSE Foundation Excellence",
        subtitle: "Build Strong GCSE Foundations",
        description:
            "Our comprehensive Key Stage 3 programme provides the essential groundwork for GCSE success. We focus on developing critical thinking skills, subject expertise, and independent learning capabilities that will serve students throughout their secondary education.",
        image: {
            src: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?q=80&w=800&auto=format&fit=crop",
            alt: "Student working on advanced projects with technology",
        },
        features: [
            "Comprehensive coverage of all core subjects",
            "Advanced problem-solving and analytical skills",
            "Independent research and study techniques",
            "Early introduction to GCSE-style assessments",
        ],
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