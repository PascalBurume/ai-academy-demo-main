import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/utils";
import Link from "next/link";

export default async function DashboardPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/signin");
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-slate-900 dark:text-white">
        Dashboard
      </h1>

      <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
          Welcome back, {user.name}!
        </h2>
        <p className="text-slate-700 dark:text-slate-300">
          This is your personalized dashboard where you can track your progress,
          manage your courses, and access your learning resources.
        </p>
        <div className="mt-4">
          <Link
            href="/courses"
            className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:underline"
          >
            Browse all courses
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 ml-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>
        </div>
      </div>

      {/* Role-specific content */}
      {user.role === "STUDENT" && <StudentDashboard />}
      {user.role === "MENTOR" && <MentorDashboard />}
      {user.role === "ADMIN" && <AdminDashboard />}
    </div>
  );
}

function StudentDashboard() {
  return (
    <div>
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-2 text-slate-900 dark:text-white">
            Your Progress
          </h3>
          <div className="mb-4">
            <p className="text-sm text-slate-700 dark:text-slate-300 mb-1">
              Course completion
            </p>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
              <div
                className="bg-blue-600 h-2.5 rounded-full"
                style={{ width: "45%" }}
              ></div>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              45% complete
            </p>
          </div>
          <Link
            href="/progress"
            className="text-blue-600 dark:text-blue-400 text-sm font-medium hover:underline"
          >
            View detailed progress →
          </Link>
        </div>

        <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-2 text-slate-900 dark:text-white">
            Upcoming Sessions
          </h3>
          <ul className="space-y-2">
            <li className="text-sm">
              <p className="font-medium text-slate-900 dark:text-white">
                Deep Learning Workshop
              </p>
              <p className="text-slate-700 dark:text-slate-300">
                Tomorrow, 3:00 PM
              </p>
            </li>
            <li className="text-sm">
              <p className="font-medium text-slate-900 dark:text-white">
                Project Review Meeting
              </p>
              <p className="text-slate-700 dark:text-slate-300">
                May 25, 1:00 PM
              </p>
            </li>
          </ul>
          <Link
            href="/calendar"
            className="text-blue-600 dark:text-blue-400 text-sm font-medium hover:underline block mt-2"
          >
            View full calendar →
          </Link>
        </div>
      </div>

      <h3 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">
        Your Enrolled Courses
      </h3>
      <div className="grid md:grid-cols-3 gap-6">
        <CourseCard
          title="Introduction to Machine Learning"
          progress={65}
          imageUrl="/course-ml.jpg"
          level="Beginner"
        />
        <CourseCard
          title="Neural Networks with PyTorch"
          progress={30}
          imageUrl="/course-nn.jpg"
          level="Intermediate"
        />
        <CourseCard
          title="Natural Language Processing"
          progress={10}
          imageUrl="/course-nlp.jpg"
          level="Advanced"
        />
      </div>
    </div>
  );
}

