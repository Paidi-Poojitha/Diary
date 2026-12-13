import { BookOpen, CalendarDays, CalendarRange, CalendarClock, ArrowRight } from "lucide-react";

const statisticsCards = [
  { label: "Total Entries", icon: BookOpen, key: "total" },
  { label: "This Year", icon: CalendarDays, key: "year" },
  { label: "This Month", icon: CalendarRange, key: "month" },
  { label: "This Week", icon: CalendarClock, key: "week" },
];

function getLocalEntryDate(value) {
  if (
    typeof value !== "string" ||
    !/^\d{4}-\d{2}-\d{2}(?:$|T)/.test(value) ||
    Number.isNaN(new Date(value).getTime())
  ) {
    return null;
  }

  const [year, month, day] = value.slice(0, 10).split("-").map(Number);
  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }

  return date;
}

function getStatistics(entries) {
  const today = new Date();
  const monday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const daysSinceMonday = (monday.getDay() + 6) % 7;
  monday.setDate(monday.getDate() - daysSinceMonday);
  const nextMonday = new Date(monday);
  nextMonday.setDate(nextMonday.getDate() + 7);

  const validDates = entries
    .map((entry) => getLocalEntryDate(entry.entryDate))
    .filter(Boolean);

  return {
    total: entries.length,
    year: validDates.filter((date) => date.getFullYear() === today.getFullYear()).length,
    month: validDates.filter(
      (date) =>
        date.getFullYear() === today.getFullYear() &&
        date.getMonth() === today.getMonth(),
    ).length,
    week: validDates.filter((date) => date >= monday && date < nextMonday).length,
  };
}

function Home({ entries, onNewEntry, isFormOpen }) {
  const statistics = getStatistics(entries);
  const currentDate = new Intl.DateTimeFormat("en", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date());

  return (
    <main id="home" className="mx-auto w-full max-w-6xl scroll-mt-6 px-4 py-8 text-[#3f352b] sm:px-8 sm:py-10 lg:py-12">
      <section className="flex flex-col justify-between gap-6 border-b border-[#e8e3d9] pb-8 sm:flex-row sm:items-end sm:gap-10 sm:pb-9">
        <div className="max-w-2xl">
          <p className="mb-3 text-sm font-medium tracking-wide text-[#71816c]">
            {currentDate}
          </p>
          <h1 className="max-w-xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Welcome to your little corner of memories.
          </h1>
          <p className="mt-3 max-w-xl leading-7 text-[#75695d]">
            Take a moment for yourself. A few honest words today can become a
            memory you will be glad to revisit.
          </p>
        </div>
        <button
          type="button"
          onClick={onNewEntry}
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start rounded-full bg-[#71816c] px-5 text-sm font-medium text-white hover:bg-[#5f705a] focus:outline-none focus:ring-2 focus:ring-[#71816c] focus:ring-offset-2 sm:self-auto"
        >
          {isFormOpen ? "Close Entry Form" : "Add New Entry"}
          <ArrowRight aria-hidden="true" size={17} />
        </button>
      </section>

      <section
        aria-label="Diary statistics"
        className="grid grid-cols-1 gap-4 pt-7 sm:grid-cols-2 lg:grid-cols-4"
      >
        {statisticsCards.map(({ label, icon: Icon, key }) => {
          return (
            <article
              key={label}
              className="flex min-h-28 items-center gap-4 rounded-2xl border border-[#e8e3d9] bg-[#fffdf8] px-5 py-5 sm:px-6"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#e8eee5] text-[#64765f]">
                <Icon aria-hidden="true" size={20} strokeWidth={1.8} />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-medium text-[#75695d]">{label}</p>
                <p className="mt-2 text-3xl font-semibold leading-none">{statistics[key]}</p>
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
}

export default Home;
