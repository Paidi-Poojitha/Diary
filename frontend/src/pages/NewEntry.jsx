import { useEffect, useState } from "react";

const moods = [
  "Happy",
  "Sad",
  "Excited",
  "Neutral",
  "Grateful",
  "Stressed",
  "Motivated",
  "Peaceful",
  "Reflective",
];

function getToday() {
  const today = new Date();
  const offset = today.getTimezoneOffset();
  return new Date(today.getTime() - offset * 60 * 1000).toISOString().slice(0, 10);
}

function getEntryMood(value) {
  return moods.find((mood) => mood.toLowerCase() === String(value).toLowerCase()) || "Neutral";
}

function NewEntry({ entry, onSave, onCancel }) {
  const [form, setForm] = useState({
    title: "",
    content: "",
    mood: "Neutral",
    entryDate: getToday(),
  });
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setForm({
      title: entry?.title || "",
      content: entry?.content || "",
      mood: getEntryMood(entry?.mood),
      entryDate: entry?.entryDate
        ? String(entry.entryDate).slice(0, 10)
        : getToday(),
    });
  }, [entry]);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSaving(true);
    try {
      const saved = await onSave({
        ...form,
        entryDate: new Date(`${form.entryDate}T12:00:00`).toISOString(),
      });
      if (saved && !entry) {
        setForm({ title: "", content: "", mood: "Neutral", entryDate: getToday() });
      }
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <main id="entry-form" className="mx-auto w-full max-w-6xl scroll-mt-6 px-4 py-8 text-[#3f352b] sm:px-8 sm:py-10">
      <section className="rounded-2xl border border-[#e8e3d9] bg-[#fffdf8] p-5 sm:p-8">
        <p className="text-sm font-medium tracking-wide text-[#71816c]">
          {entry ? "Update a memory" : "Make a little space for today"}
        </p>
        <h2 className="mt-1 text-2xl font-semibold tracking-tight">
          {entry ? "Edit diary entry" : "Write a new entry"}
        </h2>
        <form className="mt-6 grid gap-5" onSubmit={handleSubmit}>
          <label className="grid gap-2 text-sm font-medium">
            Title
            <input
              required
              maxLength={120}
              name="title"
              value={form.title}
              onChange={handleChange}
              className="h-12 rounded-xl border border-[#e8e3d9] bg-white px-4 font-normal outline-none focus:border-[#aab6a5] focus:ring-2 focus:ring-[#e8eee5]"
              placeholder="A title for this moment"
            />
          </label>
          <label className="grid gap-2 text-sm font-medium">
            Your entry
            <textarea
              required
              name="content"
              rows="5"
              value={form.content}
              onChange={handleChange}
              className="rounded-xl border border-[#e8e3d9] bg-white px-4 py-3 font-normal leading-6 outline-none focus:border-[#aab6a5] focus:ring-2 focus:ring-[#e8eee5]"
              placeholder="Write what is on your mind..."
            />
          </label>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-medium">
              Mood
              <select
                name="mood"
                value={form.mood}
                onChange={handleChange}
                className="h-12 rounded-xl border border-[#e8e3d9] bg-white px-4 font-normal outline-none focus:border-[#aab6a5] focus:ring-2 focus:ring-[#e8eee5]"
              >
                {moods.map((mood) => <option key={mood} value={mood}>{mood}</option>)}
              </select>
            </label>
            <label className="grid gap-2 text-sm font-medium">
              Entry date
              <input
                required
                type="date"
                name="entryDate"
                value={form.entryDate}
                onChange={handleChange}
                className="h-12 rounded-xl border border-[#e8e3d9] bg-white px-4 font-normal outline-none focus:border-[#aab6a5] focus:ring-2 focus:ring-[#e8eee5]"
              />
            </label>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={isSaving}
              className="min-h-11 rounded-full bg-[#71816c] px-6 text-sm font-medium text-white hover:bg-[#5f705a] disabled:cursor-wait disabled:opacity-60"
            >
              {isSaving ? "Saving..." : entry ? "Save Changes" : "Save Entry"}
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="min-h-11 rounded-full border border-[#e8e3d9] px-6 text-sm font-medium text-[#62594f] hover:bg-[#f1eee6]"
            >
              Cancel
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}

export default NewEntry;
