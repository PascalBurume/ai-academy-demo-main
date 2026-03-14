// Mock data for courses
export type CourseCategory =
  | "Machine Learning"
  | "Deep Learning"
  | "Natural Language Processing"
  | "Computer Vision"
  | "Reinforcement Learning"
  | "Data Science"
  | "AI Ethics";

export type DifficultyLevel = "Beginner" | "Intermediate" | "Advanced";

export interface Mentor {
  id: string;
  name: string;
  image?: string;
  bio?: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
  category: CourseCategory;
  level: DifficultyLevel;
  duration: number; // in hours
  rating: number;
  reviews: number;
  mentor: Mentor;
  published: boolean;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
  enrollmentCount: number;
  popularity: number; // 1-100 score
}

export interface EnrolledCourse extends Course {
  progress: number; // 0-100 percentage
  enrolledAt: string;
  lastAccessed?: string;
}

export interface TeachingCourse extends Course {
  studentCount: number;
  averageProgress: number;
  activeStudents: number;
  completionRate: number;
}

export const mentors: Mentor[] = [
  {
    id: "mentor-1",
    name: "Dr. Sarah Chen",
    image: "",
    bio: "AI researcher with 10+ years of experience in machine learning and deep learning.",
  },
  {
    id: "mentor-2",
    name: "Prof. James Wilson",
    image: "",
    bio: "Computer Vision specialist and former lead researcher at Tech Vision AI.",
  },
  {
    id: "mentor-3",
    name: "Dr. Maria Rodriguez",
    image: "",
    bio: "NLP expert with experience at leading AI research labs.",
  },
  {
    id: "mentor-4",
    name: "Dr. Robert Zhang",
    image: "",
    bio: "Reinforcement Learning specialist with background in robotics.",
  },
  {
    id: "mentor-5",
    name: "Dr. Emily Johnson",
    image: "",
    bio: "AI Ethics researcher and advocate for responsible AI development.",
  },
];

