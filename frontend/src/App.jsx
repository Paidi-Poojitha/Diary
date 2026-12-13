import { useCallback, useEffect, useRef, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import api from "./services/api.js";
import MainLayout from "./layouts/MainLayout.jsx";
import Home from "./pages/Home.jsx";
import MyEntries from "./pages/MyEntries.jsx";
import NewEntry from "./pages/NewEntry.jsx";

function App() {
  const [entries, setEntries] = useState([]);
  const [filters, setFilters] = useState({
    search: "",
    mood: "all",
    date: "all",
    sort: "latest",
  });
  const [editingEntry, setEditingEntry] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [allEntries, setAllEntries] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const latestRequest = useRef(0);
  const latestAllEntriesRequest = useRef(0);

  const loadEntries = useCallback(async () => {
    const requestId = latestRequest.current + 1;
    latestRequest.current = requestId;
    setIsLoading(true);
    setLoadError("");

    try {
      const { data } = await api.get("/diaries", {
        params: {
          search: filters.search,
          mood: "all",
          date: filters.date,
          sort: filters.sort,
        },
      });
      if (latestRequest.current === requestId) {
        setEntries(data.data);
      }
    } catch (error) {
      if (latestRequest.current === requestId) {
        const message = error.response?.data?.message || "Could not load diary entries.";
        setLoadError(message);
      }
    } finally {
      if (latestRequest.current === requestId) {
        setIsLoading(false);
      }
    }
  }, [filters.search, filters.date, filters.sort]);

  const loadAllEntries = useCallback(async () => {
    const requestId = latestAllEntriesRequest.current + 1;
    latestAllEntriesRequest.current = requestId;

    try {
      const { data } = await api.get("/diaries", {
        params: { search: "", mood: "all", date: "all", sort: "latest" },
      });
      if (latestAllEntriesRequest.current === requestId) {
        setAllEntries(data.data);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not load diary statistics.");
    }
  }, []);

  useEffect(() => {
    loadEntries();
  }, [loadEntries]);

  useEffect(() => {
    loadAllEntries();
  }, [loadAllEntries]);

  useEffect(() => {
    if (isFormOpen) {
      document.getElementById("entry-form")?.scrollIntoView({ behavior: "smooth" });
    }
  }, [isFormOpen, editingEntry]);

  const toggleAddForm = () => {
    if (isFormOpen) {
      setIsFormOpen(false);
      setEditingEntry(null);
      return;
    }

    setEditingEntry(null);
    setIsFormOpen(true);
  };

  const saveEntry = async (entry) => {
    try {
      if (editingEntry) {
        await api.put(`/diaries/${editingEntry._id}`, entry);
        toast.success("Diary entry updated.");
      } else {
        await api.post("/diaries", entry);
        toast.success("Diary entry saved.");
      }

      setIsFormOpen(false);
      setEditingEntry(null);
      await Promise.all([loadEntries(), loadAllEntries()]);
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not save your diary entry.");
      return false;
    }
  };

  const deleteEntry = async (entry) => {
    if (!window.confirm(`Delete "${entry.title}"? This cannot be undone.`)) {
      return;
    }

    try {
      await api.delete(`/diaries/${entry._id}`);
      toast.success("Diary entry deleted.");
      if (editingEntry?._id === entry._id) {
        setEditingEntry(null);
        setIsFormOpen(false);
      }
      await Promise.all([loadEntries(), loadAllEntries()]);
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not delete the diary entry.");
    }
  };

  const startEditing = (entry) => {
    setEditingEntry(entry);
    setIsFormOpen(true);
  };

  const cancelEditing = () => {
    setIsFormOpen(false);
    setEditingEntry(null);
  };

  return (
    <>
      <MainLayout onNewEntry={toggleAddForm}>
        <Home
          entries={allEntries}
          onNewEntry={toggleAddForm}
          isFormOpen={isFormOpen}
        />
        {isFormOpen && (
          <NewEntry
            entry={editingEntry}
            onSave={saveEntry}
            onCancel={cancelEditing}
          />
        )}
        <MyEntries
          entries={entries}
          filters={filters}
          onFiltersChange={setFilters}
          onEdit={startEditing}
          onDelete={deleteEntry}
          isLoading={isLoading}
          error={loadError}
        />
      </MainLayout>
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}

export default App;
