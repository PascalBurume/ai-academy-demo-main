"use client";

import { useState, useEffect } from "react";
import CourseCard from "@/components/courses/CourseCard";
import CourseFilters, {
  FilterOptions,
} from "@/components/courses/CourseFilters";
import CourseViewOptions from "@/components/courses/CourseViewOptions";
import {
  Course,
  EnrolledCourse,
  allCourses,
  enrolledCourses,
  teachingCourses,
} from "@/lib/data/coursesData";
import { redirect } from "next/navigation";
import Link from "next/link";

// Placeholder for auth in client component
// In a real implementation, this would use a hook like useUser() or similar
type MockUserRole = "STUDENT" | "MENTOR" | "ADMIN";

const useUserMock = () => {
  // Mock user for demonstration purposes
  return {
    user: {
      id: "user-1",
      name: "John Doe",
      email: "john@example.com",
      role: "STUDENT" as MockUserRole, // Change to "MENTOR" or "ADMIN" to see different views
    },
    isLoading: false,
  };
};

export default function CoursesPage() {
  const { user, isLoading } = useUserMock();
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortOption, setSortOption] = useState("popularity");
  const [filters, setFilters] = useState<FilterOptions>({
    search: "",
    categories: [],
    levels: [],
    duration: [],
    enrolled: false,
  });

  const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);
  const [userEnrolledCourses, setUserEnrolledCourses] = useState<
    EnrolledCourse[]
  >([]);

  // If no user is authenticated, redirect to sign-in
  if (!isLoading && !user) {
    redirect("/signin");
  }

  // Determine if a course is enrolled by the current user
  const isEnrolled = (courseId: string) => {
    return enrolledCourses.some((course) => course.id === courseId);
  };

  // Get progress for an enrolled course
  const getProgress = (courseId: string) => {
    const course = enrolledCourses.find((course) => course.id === courseId);
    return course ? course.progress : 0;
  };

  // Apply filters to courses
  useEffect(() => {
    let result = [...allCourses];

    // Filter by search term
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      result = result.filter(
        (course) =>
          course.title.toLowerCase().includes(searchTerm) ||
          course.description.toLowerCase().includes(searchTerm) ||
          course.category.toLowerCase().includes(searchTerm) ||
          course.mentor.name.toLowerCase().includes(searchTerm)
      );
    }

    // Filter by categories
    if (filters.categories.length > 0) {
      result = result.filter((course) =>
        filters.categories.includes(course.category)
      );
    }

    // Filter by difficulty levels
    if (filters.levels.length > 0) {
      result = result.filter((course) => filters.levels.includes(course.level));
    }

    // Filter by duration
    if (filters.duration.length > 0) {
      result = result.filter((course) => {
        if (filters.duration.includes("under-20") && course.duration < 20)
          return true;
        if (
          filters.duration.includes("20-30") &&
          course.duration >= 20 &&
          course.duration <= 30
        )
          return true;
        if (filters.duration.includes("over-30") && course.duration > 30)
          return true;
        return false;
      });
    }

    // Filter by enrollment status if that filter is active
    if (filters.enrolled) {
      const enrolledIds = enrolledCourses.map((course) => course.id);
      result = result.filter((course) => enrolledIds.includes(course.id));
    }

    // Apply sorting
    result = result.sort((a, b) => {
      switch (sortOption) {
        case "popularity":
          return b.popularity - a.popularity;
        case "newest":
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
        case "rating":
          return b.rating - a.rating;
        case "title":
          return a.title.localeCompare(b.title);
        default:
          return 0;
      }
    });

    setFilteredCourses(result);

    // Also fetch enrolled courses for the current user
    setUserEnrolledCourses(enrolledCourses);
  }, [filters, sortOption]);

  // Function to render courses based on the user's role
  const renderCourseContent = () => {
    if (!user) return null;

    switch (user.role) {
      case "STUDENT":
        return (
          <>
            {/* Continue Learning Section */}
            {userEnrolledCourses.length > 0 &&
              !filters.enrolled &&
              filters.search === "" && (
                <div className="mb-10">
                  <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white">
                    Continue Learning
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {userEnrolledCourses.map((course) => (
                      <CourseCard
                        key={course.id}
                        course={course}
                        enrolled={true}
                        progress={course.progress}
                      />
                    ))}
                  </div>
                </div>
              )}

            {/* All Courses Section */}
            <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white">
              {filters.enrolled ? "My Enrolled Courses" : "All Courses"}
            </h2>

            {filteredCourses.length > 0 ? (
              <div
                className={
                  viewMode === "grid"
                    ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                    : "space-y-4"
                }
              >
                {filteredCourses.map((course) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    enrolled={isEnrolled(course.id)}
                    progress={getProgress(course.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-10 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  No courses match your current filters.
                </p>
                <button
                  onClick={() =>
                    setFilters({
                      search: "",
                      categories: [],
                      levels: [],
                      duration: [],
                      enrolled: false,
                    })
                  }
                  className="text-blue-600 dark:text-blue-400 hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </>
        );

      case "MENTOR":
        return (
          <>
            {/* Teaching Courses Section */}
            <div className="mb-10">
              <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white">
                Your Teaching Courses
              </h2>
              {teachingCourses.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {teachingCourses.map((course) => (
                    <div
                      key={course.id}
                      className="bg-white dark:bg-slate-800 rounded-lg shadow overflow-hidden"
                    >
                      <div className="p-4">
                        <h3 className="font-semibold text-lg mb-2 text-slate-900 dark:text-white">
                          {course.title}
                        </h3>
                        <div className="flex items-center justify-between text-sm mb-2">
                          <span className="text-slate-600 dark:text-slate-300">
                            {course.studentCount} students
                          </span>
                          <span
                            className={`font-medium ${
                              course.averageProgress < 30
                                ? "text-red-600 dark:text-red-400"
                                : course.averageProgress < 70
                                ? "text-yellow-600 dark:text-yellow-400"
                                : "text-green-600 dark:text-green-400"
                            }`}
                          >
                            {course.averageProgress}% avg. progress
                          </span>
                        </div>
                        <div className="flex justify-between mt-4">
                          <Link
                            href={`/courses/${course.id}/manage`}
                            className="text-blue-600 dark:text-blue-400 text-sm font-medium hover:underline"
                          >
                            Manage
                          </Link>
                          <Link
                            href={`/courses/${course.id}`}
                            className="text-slate-600 dark:text-slate-400 text-sm hover:underline"
                          >
                            Preview
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-slate-600 dark:text-slate-300">
                  You are not currently teaching any courses.
                </p>
              )}
            </div>

            {/* All Courses Section */}
            <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white">
              All Courses
            </h2>

            {filteredCourses.length > 0 ? (
              <div
                className={
                  viewMode === "grid"
                    ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                    : "space-y-4"
                }
              >
                {filteredCourses.map((course) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    enrolled={false}
                    showActions={true}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-10 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  No courses match your current filters.
                </p>
                <button
                  onClick={() =>
                    setFilters({
                      search: "",
                      categories: [],
                      levels: [],
                      duration: [],
                      enrolled: false,
                    })
                  }
                  className="text-blue-600 dark:text-blue-400 hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </>
        );

      case "ADMIN":
        return (
          <>
            {/* Admin Controls */}
            <div className="mb-10">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                  Course Management
                </h2>
                <Link
                  href="/admin/courses/create"
                  className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md text-sm"
                >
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
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                  New Course
                </Link>
              </div>

              <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-4 mb-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
                  <div className="p-4 border-r border-slate-200 dark:border-slate-700">
                    <div className="text-3xl font-bold text-slate-900 dark:text-white">
                      {allCourses.length}
                    </div>
                    <div className="text-sm text-slate-600 dark:text-slate-300">
                      Total Courses
                    </div>
                  </div>
                  <div className="p-4 border-r border-slate-200 dark:border-slate-700">
                    <div className="text-3xl font-bold text-slate-900 dark:text-white">
                      {allCourses.filter((c) => c.published).length}
                    </div>
                    <div className="text-sm text-slate-600 dark:text-slate-300">
                      Published Courses
                    </div>
                  </div>
                  <div className="p-4 border-r border-slate-200 dark:border-slate-700">
                    <div className="text-3xl font-bold text-slate-900 dark:text-white">
                      {allCourses.filter((c) => c.featured).length}
                    </div>
                    <div className="text-sm text-slate-600 dark:text-slate-300">
                      Featured Courses
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="text-3xl font-bold text-slate-900 dark:text-white">
                      {/* Mock total enrollment count */}
                      2,458
                    </div>
                    <div className="text-sm text-slate-600 dark:text-slate-300">
                      Total Enrollments
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* All Courses with Admin Controls */}
            <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white">
              All Courses
            </h2>

            {filteredCourses.length > 0 ? (
              <div className="bg-white dark:bg-slate-800 shadow rounded-lg overflow-hidden">
                <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
                  <thead className="bg-slate-50 dark:bg-slate-700">
                    <tr>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-300 uppercase tracking-wider"
                      >
                        Course
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-300 uppercase tracking-wider"
                      >
                        Mentor
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-300 uppercase tracking-wider"
                      >
                        Status
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-300 uppercase tracking-wider"
                      >
                        Enrollments
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-right text-xs font-medium text-slate-500 dark:text-slate-300 uppercase tracking-wider"
                      >
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-slate-200 dark:bg-slate-800 dark:divide-slate-700">
                    {filteredCourses.map((course) => (
                      <tr key={course.id}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            {course.imageUrl ? (
                              <div className="flex-shrink-0 h-10 w-10 rounded bg-slate-200 overflow-hidden">
                                <img
                                  src={course.imageUrl}
                                  alt=""
                                  className="h-10 w-10 object-cover"
                                />
                              </div>
                            ) : (
                              <div className="flex-shrink-0 h-10 w-10 rounded bg-slate-200 dark:bg-slate-700"></div>
                            )}
                            <div className="ml-4">
                              <div className="text-sm font-medium text-slate-900 dark:text-white">
                                {course.title}
                              </div>
                              <div className="text-xs text-slate-500 dark:text-slate-400">
                                {course.category} • {course.level}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-slate-900 dark:text-white">
                            {course.mentor.name}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                              course.published
                                ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                                : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                            }`}
                          >
                            {course.published ? "Published" : "Draft"}
                          </span>
                          {course.featured && (
                            <span className="ml-2 px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">
                              Featured
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400">
                          {course.enrollmentCount}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <Link
                            href={`/admin/courses/${course.id}/edit`}
                            className="text-blue-600 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 mr-4"
                          >
                            Edit
                          </Link>
                          <Link
                            href={`/courses/${course.id}`}
                            className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-300"
                          >
                            View
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-10 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  No courses match your current filters.
                </p>
                <button
                  onClick={() =>
                    setFilters({
                      search: "",
                      categories: [],
                      levels: [],
                      duration: [],
                      enrolled: false,
                    })
                  }
                  className="text-blue-600 dark:text-blue-400 hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </>
        );

      default:
        return (
          <div className="text-center py-10 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
            <p className="text-slate-600 dark:text-slate-300">
              Please sign in to view courses.
            </p>
          </div>
        );
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-1/4 mb-8"></div>
          <div className="h-40 bg-slate-200 dark:bg-slate-700 rounded mb-6"></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[...Array(6)].map((_, index) => (
              <div
                key={index}
                className="h-80 bg-slate-200 dark:bg-slate-700 rounded"
              ></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          Courses
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left sidebar with filters */}
        <div className="lg:col-span-1">
          <CourseFilters
            filters={filters}
            onFilterChange={setFilters}
            showEnrollmentFilter={user?.role === "STUDENT"}
            totalCourses={filteredCourses.length}
          />
        </div>

        {/* Main content area */}
        <div className="lg:col-span-3">
          <CourseViewOptions
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            sortOption={sortOption}
            onSortChange={setSortOption}
          />

          {renderCourseContent()}

          {/* Pagination */}
          {filteredCourses.length > 0 && (
            <div className="flex justify-center mt-10">
              <nav aria-label="Page navigation">
                <ul className="inline-flex items-center -space-x-px">
                  <li>
                    <a
                      href="#"
                      className="block px-3 py-2 ml-0 leading-tight text-gray-500 bg-white border border-gray-300 rounded-l-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-white"
                    >
                      <span className="sr-only">Previous</span>
                      <svg
                        aria-hidden="true"
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          fillRule="evenodd"
                          d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        ></path>
                      </svg>
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="px-3 py-2 leading-tight text-blue-600 border border-gray-300 bg-blue-50 hover:bg-blue-100 hover:text-blue-700 dark:bg-slate-700 dark:border-slate-700 dark:text-blue-400 dark:hover:bg-slate-600"
                    >
                      1
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="px-3 py-2 leading-tight text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-white"
                    >
                      2
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="px-3 py-2 leading-tight text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-white"
                    >
                      3
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="block px-3 py-2 leading-tight text-gray-500 bg-white border border-gray-300 rounded-r-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-white"
                    >
                      <span className="sr-only">Next</span>
                      <svg
                        aria-hidden="true"
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          fillRule="evenodd"
                          d="M7.293 14.707a1 1 0 010-1.414L10.586 10l-3.293-3.293a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                          clipRule="evenodd"
                        ></path>
                      </svg>
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
