import { BookOpen, Users, Globe, Award, Target, Heart } from "lucide-react"

export const AboutData = {
    storyDescription: "From a small idea to transform education, RightSteps has grown into a global platformthat empowers students worldwide to achieve their full potential through innovative, personalized learning experiences.",
    missionDescription: "At RightSteps, we believe that every student deserves access to world-class education that adapts to their unique learning style and pace. Our mission is to democratize quality education by leveraging technology to create personalized, engaging, and effective learning experiences.",
    missionShortDescription: "We're committed to supporting the UK curriculum while preparing students for a rapidly changing world, ensuring they develop not just academic knowledge but also critical thinking, creativity, and life skills.",
    ourStory: {
        title: "Our Journey",
        description: "From our humble beginnings to becoming a trusted educational platform, here are the key milestones that shaped RightSteps.",
        milestones: [
            {
                year: '2018',
                title: 'The Beginning',
                description: 'Founded with a vision to make quality education accessible to every child, regardless of their location or background.',
                icon: <BookOpen className="h-6 w-6" />
            },
            {
                year: '2019',
                title: 'First 1,000 Students',
                description: 'Reached our first milestone of 1,000 active students across the UK, proving our educational approach works.',
                icon: <Users className="h-6 w-6" />
            },
            {
                year: '2021',
                title: 'Global Expansion',
                description: 'Expanded internationally, bringing our UK curriculum to students worldwide with localized support.',
                icon: <Globe className="h-6 w-6" />
            },
            {
                year: '2023',
                title: 'Award Recognition',
                description: 'Received the Education Innovation Award for our adaptive learning technology and student success rates.',
                icon: <Award className="h-6 w-6" />
            }
        ],
    },
    ourValues: {
        title: "Our Values",
        description: "These core values guide everything we do and shape the way we approach education and innovation.",
        values: [
            {
                title: 'Accessibility',
                description: 'Education should be available to everyone, everywhere, at any time.',
                icon: <Globe className="h-6 w-6 text-brightpath-600" />
            },
            {
                title: 'Excellence',
                description: 'We strive for the highest quality in everything we do, from content to support.',
                icon: <Award className="h-6 w-6 text-brightpath-600" />
            },
            {
                title: 'Innovation',
                description: 'Constantly evolving our platform with the latest educational technology.',
                icon: <Target className="h-6 w-6 text-brightpath-600" />
            },
            {
                title: 'Community',
                description: 'Building a supportive learning community for students, parents, and educators.',
                icon: <Heart className="h-6 w-6 text-brightpath-600" />
            }
        ]
    },
    ourImpact: {
        title: "Our Impact Today",
        description: "Thanks to our dedicated team of educators, developers, and support staff, we continue to make a difference in students' lives every day.",
        impact: [
            {
                label: "50,000+",
                shortDescription: "Active Students Worldwide",
            },
            {
                label: "95%",
                shortDescription: "Student Success Rate",
            },
            {
                label: "300+",
                shortDescription: "Expert Educators",
            },
        ]
    }
}