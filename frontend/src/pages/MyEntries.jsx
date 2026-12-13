import {
  CalendarDays,
  Clock,
  LoaderCircle,
  Pencil,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Trash2,
} from "lucide-react";

const moodDetails = {
  happy: { emoji: "😊", style: "bg-[#f5edda] text-[#876d3f]" },
  sad: { emoji: "😢", style: "bg-[#e9eef3] text-[#586b7c]" },
  excited: { emoji: "🤩", style: "bg-[#f7e9dc] text-[#94613f]" },
  neutral: { emoji: "😐", style: "bg-[#f0eee8] text-[#716a5e]" },
  grateful: { emoji: "🙏", style: "bg-[#f4ebdf] text-[#846b4d]" },
  stressed: { emoji: "😫", style: "bg-[#f3e7e4] text-[#895f58]" },
  motivated: { emoji: "💪", style: "bg-[#e8eee5] text-[#52634f]" },
  peaceful: { emoji: "😌", style: "bg-[#e8eee5] text-[#52634f]" },
  reflective: { emoji: "💭", style: "bg-[#eee8f0] text-[#705c77]" },
};

const moodOptions = [
  "Happy", "Sad", "Excited", "Neutral", "Grateful", "Stressed",
  "Motivated", "Peaceful", "Reflective",
];

const entryDateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

const lastUpdatedDateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
});

const updatedTimeFormatter = new Intl.DateTimeFormat("en-US", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
});