export const allCourses: Course[] = [
  {
    id: "course-1",
    title: "Introduction to Machine Learning",
    description:
      "Learn the fundamentals of machine learning algorithms and their applications.",
    imageUrl: "",
    category: "Machine Learning",
    level: "Beginner",
    duration: 20,
    rating: 4.8,
    reviews: 234,
    mentor: mentors[0],
    published: true,
    featured: true,
    createdAt: "2025-01-15T00:00:00Z",
    updatedAt: "2025-05-10T00:00:00Z",
    enrollmentCount: 1250,
    popularity: 95,
  },
  {
    id: "course-2",
    title: "Deep Learning with Neural Networks",
    description:
      "Master deep learning concepts and implement neural networks for real-world problems.",
    imageUrl: "",
    category: "Deep Learning",
    level: "Intermediate",
    duration: 30,
    rating: 4.9,
    reviews: 187,
    mentor: mentors[0],
    published: true,
    featured: true,
    createdAt: "2025-02-01T00:00:00Z",
    updatedAt: "2025-05-12T00:00:00Z",
    enrollmentCount: 950,
    popularity: 90,
  },
  {
    id: "course-3",
    title: "Computer Vision Fundamentals",
    description:
      "Learn image processing techniques and build computer vision applications.",
    imageUrl: "",
    category: "Computer Vision",
    level: "Intermediate",
    duration: 25,
    rating: 4.7,
    reviews: 156,
    mentor: mentors[1],
    published: true,
    featured: false,
    createdAt: "2025-02-15T00:00:00Z",
    updatedAt: "2025-05-01T00:00:00Z",
    enrollmentCount: 830,
    popularity: 85,
  },
  {
    id: "course-4",
    title: "Natural Language Processing",
    description:
      "Master techniques for processing and analyzing human language with AI.",
    imageUrl: "",
    category: "Natural Language Processing",
    level: "Intermediate",
    duration: 28,
    rating: 4.6,
    reviews: 142,
    mentor: mentors[2],
    published: true,
    featured: false,
    createdAt: "2025-03-01T00:00:00Z",
    updatedAt: "2025-05-05T00:00:00Z",
    enrollmentCount: 760,
    popularity: 82,
  },
  {
    id: "course-5",
    title: "Reinforcement Learning",
    description:
      "Learn how to build AI agents that improve through interaction with their environment.",
    imageUrl: "",
    category: "Reinforcement Learning",
    level: "Advanced",
    duration: 35,
    rating: 4.9,
    reviews: 98,
    mentor: mentors[3],
    published: true,
    featured: true,
    createdAt: "2025-03-15T00:00:00Z",
    updatedAt: "2025-05-15T00:00:00Z",
    enrollmentCount: 580,
    popularity: 88,
  },
  {
    id: "course-6",
    title: "AI Ethics and Responsible Innovation",
    description:
      "Explore ethical considerations in AI development and deployment.",
    imageUrl: "",
    category: "AI Ethics",
    level: "Beginner",
    duration: 15,
    rating: 4.7,
    reviews: 120,
    mentor: mentors[4],
    published: true,
    featured: false,
    createdAt: "2025-04-01T00:00:00Z",
    updatedAt: "2025-05-08T00:00:00Z",
    enrollmentCount: 690,
    popularity: 75,
  },
  {
    id: "course-7",
    title: "Advanced Computer Vision",
    description:
      "Advanced techniques for visual understanding and object detection.",
    imageUrl: "",
    category: "Computer Vision",
    level: "Advanced",
    duration: 32,
    rating: 4.8,
    reviews: 86,
    mentor: mentors[1],
    published: true,
    featured: false,
    createdAt: "2025-04-15T00:00:00Z",
    updatedAt: "2025-05-10T00:00:00Z",
    enrollmentCount: 420,
    popularity: 79,
  },
  {
    id: "course-8",
    title: "Data Science for AI",
    description: "Essential data skills for effective AI model development.",
    imageUrl: "",
    category: "Data Science",
    level: "Beginner",
    duration: 22,
    rating: 4.5,
    reviews: 164,
    mentor: mentors[0],
    published: true,
    featured: false,
    createdAt: "2025-01-10T00:00:00Z",
    updatedAt: "2025-04-28T00:00:00Z",
    enrollmentCount: 980,
    popularity: 84,
  },
  {
    id: "course-9",
    title: "Advanced NLP with Transformers",
    description:
      "Master transformer architectures for state-of-the-art NLP applications.",
    imageUrl: "",
    category: "Natural Language Processing",
    level: "Advanced",
    duration: 38,
    rating: 4.9,
    reviews: 76,
    mentor: mentors[2],
    published: true,
    featured: true,
    createdAt: "2025-03-10T00:00:00Z",
    updatedAt: "2025-05-15T00:00:00Z",
    enrollmentCount: 350,
    popularity: 92,
  },
  {
    id: "course-10",
    title: "Machine Learning Ops",
    description:
      "Learn to deploy, monitor, and maintain machine learning models in production.",
    imageUrl: "",
    category: "Machine Learning",
    level: "Intermediate",
    duration: 26,
    rating: 4.6,
    reviews: 112,
    mentor: mentors[0],
    published: true,
    featured: false,
    createdAt: "2025-02-20T00:00:00Z",
    updatedAt: "2025-05-01T00:00:00Z",
    enrollmentCount: 580,
    popularity: 80,
  },
  {
    id: "course-11",
    title: "AI for Robotics",
    description: "Apply AI techniques to build intelligent robotic systems.",
    imageUrl: "",
    category: "Reinforcement Learning",
    level: "Advanced",
    duration: 40,
    rating: 4.8,
    reviews: 68,
    mentor: mentors[3],
    published: true,
    featured: false,
    createdAt: "2025-04-10T00:00:00Z",
    updatedAt: "2025-05-12T00:00:00Z",
    enrollmentCount: 290,
    popularity: 78,
  },
  {
    id: "course-12",
    title: "Fairness in AI Systems",
    description:
      "Learn to identify and mitigate bias in machine learning models.",
    imageUrl: "",
    category: "AI Ethics",
    level: "Intermediate",
    duration: 18,
    rating: 4.7,
    reviews: 94,
    mentor: mentors[4],
    published: true,
    featured: false,
    createdAt: "2025-05-01T00:00:00Z",
    updatedAt: "2025-05-15T00:00:00Z",
    enrollmentCount: 320,
    popularity: 76,
  },
];

// Mock enrolled courses for the current student
export const enrolledCourses: EnrolledCourse[] = [
  {
    ...allCourses[0],
    progress: 65,
    enrolledAt: "2025-03-01T00:00:00Z",
    lastAccessed: "2025-05-21T00:00:00Z",
  },
  {
    ...allCourses[3],
    progress: 30,
    enrolledAt: "2025-04-10T00:00:00Z",
    lastAccessed: "2025-05-19T00:00:00Z",
  },
  {
    ...allCourses[5],
    progress: 10,
    enrolledAt: "2025-05-01T00:00:00Z",
    lastAccessed: "2025-05-18T00:00:00Z",
  },
];

// Mock teaching courses for mentors
export const teachingCourses: TeachingCourse[] = [
  {
    ...allCourses[0],
    studentCount: 145,
    averageProgress: 42,
    activeStudents: 98,
    completionRate: 15,
  },
  {
    ...allCourses[1],
    studentCount: 112,
    averageProgress: 38,
    activeStudents: 78,
    completionRate: 12,
  },
  {
    ...allCourses[7],
    studentCount: 96,
    averageProgress: 51,
    activeStudents: 72,
    completionRate: 24,
  },
];

// Categories for filtering
export const categories: CourseCategory[] = [
  "Machine Learning",
  "Deep Learning",
  "Natural Language Processing",
  "Computer Vision",
  "Reinforcement Learning",
  "Data Science",
  "AI Ethics",
];

// Difficulty levels for filtering
export const difficultyLevels: DifficultyLevel[] = [
  "Beginner",
  "Intermediate",
  "Advanced",
];

// Duration options for filtering (in hours)
export const durationOptions = [
  { label: "Under 20 hours", value: "under-20" },
  { label: "20-30 hours", value: "20-30" },
  { label: "Over 30 hours", value: "over-30" },
];