function MentorDashboard() {
  return (
    <div>
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-2 text-slate-900 dark:text-white">
            Your Courses
          </h3>
          <p className="text-slate-700 dark:text-slate-300 mb-4">
            You are currently mentoring 3 courses with 45 active students.
          </p>
          <Link
            href="/mentor/courses"
            className="text-blue-600 dark:text-blue-400 text-sm font-medium hover:underline"
          >
            Manage your courses →
          </Link>
        </div>

        <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-2 text-slate-900 dark:text-white">
            Student Questions
          </h3>
          <p className="text-slate-700 dark:text-slate-300 mb-2">
            You have 5 unanswered questions from students.
          </p>
          <Link
            href="/mentor/questions"
            className="text-blue-600 dark:text-blue-400 text-sm font-medium hover:underline"
          >
            Answer questions →
          </Link>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-6 mb-8">
        <h3 className="text-lg font-semibold mb-4 text-slate-900 dark:text-white">
          Upcoming Sessions
        </h3>
        <ul className="space-y-4">
          <li className="flex justify-between items-center border-b dark:border-slate-700 pb-3">
            <div>
              <p className="font-medium text-slate-900 dark:text-white">
                Deep Learning Workshop
              </p>
              <p className="text-slate-700 dark:text-slate-300 text-sm">
                Tomorrow, 3:00 PM • 28 students enrolled
              </p>
            </div>
            <Link
              href="/session/prep/1"
              className="text-blue-600 dark:text-blue-400 text-sm font-medium hover:underline"
            >
              Prepare
            </Link>
          </li>
          <li className="flex justify-between items-center border-b dark:border-slate-700 pb-3">
            <div>
              <p className="font-medium text-slate-900 dark:text-white">
                Office Hours
              </p>
              <p className="text-slate-700 dark:text-slate-300 text-sm">
                May 26, 2:00 PM • Open session
              </p>
            </div>
            <Link
              href="/session/prep/2"
              className="text-blue-600 dark:text-blue-400 text-sm font-medium hover:underline"
            >
              Prepare
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}

function AdminDashboard() {
  return (
    <div>
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-2 text-slate-900 dark:text-white">
            Users
          </h3>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">
            245
          </p>
          <p className="text-green-600 dark:text-green-400 text-sm">
            +12% this month
          </p>
          <Link
            href="/admin/users"
            className="text-blue-600 dark:text-blue-400 text-sm font-medium hover:underline block mt-2"
          >
            Manage users →
          </Link>
        </div>

        <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-2 text-slate-900 dark:text-white">
            Courses
          </h3>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">
            12
          </p>
          <p className="text-green-600 dark:text-green-400 text-sm">
            2 new this month
          </p>
          <Link
            href="/admin/courses"
            className="text-blue-600 dark:text-blue-400 text-sm font-medium hover:underline block mt-2"
          >
            Manage courses →
          </Link>
        </div>

        <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-2 text-slate-900 dark:text-white">
            Mentors
          </h3>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">
            18
          </p>
          <p className="text-yellow-600 dark:text-yellow-400 text-sm">
            3 pending applications
          </p>
          <Link
            href="/admin/mentors"
            className="text-blue-600 dark:text-blue-400 text-sm font-medium hover:underline block mt-2"
          >
            Manage mentors →
          </Link>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-6 mb-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
            Platform Overview
          </h3>
          <select className="border dark:border-slate-600 rounded px-2 py-1 text-sm bg-white dark:bg-slate-700 text-slate-900 dark:text-white">
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>Last 90 days</option>
          </select>
        </div>
        <div className="h-64 bg-gray-100 dark:bg-slate-700 rounded flex items-center justify-center">
          <p className="text-slate-500 dark:text-slate-400">
            Analytics chart placeholder
          </p>
        </div>
      </div>
    </div>
  );
}

interface CourseCardProps {
  title: string;
  progress: number;
  imageUrl: string;
  level: string;
}

function CourseCard({ title, progress, imageUrl, level }: CourseCardProps) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow overflow-hidden">
      <div className="h-40 bg-gray-200 dark:bg-gray-700 relative">
        <div
          className={`absolute bottom-0 left-0 ${
            level === "Beginner"
              ? "bg-blue-600"
              : level === "Intermediate"
              ? "bg-yellow-600"
              : "bg-red-600"
          } text-white px-3 py-1 text-sm font-semibold`}
        >
          {level}
        </div>
      </div>
      <div className="p-4">
        <h4 className="font-semibold mb-2 text-slate-900 dark:text-white">
          {title}
        </h4>
        <div className="mb-2">
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
            <div
              className="bg-blue-600 h-1.5 rounded-full"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-600 dark:text-slate-400">
            {progress}% complete
          </span>
          <Link
            href={`/courses/${title.toLowerCase().replace(/\s+/g, "-")}`}
            className="text-blue-600 dark:text-blue-400 text-sm font-medium hover:underline"
          >
            Continue
          </Link>
        </div>
      </div>
    </div>
  );
}