function parseDate(value) {
  if (!value) {
    return null;
  }

  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function formatEntryDate(value) {
  const date = parseDate(value);
  return date ? entryDateFormatter.format(date) : "Date unavailable";
}

function getLastUpdated(entry) {
  return parseDate(entry.updatedAt) || parseDate(entry.createdAt);
}

function formatLastUpdated(date) {
  if (!date) {
    return "Date unavailable";
  }

  return `${lastUpdatedDateFormatter.format(date)}, ${updatedTimeFormatter.format(date)}`;
}

function normalizeMood(value) {
  return typeof value === "string" ? value.trim().toLowerCase() : "";
}

function MyEntries({
  entries,
  filters,
  onFiltersChange,
  onEdit,
  onDelete,
  isLoading,
  error,
}) {
  const updateFilter = (event) => {
    onFiltersChange({ ...filters, [event.target.name]: event.target.value });
  };

  const resetFilters = () => {
    onFiltersChange({
      search: "",
      mood: "all",
      date: "all",
      sort: "latest",
    });
  };

  const displayedEntries = entries.filter(
    (entry) =>
      filters.mood === "all" ||
      normalizeMood(entry.mood) === normalizeMood(filters.mood),
  );
  const hasActiveFilters =
    Boolean(filters.search.trim()) ||
    filters.mood !== "all" ||
    filters.date !== "all";

  return (
    <main id="entries" className="mx-auto w-full max-w-6xl scroll-mt-6 px-4 py-8 text-[#3f352b] sm:px-8 sm:py-10 lg:py-12">
      <section className="border-b border-[#e8e3d9] pb-7 sm:pb-8">
        <p className="mb-2 text-sm font-medium tracking-wide text-[#71816c]">Your memories, gathered</p>
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">My Diary Entries</h2>
        <p className="mt-3 max-w-2xl leading-7 text-[#75695d]">
          All your little moments, memories and thoughts in one place.
        </p>
        <p className="mt-4 text-sm font-medium text-[#5f705a]" aria-live="polite">
          {displayedEntries.length} {displayedEntries.length === 1 ? "entry" : "entries"}
        </p>
      </section>

      <section aria-label="Search and filter diary entries" className="py-6">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(220px,1fr)_repeat(3,minmax(130px,160px))_auto]">
          <label className="relative block">
            <span className="sr-only">Search entries by title</span>
            <Search aria-hidden="true" size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#8b8176]" />
            <input
              type="search"
              name="search"
              value={filters.search}
              onChange={updateFilter}
              placeholder="Search by title..."
              className="h-12 w-full rounded-xl border border-[#e8e3d9] bg-[#fffdf8] pl-11 pr-4 text-sm outline-none placeholder:text-[#9a9186] focus:border-[#aab6a5] focus:ring-2 focus:ring-[#e8eee5]"
            />
          </label>

          <label className="relative">
            <span className="sr-only">Filter by mood</span>
            <SlidersHorizontal aria-hidden="true" size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#71816c]" />
            <select
              name="mood"
              value={filters.mood}
              onChange={updateFilter}
              className="h-12 w-full appearance-none rounded-xl border border-[#e8e3d9] bg-[#fffdf8] pl-9 pr-3 text-sm text-[#62594f] outline-none focus:border-[#aab6a5] focus:ring-2 focus:ring-[#e8eee5]"
            >
              <option value="all">All moods</option>
              {moodOptions.map((mood) => <option key={mood} value={mood}>{mood}</option>)}
            </select>
          </label>

          <label>
            <span className="sr-only">Filter by date</span>
            <select
              name="date"
              value={filters.date}
              onChange={updateFilter}
              className="h-12 w-full rounded-xl border border-[#e8e3d9] bg-[#fffdf8] px-4 text-sm text-[#62594f] outline-none focus:border-[#aab6a5] focus:ring-2 focus:ring-[#e8eee5]"
            >
              <option value="all">All Time</option>
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
            </select>
          </label>

          <label>
            <span className="sr-only">Sort entries</span>
            <select
              name="sort"
              value={filters.sort}
              onChange={updateFilter}
              className="h-12 w-full rounded-xl border border-[#e8e3d9] bg-[#fffdf8] px-4 text-sm text-[#62594f] outline-none focus:border-[#aab6a5] focus:ring-2 focus:ring-[#e8eee5]"
            >
              <option value="latest">Latest First</option>
              <option value="oldest">Oldest First</option>
            </select>
          </label>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#e8e3d9] bg-[#fffdf8] px-4 text-sm font-medium text-[#62594f] transition-colors hover:bg-[#f1eee6] focus:outline-none focus:ring-2 focus:ring-[#e8eee5]"
          >
            <RotateCcw aria-hidden="true" size={16} className="text-[#71816c]" />
            Reset Filters
          </button>
        </div>
      </section>

      {isLoading ? (
        <div
          className="flex min-h-40 flex-col items-center justify-center gap-3 text-center text-[#75695d]"
          role="status"
          aria-live="polite"
        >
          <LoaderCircle aria-hidden="true" size={30} className="animate-spin text-[#71816c]" />
          <p className="text-sm font-medium">
            {entries.length === 0 ? "Loading your memories..." : "Refreshing your memories..."}
          </p>
        </div>
      ) : error ? (
        <section role="alert" className="rounded-2xl border border-[#e8e3d9] bg-[#fffdf8] px-6 py-10 text-center">
          <p className="font-medium">Your entries could not be loaded.</p>
          <p className="mt-2 text-sm text-[#75695d]">{error}</p>
        </section>
      ) : displayedEntries.length === 0 ? (
        <section className="rounded-2xl border border-dashed border-[#d9d2c5] bg-[#fffdf8] px-6 py-12 text-center">
          <p className="text-lg font-medium text-[#3f352b]">
            {hasActiveFilters
              ? "No entries match your search."
              : "Your diary is waiting for its first story."}
          </p>
          <p className="mt-2 text-sm leading-6 text-[#75695d]">
            {hasActiveFilters
              ? "Try another title or adjust your filters."
              : "When you write an entry, it will find a home here."}
          </p>
        </section>
      ) : (
        <section aria-label="Diary entries" className="grid grid-cols-1 gap-4 pb-10 md:grid-cols-2 lg:grid-cols-3">
          {displayedEntries.map((entry) => {
            const moodLabel = typeof entry.mood === "string" ? entry.mood.trim() : "";
            const mood = moodDetails[normalizeMood(moodLabel)] || moodDetails.neutral;
            const entryDate = parseDate(entry.entryDate);
            const lastUpdated = getLastUpdated(entry);

            return (
              <article key={entry._id} className="flex min-h-64 min-w-0 flex-col rounded-2xl border border-[#e8e3d9] bg-[#fffdf8] p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="min-w-0 flex-1 text-lg font-semibold leading-snug">{entry.title}</h3>
                  <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${mood.style}`}>
                    <span aria-hidden="true" className="text-sm leading-none">{mood.emoji}</span>
                    {moodLabel || "Unspecified"}
                  </span>
                </div>
                <p className="mt-4 flex-1 break-words text-sm leading-6 text-[#75695d]">{entry.content}</p>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t border-[#eee9e0] pt-3">
                  <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2 text-xs text-[#75695d]">
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap" aria-label="Entry Date">
                      <CalendarDays aria-hidden="true" size={14} className="shrink-0 text-[#71816c]" />
                      <time dateTime={entryDate?.toISOString()}>
                        {formatEntryDate(entry.entryDate)}
                      </time>
                    </span>
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap" aria-label="Last Updated">
                      <Clock aria-hidden="true" size={14} className="shrink-0 text-[#71816c]" />
                      <time dateTime={lastUpdated?.toISOString()}>
                        {formatLastUpdated(lastUpdated)}
                      </time>
                    </span>
                  </div>
                  <div className="ml-auto flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      aria-label={`Edit ${entry.title}`}
                      onClick={() => onEdit(entry)}
                      className="rounded-lg p-2 text-[#71816c] hover:bg-[#e8eee5]"
                    >
                      <Pencil aria-hidden="true" size={16} />
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete ${entry.title}`}
                      onClick={() => onDelete(entry)}
                      className="rounded-lg p-2 text-[#98746d] hover:bg-[#f3e7e4]"
                    >
                      <Trash2 aria-hidden="true" size={16} />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}
    </main>
  );
}

export default MyEntries;
