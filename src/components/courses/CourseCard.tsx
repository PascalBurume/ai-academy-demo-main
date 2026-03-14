import Link from "next/link";
import Image from "next/image";
import { Course } from "@/lib/data/coursesData";

interface CourseCardProps {
  course: Course;
  enrolled?: boolean;
  progress?: number;
  showActions?: boolean;
}

export default function CourseCard({
  course,
  enrolled = false,
  progress = 0,
  showActions = true,
}: CourseCardProps) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow overflow-hidden flex flex-col h-full">
      {/* Course Image */}
      <div className="h-40 relative overflow-hidden">
        {course.imageUrl ? (
          <Image
            src={course.imageUrl}
            alt={course.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="h-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center">
            <span className="text-slate-400 dark:text-slate-500">No image</span>
          </div>
        )}

        {/* Level Badge */}
        <div
          className={`absolute bottom-0 left-0 px-3 py-1 text-xs font-semibold text-white ${
            course.level === "Beginner"
              ? "bg-blue-600"
              : course.level === "Intermediate"
              ? "bg-yellow-600"
              : "bg-red-600"
          }`}
        >
          {course.level}
        </div>

        {/* Featured Badge */}
        {course.featured && (
          <div className="absolute top-0 right-0 bg-purple-600 text-white px-3 py-1 text-xs font-semibold">
            Featured
          </div>
        )}
      </div>

      {/* Course Info */}
      <div className="p-4 flex-grow flex flex-col">
        <div className="flex-grow">
          <h3 className="font-semibold text-lg mb-1 text-slate-900 dark:text-white">
            {course.title}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-2 mb-2">
            {course.description}
          </p>

          {/* Mentor and Duration */}
          <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 mb-2">
            <div className="flex items-center">
              {course.mentor.image ? (
                <Image
                  src={course.mentor.image}
                  alt={course.mentor.name}
                  width={20}
                  height={20}
                  className="rounded-full mr-1"
                />
              ) : (
                <div className="w-5 h-5 rounded-full bg-slate-300 dark:bg-slate-600 mr-1"></div>
              )}
              <span>{course.mentor.name}</span>
            </div>
            <div className="flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 mr-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span>{course.duration} hours</span>
            </div>
          </div>

          {/* Rating */}
          <div className="flex items-center mb-3">
            <div className="flex text-yellow-500">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  xmlns="http://www.w3.org/2000/svg"
                  className={`h-4 w-4 ${
                    i < Math.floor(course.rating)
                      ? "fill-current"
                      : i < course.rating
                      ? "fill-current opacity-50"
                      : "stroke-current fill-none"
                  }`}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                  />
                </svg>
              ))}
            </div>
            <span className="text-xs text-slate-600 dark:text-slate-400 ml-1">
              ({course.reviews})
            </span>
          </div>
        </div>

        {/* Progress or Enrollment */}
        {enrolled && (
          <div className="mb-2">
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
              <div
                className="bg-blue-600 h-1.5 rounded-full"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <div className="flex justify-between items-center mt-1">
              <span className="text-xs text-slate-600 dark:text-slate-400">
                {progress}% complete
              </span>
            </div>
          </div>
        )}

        {/* Actions */}
        {showActions && (
          <div className="flex justify-between items-center mt-2 pt-2 border-t border-slate-200 dark:border-slate-700">
            {enrolled ? (
              <Link
                href={`/courses/${course.id}`}
                className="text-blue-600 dark:text-blue-400 text-sm font-medium hover:underline"
              >
                Continue
              </Link>
            ) : (
              <Link
                href={`/courses/${course.id}`}
                className="text-blue-600 dark:text-blue-400 text-sm font-medium hover:underline"
              >
                View Details
              </Link>
            )}
            <button
              className="text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              aria-label={
                enrolled ? "Remove from bookmarks" : "Add to bookmarks"
              }
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill={enrolled ? "currentColor" : "none"}
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                />
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
