import { useState } from "react";
import {
  categories,
  difficultyLevels,
  durationOptions,
} from "@/lib/data/coursesData";

export type FilterOptions = {
  search: string;
  categories: string[];
  levels: string[];
  duration: string[];
  enrolled: boolean;
};

interface CourseFiltersProps {
  filters: FilterOptions;
  onFilterChange: (filters: FilterOptions) => void;
  showEnrollmentFilter?: boolean;
  totalCourses: number;
}

export default function CourseFilters({
  filters,
  onFilterChange,
  showEnrollmentFilter = true,
  totalCourses,
}: CourseFiltersProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFilterChange({ ...filters, search: e.target.value });
  };

  const handleCheckboxChange = (
    key: keyof FilterOptions,
    value: string,
    checked: boolean
  ) => {
    const currentValues = filters[key] as string[];
    const newValues = checked
      ? [...currentValues, value]
      : currentValues.filter((v) => v !== value);

    onFilterChange({ ...filters, [key]: newValues });
  };

  const handleEnrollmentChange = (checked: boolean) => {
    onFilterChange({ ...filters, enrolled: checked });
  };

  const clearFilters = () => {
    onFilterChange({
      search: "",
      categories: [],
      levels: [],
      duration: [],
      enrolled: false,
    });
  };

  // Calculate active filter count
  const activeFilterCount =
    filters.categories.length +
    filters.levels.length +
    filters.duration.length +
    (filters.enrolled ? 1 : 0);

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-4 mb-6">
      {/* Search */}
      <div className="mb-4">
        <div className="relative">
          <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
            <svg
              className="w-4 h-4 text-gray-500 dark:text-gray-400"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 20 20"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
              />
            </svg>
          </div>
          <input
            type="search"
            className="block w-full p-2.5 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-white dark:bg-slate-700 dark:border-slate-600 dark:text-white focus:ring-blue-500 focus:border-blue-500"
            placeholder="Search for courses..."
            value={filters.search}
            onChange={handleSearchChange}
          />
        </div>
      </div>

      {/* Filter header with counts */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
            Filters
          </h3>
          {activeFilterCount > 0 && (
            <span className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 text-xs font-medium rounded-full px-2 py-0.5">
              {activeFilterCount}
            </span>
          )}
        </div>

        <div className="flex items-center gap-3">
          {activeFilterCount > 0 && (
            <button
              onClick={clearFilters}
              className="text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            >
              Clear all
            </button>
          )}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="lg:hidden text-sm text-blue-600 dark:text-blue-400 hover:underline"
          >
            {isExpanded ? "Hide filters" : "Show filters"}
          </button>
        </div>
      </div>

      {/* Filter results counter */}
      <div className="text-sm text-slate-600 dark:text-slate-400 mb-4">
        Showing{" "}
        <span className="font-semibold text-slate-900 dark:text-white">
          {totalCourses}
        </span>{" "}
        {totalCourses === 1 ? "course" : "courses"}
      </div>

      {/* Filter sections */}
      <div className={`space-y-4 ${isExpanded ? "block" : "hidden lg:block"}`}>
        {/* Categories */}
        <div>
          <h4 className="font-semibold text-slate-900 dark:text-white mb-2">
            Categories
          </h4>
          <div className="space-y-1 max-h-48 overflow-y-auto">
            {categories.map((category) => (
              <div key={category} className="flex items-center">
                <input
                  id={`category-${category}`}
                  type="checkbox"
                  checked={filters.categories.includes(category)}
                  onChange={(e) =>
                    handleCheckboxChange(
                      "categories",
                      category,
                      e.target.checked
                    )
                  }
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded dark:bg-gray-700 dark:border-gray-600"
                />
                <label
                  htmlFor={`category-${category}`}
                  className="ms-2 text-sm text-gray-900 dark:text-gray-300"
                >
                  {category}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Difficulty Levels */}
        <div>
          <h4 className="font-semibold text-slate-900 dark:text-white mb-2">
            Difficulty Level
          </h4>
          <div className="space-y-1">
            {difficultyLevels.map((level) => (
              <div key={level} className="flex items-center">
                <input
                  id={`level-${level}`}
                  type="checkbox"
                  checked={filters.levels.includes(level)}
                  onChange={(e) =>
                    handleCheckboxChange("levels", level, e.target.checked)
                  }
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded dark:bg-gray-700 dark:border-gray-600"
                />
                <label
                  htmlFor={`level-${level}`}
                  className="ms-2 text-sm text-gray-900 dark:text-gray-300"
                >
                  {level}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Duration */}
        <div>
          <h4 className="font-semibold text-slate-900 dark:text-white mb-2">
            Duration
          </h4>
          <div className="space-y-1">
            {durationOptions.map((option) => (
              <div key={option.value} className="flex items-center">
                <input
                  id={`duration-${option.value}`}
                  type="checkbox"
                  checked={filters.duration.includes(option.value)}
                  onChange={(e) =>
                    handleCheckboxChange(
                      "duration",
                      option.value,
                      e.target.checked
                    )
                  }
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded dark:bg-gray-700 dark:border-gray-600"
                />
                <label
                  htmlFor={`duration-${option.value}`}
                  className="ms-2 text-sm text-gray-900 dark:text-gray-300"
                >
                  {option.label}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Enrollment Status (only shown for students) */}
        {showEnrollmentFilter && (
          <div>
            <h4 className="font-semibold text-slate-900 dark:text-white mb-2">
              Status
            </h4>
            <div className="flex items-center">
              <input
                id="enrolled-only"
                type="checkbox"
                checked={filters.enrolled}
                onChange={(e) => handleEnrollmentChange(e.target.checked)}
                className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded dark:bg-gray-700 dark:border-gray-600"
              />
              <label
                htmlFor="enrolled-only"
                className="ms-2 text-sm text-gray-900 dark:text-gray-300"
              >
                Only my enrolled courses
              </label>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
