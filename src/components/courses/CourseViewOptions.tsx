interface CourseViewOptionsProps {
  viewMode: "grid" | "list";
  onViewModeChange: (mode: "grid" | "list") => void;
  sortOption: string;
  onSortChange: (option: string) => void;
}

export default function CourseViewOptions({
  viewMode,
  onViewModeChange,
  sortOption,
  onSortChange,
}: CourseViewOptionsProps) {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
      <div className="flex items-center">
        <span className="text-sm text-slate-600 dark:text-slate-400 mr-2">
          View:
        </span>
        <div className="flex border rounded overflow-hidden">
          <button
            className={`px-3 py-1.5 text-sm ${
              viewMode === "grid"
                ? "bg-blue-600 text-white"
                : "bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-300"
            }`}
            onClick={() => onViewModeChange("grid")}
            aria-label="Grid view"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
              />
            </svg>
          </button>
          <button
            className={`px-3 py-1.5 text-sm ${
              viewMode === "list"
                ? "bg-blue-600 text-white"
                : "bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-300"
            }`}
            onClick={() => onViewModeChange("list")}
            aria-label="List view"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>

      <div className="w-full sm:w-auto">
        <label className="sr-only" htmlFor="sort">
          Sort by
        </label>
        <select
          id="sort"
          className="bg-white dark:bg-slate-700 border border-gray-300 dark:border-slate-600 text-slate-900 dark:text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
          value={sortOption}
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="popularity">Most Popular</option>
          <option value="newest">Newest First</option>
          <option value="rating">Highest Rated</option>
          <option value="title">Alphabetical</option>
          {sortOption === "relevance" && (
            <option value="relevance">Relevance</option>
          )}
        </select>
      </div>
    </div>
  );
}
