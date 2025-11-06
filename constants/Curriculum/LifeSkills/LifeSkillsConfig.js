import { Heart, Home, DollarSign, Shield, Target, BookOpen, Award, Star } from "lucide-react"

export const LifeSkillsData = {
    curriculumOverview: [
        { name: 'Financial Literacy', description: 'Budgeting, saving, investing, and understanding money management' },
        { name: 'Communication Skills', description: 'Effective speaking, listening, and interpersonal communication' },
        { name: 'Time Management', description: 'Planning, prioritizing, and organizing daily activities effectively' },
        { name: 'Emotional Intelligence', description: 'Understanding emotions, empathy, and building relationships' },
        { name: 'Digital Citizenship', description: 'Online safety, digital ethics, and responsible technology use' },
        { name: 'Health & Wellness', description: 'Nutrition, mental health, exercise, and healthy lifestyle choices' },
        { name: 'Problem Solving', description: 'Critical thinking, decision-making, and creative solutions' },
        { name: 'Career Preparation', description: 'Job search skills, interviews, workplace etiquette, and professionalism' },
        { name: 'Home Management', description: 'Cooking, cleaning, basic repairs, and household organization' },
        { name: 'Social Responsibility', description: 'Community engagement, volunteering, and civic participation' },
        { name: 'Conflict Resolution', description: 'Negotiation, mediation, and peaceful problem-solving techniques' },
        { name: 'Self-Care & Mindfulness', description: 'Stress management, meditation, and personal well-being practices' }
    ],
    learningFeatures: [
        {
            icon: <Heart className="h-6 w-6 text-brightpath-600" />,
            title: 'Real-World Application',
            description: 'Practical skills that students can immediately apply in their daily lives'
        },
        {
            icon: <Home className="h-6 w-6 text-brightpath-600" />,
            title: 'Interactive Simulations',
            description: 'Virtual environments for practicing life scenarios safely'
        },
        {
            icon: <DollarSign className="h-6 w-6 text-brightpath-600" />,
            title: 'Financial Workshops',
            description: 'Hands-on experience with budgeting, banking, and financial planning'
        },
        {
            icon: <Shield className="h-6 w-6 text-brightpath-600" />,
            title: 'Safety & Well-being',
            description: 'Essential knowledge for personal safety and mental health'
        }
    ],
    appropriateLearning: {
        title: "Age-Appropriate Learning",
        description: "Our life skills curriculum is carefully structured to match developmental stages, ensuring age-appropriate content and practical application.",
        features: [
            "Developmentally appropriate content",
            "Interactive learning experiences",
            "Real-world practice opportunities",
            "Progress tracking and assessment",
        ]
    },
    statsSection: {
        title: "Personal Development Excellence",
        subtitle: "Build Essential Life Skills for Success",
        description:
            "Our comprehensive personal development programme focuses on building emotional intelligence, financial literacy, and communication skills. Students learn practical techniques for managing their personal lives, relationships, and future goals with confidence and competence.",
        image: {
            src: "https://images.unsplash.com/photo-1582562124811-c09040d0a901?q=80&w=800&auto=format&fit=crop",
            alt: "Students practicing emotional intelligence and personal development",
        },
        features: [
            "Emotional intelligence and self-awareness development",
            "Financial literacy and money management skills",
            "Communication and interpersonal relationship skills",
            "Time management and personal organization",
        ],
    },
    grammarSchoolSection: {
        title: "Practical Life Skills Mastery",
        image: {
            src: "https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?q=80&w=800&auto=format&fit=crop",
            alt: "Students learning cooking and practical home management skills"
        },
        heading: "Real-World Application & Independence",
        description: "Our practical skills programme prepares students for independent living through hands-on learning experiences. From cooking and home management to digital citizenship and career preparation, students gain confidence in essential life skills they'll use every day.",
        features: [
            "Home management and practical living skills",
            "Digital citizenship and online safety",
            "Career exploration and workplace preparation",
            "Health, wellness, and self-care practices",
            "Problem-solving and critical thinking skills"
        ],
        highlight: {
            text: "✨ Life Ready: Building confidence for independent, successful adult living"
        }
    },
    gcsePathwayData: {
        title: "Life Skills Development Pathway",
        steps: [
            {
                icon: Target,
                age: '8-11 years',
                title: 'Foundation Skills',
                skills: ['Basic money concepts', 'Simple cooking', 'Personal hygiene', 'Friendship skills']
            },
            {
                icon: Target,
                age: '12-14 years',
                title: 'Developing Independence',
                skills: ['Budgeting basics', 'Time management', 'Online safety', 'Conflict resolution']
            },
            {
                icon: Target,
                age: '15-16 years',
                title: 'Independence & Responsibility',
                skills: ['Financial planning', 'Career exploration', 'Mental health awareness', 'Personal responsibility']
            }
        ]
    },
    educationalJourneySection: {
        title: "Continue Your Child's Educational Journey",
        description: "Discover our comprehensive educational programmes designed to support your child through every stage of their learning journey.",
        programmes: [
            {
                id: "primary-school",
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
                id: "lower-secondary",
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
                id: "upper-secondary",
                title: "Upper Secondary",
                subtitle: "Key Stage 4, Years 10-11",
                description: "GCSE excellence and preparation for sixth form or further education.",
                icon: Star,
                colors: {
                    gradient: "bg-gradient-to-br from-purple-50 to-violet-50",
                    iconBg: "bg-purple-600",
                    border: "border-purple-100 hover:border-purple-200",
                    text: "text-purple-600"
                },
                route: "/upper-secondary"
            }
        ]
    },
}