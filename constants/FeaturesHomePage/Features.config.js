import { GraduationCap, Book, Users, Globe, Clock, LineChart, Award, Zap, Shield } from "lucide-react"


export const FeaturesData = {
    title: "Why Choose Right Steps?",
    description: 'Our revolutionary platform combines cutting-edge AI, world-class educators, and innovative learning science to deliver an unparalleled educational experience.',
    videoDescription: 'Discover how our AI-powered platform transforms education for millions of learners worldwide',
    lables: [
        {
            icon: <Shield className="h-4 w-4 text-green-500" />,
            text: '99.9% Uptime Guaranteed',
        },
        {
            icon: <Users className="h-4 w-4 text-blue-500" />,
            text: '2M+ Active Learners',
        },
        {
            icon: <Award className="h-4 w-4 text-yellow-500" />,
            text: 'Industry Recognition',
        }
    ],
    features: [
        {
            title: "AI-Powered Learning Paths",
            description: "Our advanced AI analyzes your learning style, pace, and goals to create a completely personalized curriculum.",
            icon: <GraduationCap className="h-7 w-7 text-brightpath-600" />,
            delay: 100,
            gradient: "bg-gradient-to-br from-purple-500 to-purple-700",
            stats: "98%",
            highlight: "Adaptive algorithms adjust difficulty in real-time"
        },
        {
            title: "Interactive Lessons",
            description: "Experience learning through gamified challenges and AI-powered tutoring sessions that make concepts intuitive.",
            icon: <Book className="h-7 w-7 text-brightpath-600" />,
            delay: 200,
            gradient: "bg-gradient-to-br from-blue-500 to-blue-700",
            stats: "5M+",
            highlight: "Interactive elements boost retention by 400%"
        },
        {
            title: "Expert Instructors",
            description: "Learn from qualified educators with years of experience who bring expertise directly to your screen.",
            icon: <Users className="h-7 w-7 text-brightpath-600" />,
            delay: 300,
            gradient: "bg-gradient-to-br from-green-500 to-green-700",
            stats: "500+",
            highlight: "Average 15+ years of teaching experience"
        },
        {
            title: "Global Accessibility",
            description: "Seamlessly learn across all devices with offline capabilities and accessibility features for everyone.",
            icon: <Globe className="h-7 w-7 text-brightpath-600" />,
            delay: 400,
            gradient: "bg-gradient-to-br from-teal-500 to-teal-700",
            stats: "24/7",
            highlight: "Works in 95+ countries and 40+ languages"
        },
        {
            title: "Self-Paced Learning",
            description: "Master subjects at your own pace with bite-sized lessons and intelligent scheduling that fits your lifestyle.",
            icon: <Clock className="h-7 w-7 text-brightpath-600" />,
            delay: 500,
            gradient: "bg-gradient-to-br from-orange-500 to-orange-700",
            stats: "15min",
            highlight: "Micro-lessons for busy schedules"
        },
        {
            title: "Progress Tracking",
            description: "Gain insights into your learning journey with predictive analytics and personalized recommendations.",
            icon: <LineChart className="h-7 w-7 text-brightpath-600" />,
            delay: 600,
            gradient: "bg-gradient-to-br from-indigo-500 to-indigo-700",
            stats: "Real-time",
            highlight: "Predictive performance modeling"
        },
        {
            title: "Achievement System",
            description: "Earn verified certificates, compete in leaderboards, and unlock exclusive content as you progress.",
            icon: <Award className="h-7 w-7 text-brightpath-600" />,
            delay: 700,
            gradient: "bg-gradient-to-br from-yellow-500 to-yellow-700",
            stats: "10K+",
            highlight: "Industry-recognized certifications"
        },
        {
            title: "Future-Ready Content",
            description: "Access cutting-edge content covering emerging technologies and essential skills for tomorrow's world.",
            icon: <Zap className="h-7 w-7 text-brightpath-600" />,
            delay: 800,
            gradient: "bg-gradient-to-br from-pink-500 to-pink-700",
            stats: "Weekly",
            highlight: "Content updated with latest industry trends"
        }
    ],
}