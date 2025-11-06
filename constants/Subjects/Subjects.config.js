import { Book, Calculator, Globe, Code, Beaker, BarChart } from "lucide-react";

export const SubjectsData = {
  miniHeading: "Core Subjects",
  title: "Comprehensive Subject Areas",
  description:
    "Explore our wide range of subjects designed to provide a well-rounded education and develop critical skills for success.",

  subjects: [
    {
      id: "cme1english0000ujtifdiuvx1w",
      title: "English Language & Literature",
      shortDescription:
        "Develop strong communication skills through reading, writing, and critical analysis of literature.",
      description:
        "Master reading, writing, speaking, and critical thinking skills through comprehensive English language and literature studies. Develop creativity, communication, and analytical abilities for lifelong success.",
      slug: "language-arts",
      icon: <Book className="h-6 w-6 text-purple-600" />,
      color: "bg-purple-600",
      iconBackground: "bg-purple-100",
      delay: 100,
      stats: [
        { label: "Students Enrolled", value: "18,000+" },
        { label: "Improvement Rate", value: "95%" },
        { label: "Average Study Time", value: "5 hrs/week" },
        { label: "Confidence Rate", value: "88%" },
      ],
      isActive: true,
      createdAt: "2025-08-07T15:10:40.428Z",
      updatedAt: "2025-08-07T15:10:40.428Z",
      curriculumTopicsCount: 3,
      curriculumTopics: [
        {
          id: "cme2english001ujhxqoffs9sk",
          title: "Reading Comprehension",
          keyStage: "Key Stage 1-4",
          duration: "36 weeks",
        },
        {
          id: "cme2english002ujhxqoffs9sk",
          title: "Creative Writing",
          keyStage: "Key Stage 1-4",
          duration: "36 weeks",
        },
        {
          id: "cme2english003ujhxqoffs9sk",
          title: "Grammar & Language",
          keyStage: "Key Stage 1-4",
          duration: "36 weeks",
        },
      ],
    },
    {
      id: "cme1math0000ujtifdiuvx1w",
      title: "Mathematics",
      shortDescription:
        "Build essential mathematical skills from basic arithmetic to advanced calculus and statistics.",
      description:
        "Comprehensive mathematics curriculum covering algebra, geometry, and calculus for all key stages. Develop strong quantitative reasoning and problem-solving skills through structured learning.",
      slug: "mathematics",
      icon: <Calculator className="h-6 w-6 text-red-600" />,
      color: "bg-red-600",
      iconBackground: "bg-red-100",
      delay: 200,
      stats: [
        { label: "Students Enrolled", value: "25,000+" },
        { label: "Improvement Rate", value: "85%" },
        { label: "Average Study Time", value: "6 hrs/week" },
        { label: "Confidence Rate", value: "92%" },
      ],
      isActive: true,
      createdAt: "2025-08-07T15:10:40.428Z",
      updatedAt: "2025-08-07T15:10:40.428Z",
      curriculumTopicsCount: 4,
      curriculumTopics: [
        {
          id: "cme2math001ujhxqoffs9sk",
          title: "Linear Algebra Fundamentals",
          keyStage: "Key Stage 4",
          duration: "6 weeks",
        },
        {
          id: "cme2math002ujhxqoffs9sk",
          title: "Algebra",
          keyStage: "Key Stage 3",
          duration: "12 weeks",
        },
        {
          id: "cme2math003ujhxqoffs9sk",
          title: "Geometry",
          keyStage: "Key Stage 3",
          duration: "10 weeks",
        },
        {
          id: "cme2math004ujhxqoffs9sk",
          title: "Statistics & Probability",
          keyStage: "Key Stage 4",
          duration: "8 weeks",
        },
      ],
    },
    {
      id: "cme1science0000ujtifdiuvx1w",
      title: "Science (Biology, Chemistry, Physics)",
      shortDescription:
        "Explore the natural world through comprehensive study of biology, chemistry, and physics.",
      description:
        "Explore biology, chemistry, physics, and environmental science through hands-on experiments and discovery. Develop scientific thinking skills and understand the natural world around us.",
      slug: "science",
      icon: <Beaker className="h-6 w-6 text-green-600" />,
      color: "bg-green-600",
      iconBackground: "bg-green-100",
      delay: 300,
      stats: [
        { label: "Students Enrolled", value: "18,000+" },
        { label: "Improvement Rate", value: "88%" },
        { label: "Average Study Time", value: "7 hrs/week" },
        { label: "Confidence Rate", value: "85%" },
      ],
      isActive: true,
      createdAt: "2025-08-07T15:10:40.428Z",
      updatedAt: "2025-08-07T15:10:40.428Z",
      curriculumTopicsCount: 3,
      curriculumTopics: [
        {
          id: "cme2science001ujhxqoffs9sk",
          title: "Biology",
          keyStage: "Key Stage 2-4",
          duration: "12 weeks",
        },
        {
          id: "cme2science002ujhxqoffs9sk",
          title: "Chemistry",
          keyStage: "Key Stage 3-4",
          duration: "12 weeks",
        },
        {
          id: "cme2science003ujhxqoffs9sk",
          title: "Physics",
          keyStage: "Key Stage 3-4",
          duration: "12 weeks",
        },
      ],
    },
    {
      id: "cme1history0000ujtifdiuvx1w",
      title: "History",
      shortDescription:
        "Understand the past to make sense of the present through engaging historical studies.",
      description:
        "Journey through time from ancient civilizations to modern day. Learn about the people, events, and forces that have shaped our world.",
      slug: "history",
      icon: <Globe className="h-6 w-6 text-amber-600" />,
      color: "bg-amber-600",
      iconBackground: "bg-amber-100",
      delay: 400,
      stats: [
        { label: "Students Enrolled", value: "12,500+" },
        { label: "Improvement Rate", value: "92%" },
        { label: "Average Study Time", value: "5 hrs/week" },
        { label: "Confidence Rate", value: "90%" },
      ],
      isActive: true,
      createdAt: "2025-08-07T15:10:40.428Z",
      updatedAt: "2025-08-07T15:10:40.428Z",
      curriculumTopicsCount: 2,
      curriculumTopics: [
        {
          id: "cme2history001ujhxqoffs9sk",
          title: "Ancient Civilizations",
          keyStage: "Key Stage 2-3",
          duration: "12 weeks",
        },
        {
          id: "cme2history002ujhxqoffs9sk",
          title: "British History",
          keyStage: "Key Stage 2-4",
          duration: "14 weeks",
        },
      ],
    },
    {
      id: "cme1geography0000ujtifdiuvx1w",
      title: "Geography",
      shortDescription:
        "Study the Earth's landscapes, environments, and the relationships between people and places.",
      description:
        "Discover the Earth's landscapes, environments, and the fascinating relationships between people and places. Develop spatial awareness and understanding of our interconnected world.",
      slug: "geography",
      icon: <Globe className="h-6 w-6 text-blue-600" />,
      color: "bg-blue-600",
      iconBackground: "bg-blue-100",
      delay: 500,
      stats: [
        { label: "Students Enrolled", value: "14,200+" },
        { label: "Improvement Rate", value: "87%" },
        { label: "Average Study Time", value: "4 hrs/week" },
        { label: "Confidence Rate", value: "90%" },
      ],
      isActive: true,
      createdAt: "2025-08-07T15:10:40.428Z",
      updatedAt: "2025-08-07T15:10:40.428Z",
      curriculumTopicsCount: 2,
      curriculumTopics: [
        {
          id: "cme2geo001ujhxqoffs9sk",
          title: "Physical Geography",
          keyStage: "Key Stage 2-4",
          duration: "12 weeks",
        },
        {
          id: "cme2geo002ujhxqoffs9sk",
          title: "Human Geography",
          keyStage: "Key Stage 2-4",
          duration: "12 weeks",
        },
      ],
    },
    {
      id: "cme1computing0000ujtifdiuvx1w",
      title: "Computing",
      shortDescription:
        "Master digital literacy and computational thinking for the modern world.",
      description:
        "Master essential digital skills and computational thinking for the modern world. Develop confidence with technology and learn to navigate the digital landscape safely.",
      slug: "computing",
      icon: <Code className="h-6 w-6 text-cyan-600" />,
      color: "bg-cyan-600",
      iconBackground: "bg-cyan-100",
      delay: 700,
      stats: [
        { label: "Students Enrolled", value: "16,700+" },
        { label: "Improvement Rate", value: "93%" },
        { label: "Average Study Time", value: "3 hrs/week" },
        { label: "Confidence Rate", value: "89%" },
      ],
      isActive: true,
      createdAt: "2025-08-07T15:10:40.428Z",
      updatedAt: "2025-08-07T15:10:40.428Z",
      curriculumTopicsCount: 3,
      curriculumTopics: [
        {
          id: "cme2comp001ujhxqoffs9sk",
          title: "Digital Literacy",
          keyStage: "Key Stage 1-3",
          duration: "8 weeks",
        },
        {
          id: "cme2comp002ujhxqoffs9sk",
          title: "Online Safety",
          keyStage: "Key Stage 1-4",
          duration: "6 weeks",
        },
        {
          id: "cme2comp003ujhxqoffs9sk",
          title: "Computational Thinking",
          keyStage: "Key Stage 2-4",
          duration: "10 weeks",
        },
      ],
    },
    {
      id: "cme1business0000ujtifdiuvx1w",
      title: "Business and Economics",
      shortDescription:
        "Understand how businesses operate and economic principles that shape our world.",
      description:
        "Understand how businesses operate and economic principles that shape our world. Develop financial literacy and entrepreneurial thinking for future success.",
      slug: "business-economics",
      icon: <Calculator className="h-6 w-6 text-violet-600" />,
      color: "bg-violet-600",
      iconBackground: "bg-violet-100",
      delay: 800,
      stats: [
        { label: "Students Enrolled", value: "9,800+" },
        { label: "Business Concepts", value: "50+" },
        { label: "Average Study Time", value: "4 hrs/week" },
        { label: "Financial Literacy", value: "94%" },
      ],
      isActive: true,
      createdAt: "2025-08-07T15:10:40.428Z",
      updatedAt: "2025-08-07T15:10:40.428Z",
      curriculumTopicsCount: 6,
      curriculumTopics: [
        {
          id: "cme2business001ujhxqoffs9sk",
          title: "Business Fundamentals",
          keyStage: "Key Stage 3-4",
          duration: "12 weeks",
        },
        {
          id: "cme2business002ujhxqoffs9sk",
          title: "Economics Principles",
          keyStage: "Key Stage 3-4",
          duration: "14 weeks",
        },
        {
          id: "cme2business003ujhxqoffs9sk",
          title: "Personal Finance",
          keyStage: "Key Stage 2-4",
          duration: "10 weeks",
        },
        {
          id: "cme2business004ujhxqoffs9sk",
          title: "Data Analysis",
          keyStage: "Key Stage 3-4",
          duration: "8 weeks",
        },
        {
          id: "cme2business005ujhxqoffs9sk",
          title: "Global Economics",
          keyStage: "Key Stage 4",
          duration: "10 weeks",
        },
        {
          id: "cme2business006ujhxqoffs9sk",
          title: "Business Ethics",
          keyStage: "Key Stage 4",
          duration: "6 weeks",
        },
      ],
    },
    {
      id: "cme1statistics0000ujtifdiuvx1w",
      title: "Statistics",
      shortDescription:
        "Learn to collect, analyze, and interpret data to make informed decisions.",
      description:
        "Learn to collect, analyze, and interpret data to make informed decisions.",
      slug: "statistics",
      icon: <BarChart className="h-6 w-6 text-rose-600" />,
      color: "bg-rose-600",
      iconBackground: "bg-rose-100",
      delay: 900,
      stats: [
        { label: "Students Enrolled", value: "8,500+" },
        { label: "Data Projects", value: "100+" },
        { label: "Average Study Time", value: "5 hrs/week" },
        { label: "Analysis Skills", value: "91%" },
      ],
      isActive: true,
      createdAt: "2025-08-07T15:10:40.428Z",
      updatedAt: "2025-08-07T15:10:40.428Z",
      curriculumTopicsCount: 4,
      curriculumTopics: [
        {
          id: "cme2stats001ujhxqoffs9sk",
          title: "Descriptive Statistics",
          keyStage: "Key Stage 3-4",
          duration: "8 weeks",
        },
        {
          id: "cme2stats002ujhxqoffs9sk",
          title: "Probability Theory",
          keyStage: "Key Stage 3-4",
          duration: "10 weeks",
        },
        {
          id: "cme2stats003ujhxqoffs9sk",
          title: "Statistical Inference",
          keyStage: "Key Stage 4",
          duration: "12 weeks",
        },
        {
          id: "cme2stats004ujhxqoffs9sk",
          title: "Data Visualization",
          keyStage: "Key Stage 3-4",
          duration: "6 weeks",
        },
      ],
    },
    {
      id: "cme1compsci0000ujtifdiuvx1w",
      title: "Computer Science",
      shortDescription:
        "Develop programming skills and understand computational concepts for the digital age.",
      description:
        "Develop programming skills and understand computational concepts for the digital age.",
      slug: "computer-science",
      icon: <Code className="h-6 w-6 text-slate-600" />,
      color: "bg-slate-600",
      iconBackground: "bg-slate-100",
      delay: 1000,
      stats: [
        { label: "Students Enrolled", value: "11,200+" },
        { label: "Programming Languages", value: "8+" },
        { label: "Average Study Time", value: "8 hrs/week" },
        { label: "Project Completion", value: "87%" },
      ],
      isActive: true,
      createdAt: "2025-08-07T15:10:40.428Z",
      updatedAt: "2025-08-07T15:10:40.428Z",
      curriculumTopicsCount: 5,
      curriculumTopics: [
        {
          id: "cme2compsci001ujhxqoffs9sk",
          title: "Programming Fundamentals",
          keyStage: "Key Stage 3-4",
          duration: "16 weeks",
        },
        {
          id: "cme2compsci002ujhxqoffs9sk",
          title: "Data Structures",
          keyStage: "Key Stage 4",
          duration: "12 weeks",
        },
        {
          id: "cme2compsci003ujhxqoffs9sk",
          title: "Algorithms",
          keyStage: "Key Stage 4",
          duration: "14 weeks",
        },
        {
          id: "cme2compsci004ujhxqoffs9sk",
          title: "Software Development",
          keyStage: "Key Stage 4",
          duration: "18 weeks",
        },
        {
          id: "cme2compsci005ujhxqoffs9sk",
          title: "Computer Systems",
          keyStage: "Key Stage 3-4",
          duration: "10 weeks",
        },
      ],
    },
    {
      id: "cme1religious0000ujtifdiuvx1w",
      title: "Religious Studies",
      shortDescription:
        "Explore different world religions, beliefs, and ethical frameworks.",
      description:
        "Explore different world religions, beliefs, and ethical frameworks.",
      slug: "religious-studies",
      icon: <Book className="h-6 w-6 text-teal-600" />,
      color: "bg-teal-600",
      iconBackground: "bg-teal-100",
      delay: 1100,
      stats: [
        { label: "Students Enrolled", value: "7,800+" },
        { label: "World Religions", value: "12+" },
        { label: "Average Study Time", value: "3 hrs/week" },
        { label: "Cultural Understanding", value: "96%" },
      ],
      isActive: true,
      createdAt: "2025-08-07T15:10:40.428Z",
      updatedAt: "2025-08-07T15:10:40.428Z",
      curriculumTopicsCount: 4,
      curriculumTopics: [
        {
          id: "cme2religious001ujhxqoffs9sk",
          title: "World Religions",
          keyStage: "Key Stage 2-4",
          duration: "16 weeks",
        },
        {
          id: "cme2religious002ujhxqoffs9sk",
          title: "Ethics & Philosophy",
          keyStage: "Key Stage 3-4",
          duration: "12 weeks",
        },
        {
          id: "cme2religious003ujhxqoffs9sk",
          title: "Religious Texts",
          keyStage: "Key Stage 3-4",
          duration: "14 weeks",
        },
        {
          id: "cme2religious004ujhxqoffs9sk",
          title: "Contemporary Issues",
          keyStage: "Key Stage 4",
          duration: "8 weeks",
        },
      ],
    },
  ],

  routes: [
    {
      id: "cme1english0000ujtifdiuvx1w",
      title: "English Language & Literature",
      shortDescription:
        "Develop strong communication skills through reading, writing, and critical analysis of literature.",
      description:
        "Master reading, writing, speaking, and critical thinking skills through comprehensive English language and literature studies. Develop creativity, communication, and analytical abilities for lifelong success.",
      slug: "language-arts",
      icon: <Book className="h-6 w-6 text-purple-600" />,
      color: "bg-purple-600",
      iconBackground: "bg-purple-100",
      delay: 100,
      stats: [
        { label: "Students Enrolled", value: "18,000+" },
        { label: "Improvement Rate", value: "95%" },
        { label: "Average Study Time", value: "5 hrs/week" },
        { label: "Confidence Rate", value: "88%" },
      ],
      isActive: true,
      createdAt: "2025-08-07T15:10:40.428Z",
      updatedAt: "2025-08-07T15:10:40.428Z",
      curriculum: {
        title: "English Language & Literature Curriculum",
        subtitle:
          "Our comprehensive English curriculum develops essential literacy skills, creative expression, and critical thinking through engaging literature study and language mastery.",
        description:
          "Join thousands of students developing exceptional reading, writing, and communication skills through our comprehensive English curriculum.",
        curriculumTopics: [
          {
            title: "Reading Comprehension",
            description: "Develop critical reading skills across various text types",
            duration: "36 weeks",
            level: "KS1-KS4",
            topics: ["Fiction Analysis", "Non-fiction Texts", "Poetry Interpretation", "Media Literacy", "Critical Thinking", "Reading Strategies"]
          },
          {
            title: "Creative Writing",
            description: "Express ideas through narrative, descriptive, and imaginative writing",
            duration: "36 weeks",
            level: "KS1-KS4",
            topics: ["Story Writing", "Character Development", "Poetry Creation", "Descriptive Writing", "Script Writing", "Personal Narratives"]
          },
          {
            title: "Grammar & Language",
            description: "Master English grammar, punctuation, and language conventions",
            duration: "36 weeks",
            level: "KS1-KS4",
            topics: ["Parts of Speech", "Sentence Structure", "Punctuation", "Spelling Patterns", "Vocabulary Building", "Language Rules"]
          },
          {
            title: "Literature Study",
            description: "Explore classic and contemporary works of literature",
            duration: "36 weeks",
            level: "KS3-KS4",
            topics: ["Shakespeare", "Classic Novels", "Modern Fiction", "World Literature", "Literary Devices", "Thematic Analysis"]
          },
          {
            title: "Speaking & Listening",
            description: "Develop confident oral communication and active listening skills",
            duration: "36 weeks",
            level: "KS1-KS4",
            topics: ["Presentation Skills", "Debate & Discussion", "Drama & Performance", "Interview Skills", "Listening Comprehension", "Verbal Communication"]
          },
          {
            title: "Media & Digital Literacy",
            description: "Understand and create content across digital platforms",
            duration: "12 weeks",
            level: "KS3-KS4",
            topics: ["Digital Writing", "Media Analysis", "Research Skills", "Online Safety", "Multimedia Creation", "Information Evaluation"]
          }
        ]
      },
    },
    {
      id: "cme1math0000ujtifdiuvx1w",
      title: "Mathematics",
      shortDescription:
        "Build essential mathematical skills from basic arithmetic to advanced calculus and statistics.",
      description:
        "Comprehensive mathematics curriculum covering algebra, geometry, and calculus for all key stages. Develop strong quantitative reasoning and problem-solving skills through structured learning.",
      slug: "mathematics",
      icon: <Calculator className="h-6 w-6 text-red-600" />,
      color: "bg-red-600",
      iconBackground: "bg-red-100",
      delay: 200,
      stats: [
        { label: "Students Enrolled", value: "25,000+" },
        { label: "Improvement Rate", value: "85%" },
        { label: "Average Study Time", value: "6 hrs/week" },
        { label: "Confidence Rate", value: "92%" },
      ],
      isActive: true,
      createdAt: "2025-08-07T15:10:40.428Z",
      updatedAt: "2025-08-07T15:10:40.428Z",
      curriculum: {
        title: "Mathematics Curriculum",
        subtitle:
          "Our mathematics curriculum builds strong foundations and develops advanced problem-solving skills through structured learning.",
        description:
          "Join thousands of students building strong mathematical foundations and developing problem-solving skills for academic and career success.",
        curriculumTopics: [
          {
            title: "Number & Operations",
            description: "Master arithmetic, fractions, decimals, and number theory",
            duration: "8 weeks",
            level: "Foundation",
            topics: ["Basic Operations", "Fractions", "Decimals", "Percentages"]
          },
          {
            title: "Algebra",
            description: "Learn variables, equations, and algebraic thinking",
            duration: "12 weeks",
            level: "Intermediate",
            topics: ["Linear Equations", "Quadratic Functions", "Systems of Equations", "Polynomials"]
          },
          {
            title: "Geometry",
            description: "Explore shapes, angles, and spatial relationships",
            duration: "10 weeks",
            level: "Intermediate",
            topics: ["2D Shapes", "3D Solids", "Angles", "Area & Volume"]
          },
          {
            title: "Statistics & Probability",
            description: "Analyze data and understand probability concepts",
            duration: "8 weeks",
            level: "Advanced",
            topics: ["Data Analysis", "Probability", "Statistical Inference", "Distributions"]
          },
          {
            title: "Calculus",
            description: "Introduction to limits, derivatives, and integrals",
            duration: "14 weeks",
            level: "Advanced",
            topics: ["Limits", "Derivatives", "Integrals", "Applications"]
          },
          {
            title: "Problem Solving",
            description: "Develop mathematical reasoning and problem-solving strategies",
            duration: "6 weeks",
            level: "All Levels",
            topics: ["Logic", "Patterns", "Mathematical Proof", "Critical Thinking"]
          }
        ]
      },
    },
    {
      id: "cme1science0000ujtifdiuvx1w",
      title: "Science",
      shortDescription:
        "Explore the natural world through comprehensive study of biology, chemistry, and physics.",
      description:
        "Explore biology, chemistry, physics, and environmental science through hands-on experiments and discovery. Develop scientific thinking skills and understand the natural world around us.",
      slug: "science",
      icon: <Beaker className="h-6 w-6 text-green-600" />,
      color: "bg-green-600",
      iconBackground: "bg-green-100",
      delay: 300,
      stats: [
        { label: "Students Enrolled", value: "18,000+" },
        { label: "Improvement Rate", value: "88%" },
        { label: "Average Study Time", value: "7 hrs/week" },
        { label: "Confidence Rate", value: "85%" },
      ],
      isActive: true,
      createdAt: "2025-08-07T15:10:40.428Z",
      updatedAt: "2025-08-07T15:10:40.428Z",
      curriculum: {
        title: "Science Curriculum",
        subtitle:
          "Our science curriculum combines theoretical knowledge with practical experiments to develop scientific literacy and critical thinking.",
        description:
          "Join thousands of students exploring the wonders of science through hands-on experiments and scientific discovery.",
        curriculumTopics: [
          {
            title: "Biology",
            description: "Explore living organisms and life processes",
            duration: "12 weeks",
            level: "KS2-KS4",
            topics: ["Cell Biology", "Genetics", "Evolution", "Ecology", "Human Biology", "Plant Science"]
          },
          {
            title: "Chemistry",
            description: "Understand matter, atoms, and chemical reactions",
            duration: "12 weeks",
            level: "KS3-KS4",
            topics: ["Atomic Structure", "Chemical Bonds", "Reactions", "Acids & Bases", "Organic Chemistry", "Periodic Table"]
          },
          {
            title: "Physics",
            description: "Discover the fundamental laws of the universe",
            duration: "12 weeks",
            level: "KS3-KS4",
            topics: ["Forces & Motion", "Energy", "Waves", "Electricity", "Magnetism", "Light & Sound"]
          },
          {
            title: "Environmental Science",
            description: "Study ecosystems and environmental sustainability",
            duration: "8 weeks",
            level: "KS2-KS4",
            topics: ["Climate Change", "Conservation", "Pollution", "Renewable Energy", "Biodiversity", "Sustainability"]
          },
          {
            title: "Laboratory Skills",
            description: "Master scientific methods and experimental techniques",
            duration: "6 weeks",
            level: "All Levels",
            topics: ["Safety Procedures", "Data Collection", "Measurement", "Analysis", "Report Writing", "Equipment Use"]
          },
          {
            title: "Scientific Method",
            description: "Learn how to think and investigate like a scientist",
            duration: "4 weeks",
            level: "KS2-KS4",
            topics: ["Hypothesis Formation", "Experimental Design", "Variables", "Data Analysis", "Conclusions", "Peer Review"]
          }
        ]
      },
    },
    {
      id: "cme1history0000ujtifdiuvx1w",
      title: "History",
      shortDescription:
        "Understand the past to make sense of the present through engaging historical studies.",
      description:
        "Journey through time from ancient civilizations to modern day. Learn about the people, events, and forces that have shaped our world.",
      slug: "history",
      icon: <Globe className="h-6 w-6 text-amber-600" />,
      color: "bg-amber-600",
      iconBackground: "bg-amber-100",
      delay: 400,
      stats: [
        { label: "Students Enrolled", value: "12,500+" },
        { label: "Improvement Rate", value: "92%" },
        { label: "Average Study Time", value: "5 hrs/week" },
        { label: "Confidence Rate", value: "90%" },
      ],
      isActive: true,
      createdAt: "2025-08-07T15:10:40.428Z",
      updatedAt: "2025-08-07T15:10:40.428Z",
      curriculum: {
        title: "Comprehensive History Curriculum",
        subtitle:
          "Our history curriculum develops chronological understanding and critical analysis of the past to understand the present and shape the future.",
        description:
          "Join thousands of students exploring the fascinating stories of the past and discovering how history shapes our world today.",
        curriculumTopics: [
          {
            title: "Ancient Civilizations",
            description: "Explore the rise and fall of great ancient civilizations",
            duration: "12 weeks",
            level: "KS2-KS3",
            topics: ["Mesopotamia", "Ancient Egypt", "Ancient Greece", "Roman Empire", "Maya & Aztec"]
          },
          {
            title: "Medieval History",
            description: "Journey through the Middle Ages and feudal societies",
            duration: "10 weeks",
            level: "KS3",
            topics: ["Feudalism", "Crusades", "Black Death", "Medieval Life", "Renaissance Beginning"]
          },
          {
            title: "British History",
            description: "Discover the story of Britain from prehistoric times to modern day",
            duration: "14 weeks",
            level: "KS2-KS4",
            topics: ["Stone Age Britain", "Roman Britain", "Anglo-Saxons", "Norman Conquest", "Tudors & Stuarts", "Industrial Revolution"]
          },
          {
            title: "World Wars",
            description: "Study the causes, events, and consequences of the World Wars",
            duration: "12 weeks",
            level: "KS3-KS4",
            topics: ["WWI Causes", "Trench Warfare", "WWII & Holocaust", "Home Front", "Post-War Impact"]
          },
          {
            title: "Modern History",
            description: "Examine 20th and 21st century global developments",
            duration: "10 weeks",
            level: "KS4",
            topics: ["Cold War", "Decolonization", "Civil Rights", "Globalization", "Digital Age"]
          },
          {
            title: "Local History",
            description: "Investigate the history of your local area and community",
            duration: "8 weeks",
            level: "All Levels",
            topics: ["Local Archives", "Community Stories", "Historical Maps", "Family History", "Heritage Sites"]
          }
        ]
      },
    },
    {
      id: "cme1geography0000ujtifdiuvx1w",
      title: "Geography",
      shortDescription:
        "Study the Earth's landscapes, environments, and the relationships between people and places.",
      description:
        "Discover the Earth's landscapes, environments, and the fascinating relationships between people and places. Develop spatial awareness and understanding of our interconnected world.",
      slug: "geography",
      icon: <Globe className="h-6 w-6 text-blue-600" />,
      color: "bg-blue-600",
      iconBackground: "bg-blue-100",
      delay: 500,
      stats: [
        { label: "Students Enrolled", value: "14,200+" },
        { label: "Improvement Rate", value: "87%" },
        { label: "Average Study Time", value: "4 hrs/week" },
        { label: "Confidence Rate", value: "90%" },
      ],
      isActive: true,
      createdAt: "2025-08-07T15:10:40.428Z",
      updatedAt: "2025-08-07T15:10:40.428Z",
      curriculum: {
        title: "Comprehensive Geography Curriculum",
        subtitle:
          "Our geography curriculum develops spatial thinking and environmental awareness through the study of physical and human geography.",
        description:
          "Join thousands of students discovering the fascinating connections between people, places, and environments across our planet.",
        curriculumTopics: [
          {
            title: "Physical Geography",
            description: "Study Earth's natural features and processes",
            duration: "12 weeks",
            level: "KS2-KS4",
            topics: ["Landforms", "Weather & Climate", "Rivers & Coasts", "Ecosystems", "Natural Disasters", "Rock Formation"]
          },
          {
            title: "Human Geography",
            description: "Explore how people interact with their environment",
            duration: "12 weeks",
            level: "KS2-KS4",
            topics: ["Population", "Urbanization", "Migration", "Economic Activity", "Development", "Cultural Geography"]
          },
          {
            title: "World Geography",
            description: "Discover countries, continents, and cultures worldwide",
            duration: "14 weeks",
            level: "KS1-KS3",
            topics: ["Continents & Oceans", "World Capitals", "Climate Zones", "Major Rivers", "Mountain Ranges", "Country Studies"]
          },
          {
            title: "Environmental Geography",
            description: "Understand environmental challenges and sustainability",
            duration: "10 weeks",
            level: "KS3-KS4",
            topics: ["Climate Change", "Conservation", "Renewable Energy", "Pollution", "Sustainable Development", "Biodiversity"]
          },
          {
            title: "UK Geography",
            description: "Explore the geography of the United Kingdom",
            duration: "8 weeks",
            level: "KS1-KS3",
            topics: ["UK Regions", "Cities & Towns", "National Parks", "Industries", "Transport Networks", "Local Geography"]
          },
          {
            title: "Geographical Skills",
            description: "Develop map reading and fieldwork techniques",
            duration: "10 weeks",
            level: "All Levels",
            topics: ["Map Skills", "Grid References", "Scale & Direction", "Fieldwork Methods", "Data Collection", "GIS Technology"]
          }
        ],
      },
    },
    {
      id: "cme1computing0000ujtifdiuvx1w",
      title: "Computing",
      shortDescription:
        "Master digital literacy and computational thinking for the modern world.",
      description:
        "Master essential digital skills and computational thinking for the modern world. Develop confidence with technology and learn to navigate the digital landscape safely.",
      slug: "computing",
      icon: <Code className="h-6 w-6 text-cyan-600" />,
      color: "bg-cyan-600",
      iconBackground: "bg-cyan-100",
      delay: 700,
      stats: [
        { label: "Students Enrolled", value: "16,700+" },
        { label: "Improvement Rate", value: "93%" },
        { label: "Average Study Time", value: "3 hrs/week" },
        { label: "Confidence Rate", value: "89%" },
      ],
      isActive: true,
      createdAt: "2025-08-07T15:10:40.428Z",
      updatedAt: "2025-08-07T15:10:40.428Z",
      curriculum: {
        title: "Computing & Digital Literacy Curriculum",
        subtitle:
          "Our computing curriculum builds essential digital skills and technological understanding for confident participation in the digital world.",
        description:
          "Join thousands of students developing essential digital literacy and computational thinking skills for success in the digital age.",
        curriculumTopics: [
          {
            title: "Digital Literacy",
            description: "Master essential computer skills and digital fluency",
            duration: "8 weeks",
            level: "KS1-KS3",
            topics: ["Computer Basics", "File Management", "Word Processing", "Presentations", "Spreadsheets", "Internet Browsing"]
          },
          {
            title: "Online Safety",
            description: "Learn to stay safe and secure in the digital world",
            duration: "6 weeks",
            level: "KS1-KS4",
            topics: ["Password Security", "Privacy Settings", "Cyberbullying", "Digital Footprint", "Phishing Awareness", "Safe Communication"]
          },
          {
            title: "Information Technology",
            description: "Understand how technology works and its applications",
            duration: "10 weeks",
            level: "KS2-KS4",
            topics: ["Hardware & Software", "Operating Systems", "Networks", "Cloud Computing", "Digital Storage", "Input/Output Devices"]
          },
          {
            title: "Digital Communication",
            description: "Explore modern communication tools and etiquette",
            duration: "6 weeks",
            level: "KS2-KS4",
            topics: ["Email Etiquette", "Video Conferencing", "Social Media", "Collaborative Tools", "Digital Citizenship", "Online Communities"]
          },
          {
            title: "Media Creation",
            description: "Create and edit digital content across various formats",
            duration: "12 weeks",
            level: "KS2-KS4",
            topics: ["Image Editing", "Video Production", "Audio Recording", "Graphic Design", "Animation", "Web Design Basics"]
          },
          {
            title: "Computational Thinking",
            description: "Develop problem-solving skills through logical thinking",
            duration: "10 weeks",
            level: "KS2-KS4",
            topics: ["Problem Decomposition", "Pattern Recognition", "Abstraction", "Algorithms", "Logic & Reasoning", "Debugging Skills"]
          }
        ]
      },
    },
    {
      "id": "cme1jaoto0000ujtifdiuvx1w",
      "title": "Business & Economics",
      "shortDescription": "Brief description",
      "description": "Understand how businesses operate and economic principles that shape our world. Develop financial literacy and entrepreneurial thinking for future success.",
      "slug": "business-economics",
      "icon": <Book className="h-6 w-6 text-violet-600" />,
      "color": "bg-violet-600",
      "iconBackground": "bg-violet-100",
      "isActive": true,
      "stats": [
        { label: "Students Enrolled", value: "9,800+" },
        { label: "Business Concepts", value: "50+" },
        { label: "Average Study Time", value: "4 hrs/week" },
        { label: "Financial Literacy", value: "94%" }
      ],
      "curriculum": {
        "title": "Business & Economics Curriculum",
        "subtitle": "Our business and economics curriculum develops practical skills and understanding of how economic systems and business principles work in the real world.",
        "description": "Join thousands of students developing essential business acumen and economic understanding for success in the modern world.",
        "curriculumTopics": [
          {
            title: "Business Fundamentals",
            description: "Learn the basics of how businesses operate and succeed",
            duration: "12 weeks",
            level: "KS3-KS4",
            topics: ["Business Planning", "Marketing", "Human Resources", "Operations", "Customer Service", "Entrepreneurship"]
          },
          {
            title: "Economics Principles",
            description: "Understand economic systems and how they affect daily life",
            duration: "14 weeks",
            level: "KS3-KS4",
            topics: ["Supply & Demand", "Market Economics", "Government Role", "International Trade", "Economic Growth", "Inflation"]
          },
          {
            title: "Personal Finance",
            description: "Develop essential money management and financial literacy skills",
            duration: "10 weeks",
            level: "KS2-KS4",
            topics: ["Budgeting", "Saving & Investing", "Banking", "Credit & Debt", "Insurance", "Financial Planning"]
          },
          {
            title: "Data Analysis",
            description: "Learn to interpret business data and economic statistics",
            duration: "8 weeks",
            level: "KS3-KS4",
            topics: ["Charts & Graphs", "Statistical Analysis", "Market Research", "Financial Reports", "Trend Analysis", "Data Presentation"]
          },
          {
            title: "Global Economics",
            description: "Explore international trade and global economic systems",
            duration: "10 weeks",
            level: "KS4",
            topics: ["International Trade", "Currency Exchange", "Global Markets", "Economic Development", "Trade Agreements", "Globalization"]
          },
          {
            title: "Business Ethics",
            description: "Understand ethical decision-making in business contexts",
            duration: "6 weeks",
            level: "KS4",
            topics: ["Corporate Responsibility", "Sustainable Business", "Fair Trade", "Workplace Ethics", "Consumer Rights", "Environmental Impact"]
          }
        ],
      }
    },
    {
      "id": "cme1jaoto0000ujtifdiuvx1w",
      "title": "Statistics",
      "shortDescription": "Statistics & Data Analysis",
      "description": "Learn to collect, analyze, and interpret data to make informed decisions. Develop critical thinking skills through statistical reasoning and data-driven insights.",
      "slug": "statistics",
      "icon": <BarChart className="h-6 w-6 text-rose-600" />,
      "color": "bg-rose-600",
      "iconBackground": "bg-rose-100",
      "isActive": true,
      "stats": [
        { label: "Students Enrolled", value: "11,300+", },
        { label: "Data Sets Analyzed", value: "500+", },
        { label: "Average Study Time", value: "4 hrs/week", },
        { label: "Statistical Literacy", value: "91%", }
      ],
      "curriculum": {
        "title": "Statistics & Data Analysis Curriculum",
        "subtitle": "Our statistics curriculum develops quantitative reasoning and analytical skills through hands-on data analysis and statistical thinking.",
        "description": "Join thousands of students developing essential data analysis skills and statistical reasoning for evidence-based decision making.",
        "curriculumTopics": [
          {
            title: "Descriptive Statistics",
            description: "Learn to summarize and describe data using measures and visualizations",
            duration: "10 weeks",
            level: "KS3-KS4",
            topics: ["Mean, Median, Mode", "Range & Variance", "Standard Deviation", "Quartiles", "Data Visualization", "Frequency Tables"]
          },
          {
            title: "Data Collection & Sampling",
            description: "Understand how to collect reliable and representative data",
            duration: "8 weeks",
            level: "KS3-KS4",
            topics: ["Survey Design", "Sampling Methods", "Bias & Error", "Primary vs Secondary Data", "Questionnaires", "Observational Studies"]
          },
          {
            title: "Probability Theory",
            description: "Explore the mathematics of chance and uncertainty",
            duration: "12 weeks",
            level: "KS3-KS4",
            topics: ["Basic Probability", "Conditional Probability", "Independent Events", "Tree Diagrams", "Combinations", "Expected Value"]
          },
          {
            title: "Statistical Graphs & Charts",
            description: "Create and interpret various types of statistical visualizations",
            duration: "8 weeks",
            level: "KS2-KS4",
            topics: ["Bar Charts", "Histograms", "Pie Charts", "Scatter Plots", "Box Plots", "Line Graphs"]
          },
          {
            title: "Hypothesis Testing",
            description: "Learn to test claims and make informed statistical decisions",
            duration: "10 weeks",
            level: "KS4",
            topics: ["Null Hypothesis", "Significance Testing", "P-values", "Confidence Intervals", "Type I & II Errors", "Statistical Power"]
          },
          {
            title: "Real-World Applications",
            description: "Apply statistical methods to solve practical problems",
            duration: "12 weeks",
            level: "KS3-KS4",
            topics: ["Sports Statistics", "Market Research", "Medical Studies", "Quality Control", "Social Sciences", "Business Analytics"]
          }
        ],
      }
    },
    {
      "id": "cme1jaoto0000ujtifdiuvx1w",
      "title": "Computer Science",
      "shortDescription": "Statistics & Data Analysis",
      "description": "Master programming, algorithms, and computational thinking to solve complex problems. Develop advanced technical skills in software engineering and computer systems.",
      "slug": "computer-science",
      "icon": <Code className="h-6 w-6 text-slate-600" />,
      "color": "bg-slate-600",
      "iconBackground": "bg-slate-100",
      "isActive": true,
      "stats": [
        { label: "Students Enrolled", value: "13,800+", },
        { label: "Programming Languages", value: "8+", },
        { label: "Average Study Time", value: "6 hrs/week", },
        { label: "Project Completion", value: "89%", }
      ],
      "curriculum": {
        "title": "Computer Science Curriculum",
        "subtitle": "Our computer science curriculum develops advanced programming skills and computational thinking for solving complex technical challenges.",
        "description": "Join thousands of students developing advanced programming skills and computational thinking for solving complex technical challenges.",
        "curriculumTopics": [
          {
            title: "Programming Fundamentals",
            description: "Master programming concepts with Python and JavaScript",
            duration: "14 weeks",
            level: "KS3-KS4",
            topics: ["Variables & Data Types", "Control Structures", "Functions", "Object-Oriented Programming", "Debugging", "Code Organization"]
          },
          {
            title: "Data Structures & Algorithms",
            description: "Learn efficient data organization and problem-solving techniques",
            duration: "16 weeks",
            level: "KS4",
            topics: ["Arrays & Lists", "Trees & Graphs", "Hash Tables", "Sorting Algorithms", "Search Algorithms", "Big O Notation"]
          },
          {
            title: "Database Systems",
            description: "Understand database design and management principles",
            duration: "10 weeks",
            level: "KS4",
            topics: ["Relational Databases", "SQL Programming", "Database Design", "Normalization", "Indexing", "Query Optimization"]
          },
          {
            title: "Software Engineering",
            description: "Learn professional software development practices",
            duration: "12 weeks",
            level: "KS4",
            topics: ["Version Control", "Testing", "Design Patterns", "Code Documentation", "Project Management", "Agile Development"]
          },
          {
            title: "Computer Systems",
            description: "Explore how computers work at the hardware and system level",
            duration: "10 weeks",
            level: "KS3-KS4",
            topics: ["Computer Architecture", "Operating Systems", "Memory Management", "CPU Processing", "Assembly Language", "System Performance"]
          },
          {
            title: "Advanced Programming",
            description: "Develop expertise in specialized programming domains",
            duration: "14 weeks",
            level: "KS4",
            topics: ["Web Development", "Mobile Apps", "Machine Learning", "Game Development", "API Development", "Cloud Computing"]
          }
        ],
      }
    },
    {
      "id": "cme1jaoto0000ujtifdiuvx1w",
      "title": "Religious Studies",
      "shortDescription": "Statistics & Data Analysis",
      "description": "Explore different world religions, beliefs, and ethical frameworks to develop understanding, tolerance, and critical thinking about fundamental life questions.",
      "slug": "religious-studies",
      "icon": <Code className="h-6 w-6 text-teal-600" />,
      "color": "bg-teal-600",
      "iconBackground": "bg-teal-100",
      "isActive": true,
      "stats": [
        { label: "Students Enrolled", value: "8,400+", },
        { label: "Religions Studied", value: "6+", },
        { label: "Average Study Time", value: "3 hrs/week", },
        { label: "Cultural Understanding", value: "96%", }
      ],
      "curriculum": {
        "title": "Religious Studies Curriculum",
        "subtitle": "Our religious studies curriculum promotes understanding of diverse beliefs and ethical frameworks while developing critical thinking about fundamental questions of meaning and purpose.",
        "description": "Join thousands of students developing understanding, tolerance, and critical thinking about diverse beliefs and ethical frameworks.",
        "curriculumTopics": [
          {
            title: "World Religions",
            description: "Explore major world religions and their beliefs and practices",
            duration: "14 weeks",
            level: "KS2-KS4",
            topics: ["Christianity", "Islam", "Judaism", "Hinduism", "Buddhism", "Sikhism"]
          },
          {
            title: "Ethics & Morality",
            description: "Examine ethical frameworks and moral decision-making",
            duration: "12 weeks",
            level: "KS3-KS4",
            topics: ["Right & Wrong", "Moral Dilemmas", "Ethical Theories", "Justice", "Human Rights", "Personal Values"]
          },
          {
            title: "Philosophy of Religion",
            description: "Investigate fundamental questions about existence and belief",
            duration: "10 weeks",
            level: "KS4",
            topics: ["Existence of God", "Purpose of Life", "Good & Evil", "Miracles", "Religious Experience", "Faith & Reason"]
          },
          {
            title: "Religious Texts",
            description: "Study sacred texts and their interpretations",
            duration: "10 weeks",
            level: "KS3-KS4",
            topics: ["Bible Studies", "Quran", "Torah", "Vedas", "Buddhist Scriptures", "Textual Analysis"]
          },
          {
            title: "Contemporary Issues",
            description: "Apply religious perspectives to modern ethical challenges",
            duration: "8 weeks",
            level: "KS4",
            topics: ["Medical Ethics", "Environmental Issues", "Social Justice", "War & Peace", "Gender & Equality", "Technology & Ethics"]
          },
          {
            title: "Spirituality & Wellbeing",
            description: "Explore concepts of spiritual development and mental health",
            duration: "6 weeks",
            level: "All Levels",
            topics: ["Meditation", "Prayer", "Mindfulness", "Community", "Service", "Personal Growth"]
          }
        ],
      }
    },
  ],
};
