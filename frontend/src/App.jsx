
import {
  LayoutDashboard,
  BookOpen,
  Plus,
  CalendarDays,
  Heart,
  Settings,
  PenLine,
  Sparkles,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

import Navbar from "./components/Navbar";
import "./App.css";
import { useState } from "react";
import CreateEntry from "./pages/CreateEntry";
import Login from "./pages/Login";
import Register from "./pages/Register";
import axios from "axios";

// Convert a date into YYYY-MM-DD format
const getDateKey = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

function App() {
  const [authCredentials, setAuthCredentials] = useState(null);
  const [showRegister, setShowRegister] = useState(false);
  const [showLogin, setShowLogin] = useState(true);
  const [showCreate, setShowCreate] = useState(false);

  const [selectedEntry, setSelectedEntry] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [journalEntries, setJournalEntries] = useState([]);
  const [favouriteIds, setFavouriteIds] = useState([]);

  const [activeTab, setActiveTab] = useState("Dashboard");
  const [calendarMonth, setCalendarMonth] = useState(new Date());
  const [selectedCalendarDate, setSelectedCalendarDate] = useState(new Date());
  const [darkMode, setDarkMode] = useState(
  () => localStorage.getItem("journalDarkMode") === "true"
);

const toggleDarkMode = () => {
  setDarkMode((previous) => {
    const updated = !previous;
    localStorage.setItem("journalDarkMode", String(updated));
    return updated;
  });
};
  // Favourite storage key for the logged-in user
  const getFavouriteKey = (username) => `journalFavourites_${username}`;

  // REGISTER USER
  const handleRegister = async ({ username, password }) => {
    try {
      await axios.post(
        "https://journal-app-backend-1r1h.onrender.com/journal/public/create-user",
        {
          userName: username,
          password: password
        }
      );

      alert("Account created successfully!");
      setShowRegister(false);
      setShowLogin(true);
    } catch (error) {
      console.error("Registration error:", error);

      if (error.response) {
        alert("Registration failed: " + error.response.status);
      } else {
        alert("Cannot connect to backend.");
      }
    }
  };

  // LOGIN USER AND FETCH ENTRIES
  const handleLogin = async ({ username, password }) => {
    try {
      const credentials = { username, password };

      const response = await axios.get(
        "https://journal-app-backend-1r1h.onrender.com/journal/journal",
        {
          auth: credentials
        }
      );

      setAuthCredentials(credentials);
      setJournalEntries(response.data || []);

      // Load saved favourites for this user
      try {
        const saved = JSON.parse(
          localStorage.getItem(getFavouriteKey(username)) || "[]"
        );
        setFavouriteIds(Array.isArray(saved) ? saved : []);
      } catch {
        setFavouriteIds([]);
      }

      setActiveTab("Dashboard");
      setShowLogin(false);
      setShowRegister(false);

      alert("Login successful!");
    } catch (error) {
      console.error("Login error:", error);

      if (error.response?.status === 401) {
        alert("Invalid username or password!");
      } else {
        alert("Login failed. Please check your backend.");
      }
    }
  };

  // CREATE JOURNAL ENTRY
  const handleSaveEntry = async (newEntry) => {
    try {
      const response = await axios.post(
        "https://journal-app-backend-1r1h.onrender.com/journal/journal",
        {
          title: newEntry.title,
          content: newEntry.content
        },
        {
          auth: authCredentials
        }
      );

      setJournalEntries((previous) => [
        response.data,
        ...previous
      ]);

      alert("Journal entry saved successfully!");
      setShowCreate(false);
      setActiveTab("My Entries");
    } catch (error) {
      console.error("Save entry error:", error);
      alert("Could not save entry.");
    }
  };

  // DELETE JOURNAL ENTRY
  const handleDeleteEntry = async (id) => {
    if (!window.confirm("Are you sure you want to delete this entry?")) {
      return;
    }

    try {
      await axios.delete(
        `https://journal-app-backend-1r1h.onrender.com/journal/journal/id/${id}`,
        {
          auth: authCredentials
        }
      );

      setJournalEntries((previous) =>
        previous.filter((entry) => entry.id !== id)
      );

      const updatedFavourites = favouriteIds.filter(
        (item) => item !== id
      );

      setFavouriteIds(updatedFavourites);

      if (authCredentials?.username) {
        localStorage.setItem(
          getFavouriteKey(authCredentials.username),
          JSON.stringify(updatedFavourites)
        );
      }

      if (selectedEntry?.id === id) {
        setSelectedEntry(null);
      }

      alert("Entry deleted successfully!");
    } catch (error) {
      console.error("Delete error:", error);

      alert(
        "Delete failed! Status: " +
        (error.response?.status || "Network Error")
      );
    }
  };

  // EDIT JOURNAL ENTRY
  const handleEditEntry = async (entry) => {
    const newTitle = window.prompt(
      "Enter new title:",
      entry.title
    );

    if (newTitle === null || !newTitle.trim()) return;

    const newContent = window.prompt(
      "Enter new content:",
      entry.content
    );

    if (newContent === null || !newContent.trim()) return;

    try {
      const response = await axios.put(
        `https://journal-app-backend-1r1h.onrender.com/journal/journal/id/${entry.id}`,
        {
          title: newTitle,
          content: newContent
        },
        {
          auth: authCredentials
        }
      );

      setJournalEntries((previous) =>
        previous.map((item) =>
          item.id === entry.id ? response.data : item
        )
      );

      if (selectedEntry?.id === entry.id) {
        setSelectedEntry(response.data);
      }

      alert("Entry updated successfully!");
    } catch (error) {
      console.error("Edit error:", error);
      alert("Could not update entry.");
    }
  };

  // ADD OR REMOVE FAVOURITE
  const toggleFavourite = (id) => {
    const updatedFavourites = favouriteIds.includes(id)
      ? favouriteIds.filter((item) => item !== id)
      : [...favouriteIds, id];

    setFavouriteIds(updatedFavourites);

    if (authCredentials?.username) {
      localStorage.setItem(
        getFavouriteKey(authCredentials.username),
        JSON.stringify(updatedFavourites)
      );
    }
  };

  // LOGOUT
  const handleLogout = () => {
    setAuthCredentials(null);
    setJournalEntries([]);
    setFavouriteIds([]);
    setSearchQuery("");
    setShowCreate(false);
    setShowRegister(false);
    setShowLogin(true);
    setActiveTab("Dashboard");
    setSelectedEntry(null);

    alert("Logged out successfully!");
  };

  // SEARCH
  const filteredEntries = journalEntries.filter((entry) =>
    entry.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    entry.content?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // FAVOURITE ENTRIES
  const favouriteEntries = filteredEntries.filter((entry) =>
    favouriteIds.includes(entry.id)
  );

  // DASHBOARD STATISTICS
  const currentDate = new Date();

  const totalEntries = journalEntries.length;

  const entriesThisMonth = journalEntries.filter((entry) => {
    if (!entry.date) return false;

    const entryDate = new Date(entry.date);

    return (
      entryDate.getMonth() === currentDate.getMonth() &&
      entryDate.getFullYear() === currentDate.getFullYear()
    );
  }).length;

  const totalWords = journalEntries.reduce((total, entry) => {
    return (
      total +
      (entry.content?.trim().split(/\s+/).filter(Boolean).length || 0)
    );
  }, 0);

  // CALENDAR DATA
  const year = calendarMonth.getFullYear();
  const month = calendarMonth.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const calendarDays = Array.from(
    { length: firstDay + daysInMonth },
    (_, index) =>
      index < firstDay
        ? null
        : new Date(year, month, index - firstDay + 1)
  );

  const selectedDayEntries = journalEntries.filter((entry) => {
    if (!entry.date) return false;

    return (
      getDateKey(new Date(entry.date)) ===
      getDateKey(selectedCalendarDate)
    );
  });

  const changeMonth = (amount) => {
    const newMonth = new Date(year, month + amount, 1);
    setCalendarMonth(newMonth);
    setSelectedCalendarDate(newMonth);
  };

  // REUSABLE ENTRY CARDS
  const renderEntries = (entries) => {
    if (entries.length === 0) {
      return (
        <div className="empty-state">
          <BookOpen size={40} />
          <h3>No entries found!</h3>
          <p>
            {activeTab === "Favourites"
              ? "Save an entry using the Favourite button to see it here."
              : "Start writing your first memory today."}
          </p>
        </div>
      );
    }

    return entries.map((entry, index) => (
      <article
        className="entry-card"
        key={entry.id || index}
      >
        <div className={`entry-decoration ${entry.color || "green"}`}>
          <PenLine size={20} />
        </div>

        <p className="entry-date">
          {entry.date
            ? new Date(entry.date).toLocaleString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit"
              })
            : "Recently"}
        </p>

        <h3>{entry.title}</h3>

        <p className="entry-content">
          {entry.content}
        </p>

        <div className="entry-footer">
          <button
            className="read-btn"
            onClick={() => setSelectedEntry(entry)}
          >
            Read More
          </button>

          <span className="mood-tag">
            {entry.mood || "📝 Journal"}
          </span>

          <button
            className="read-btn"
            onClick={() => toggleFavourite(entry.id)}
          >
            <Heart
              size={16}
              fill={
                favouriteIds.includes(entry.id)
                  ? "currentColor"
                  : "none"
              }
            />
            {favouriteIds.includes(entry.id) ? "Saved" : "Favourite"}
          </button>

          <button
            className="read-btn"
            onClick={() => handleEditEntry(entry)}
          >
            Edit
          </button>

          <button
            className="read-btn"
            onClick={() => handleDeleteEntry(entry.id)}
          >
            Delete
          </button>
        </div>
      </article>
    ));
  };

  return (
    <div className={`app ${darkMode ? "dark-mode" : ""}`}>

      {/* NAVBAR */}
      {!showLogin && !showRegister && !showCreate && (
        <Navbar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />
      )}

      {/* LOGIN */}
      {showLogin ? (
        <Login
          onLogin={handleLogin}
          onRegister={() => {
            setShowLogin(false);
            setShowRegister(true);
          }}
        />
      ) : showRegister ? (
        <Register
          onRegister={handleRegister}
          onBackToLogin={() => {
            setShowRegister(false);
            setShowLogin(true);
          }}
        />
      ) : showCreate ? (
        <CreateEntry
          onSave={handleSaveEntry}
          onCancel={() => setShowCreate(false)}
        />
      ) : (
        <div className="dashboard-layout">

          {/* SIDEBAR */}
          <aside className="sidebar">
            <p className="menu-heading">MENU</p>

            <button
              className={`side-link ${activeTab === "Dashboard" ? "active" : ""}`}
              onClick={() => setActiveTab("Dashboard")}
            >
              <LayoutDashboard size={19} />
              Dashboard
            </button>

            <button
              className={`side-link ${activeTab === "My Entries" ? "active" : ""}`}
              onClick={() => setActiveTab("My Entries")}
            >
              <BookOpen size={19} />
              My Entries
            </button>

            <button
              className={`side-link ${activeTab === "Calendar" ? "active" : ""}`}
              onClick={() => setActiveTab("Calendar")}
            >
              <CalendarDays size={19} />
              Calendar
            </button>

            <button
              className={`side-link ${activeTab === "Favourites" ? "active" : ""}`}
              onClick={() => setActiveTab("Favourites")}
            >
              <Heart size={19} />
              Favourites
            </button>

            <div className="sidebar-bottom">
              <button
                className={`side-link ${activeTab === "Settings" ? "active" : ""}`}
                onClick={() => setActiveTab("Settings")}
              >
                <Settings size={19} />
                Settings
              </button>
              <button
  className="side-link"
  onClick={toggleDarkMode}
>
  {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
</button>
              <button
                className="side-link"
                onClick={handleLogout}
              >
                Logout
              </button>

              <div className="sidebar-note">
                <Sparkles size={20} />
                <h4>Your little space</h4>
                <p>
                  A safe place for your thoughts, memories and dreams.
                </p>
              </div>
            </div>
          </aside>

          {/* MAIN CONTENT */}
          <main className="main-content">

            {/* DASHBOARD */}
            {activeTab === "Dashboard" && (
              <>
                <section className="welcome-section">
                  <div>
                    <p className="welcome-date">
                      YOUR PERSONAL SPACE
                    </p>

                    <h1>
                      Good evening! <span>🌿</span>
                    </h1>

                    <p className="welcome-text">
                      Take a moment for yourself.
                      Your thoughts deserve a place.
                    </p>
                  </div>

                  <button
                    className="new-entry-btn"
                    onClick={() => setShowCreate(true)}
                  >
                    <Plus size={19} />
                    New Entry
                  </button>
                </section>

                <section className="stats-grid">
                  <div className="stat-card">
                    <div className="stat-icon green-icon">
                      <BookOpen size={22} />
                    </div>
                    <p>Total Entries</p>
                    <h2>{totalEntries}</h2>
                    <span>Your memories collection</span>
                  </div>

                  <div className="stat-card">
                    <div className="stat-icon peach-icon">
                      <CalendarDays size={22} />
                    </div>
                    <p>This Month</p>
                    <h2>{entriesThisMonth}</h2>
                    <span>Entries written this month</span>
                  </div>

                  <div className="stat-card">
                    <div className="stat-icon purple-icon">
                      <Heart size={22} />
                    </div>
                    <p>Total Words</p>
                    <h2>{totalWords}</h2>
                    <span>Words written in your journal</span>
                  </div>
                </section>

                <section className="entries-section">
                  <div className="section-heading">
                    <div>
                      <h2>Recent Entries</h2>
                      <p>Your latest thoughts and memories</p>
                    </div>

                    <button
                      className="view-all-btn"
                      onClick={() => setActiveTab("My Entries")}
                    >
                      View All
                    </button>
                  </div>

                  <div className="entries-grid">
                    {renderEntries(filteredEntries)}
                  </div>
                </section>

                <section className="quote-card">
                  <Sparkles size={23} />
                  <div>
                    <h3>A gentle reminder</h3>
                    <p>
                      "Every page you write is a little piece of your story."
                    </p>
                  </div>
                </section>
              </>
            )}

            {/* MY ENTRIES */}
            {activeTab === "My Entries" && (
              <section className="entries-section">
                <div className="section-heading">
                  <div>
                    <h2>My Entries 📖</h2>
                    <p>All your journal memories in one place.</p>
                  </div>

                  <button
                    className="new-entry-btn"
                    onClick={() => setShowCreate(true)}
                  >
                    <Plus size={18} />
                    New Entry
                  </button>
                </div>

                <div className="entries-grid">
                  {renderEntries(filteredEntries)}
                </div>
              </section>
            )}

            {/* FAVOURITES */}
            {activeTab === "Favourites" && (
              <section className="entries-section">
                <div className="section-heading">
                  <div>
                    <h2>My Favourites <Heart size={21} /></h2>
                    <p>Your specially saved memories.</p>
                  </div>
                </div>

                <div className="entries-grid">
                  {renderEntries(favouriteEntries)}
                </div>
              </section>
            )}

            {/* CALENDAR */}
            {activeTab === "Calendar" && (
              <section className="calendar-section">
                <div className="section-heading">
                  <div>
                    <h2>Journal Calendar 📅</h2>
                    <p>Choose a date to see your memories.</p>
                  </div>
                </div>

                <div className="calendar-card">
                  <div className="calendar-header">
                    <button
                      className="calendar-nav"
                      onClick={() => changeMonth(-1)}
                    >
                      <ChevronLeft />
                    </button>

                    <h2>
                      {calendarMonth.toLocaleString("en-IN", {
                        month: "long",
                        year: "numeric"
                      })}
                    </h2>

                    <button
                      className="calendar-nav"
                      onClick={() => changeMonth(1)}
                    >
                      <ChevronRight />
                    </button>
                  </div>

                  <div className="calendar-grid">
                    {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                      (day) => (
                        <div className="calendar-weekday" key={day}>
                          {day}
                        </div>
                      )
                    )}

                    {calendarDays.map((date, index) => {
                      if (!date) {
                        return (
                          <div
                            className="calendar-day empty"
                            key={`empty-${index}`}
                          />
                        );
                      }

                      const dateKey = getDateKey(date);

                      const hasEntry = journalEntries.some((entry) => {
                        if (!entry.date) return false;
                        return (
                          getDateKey(new Date(entry.date)) === dateKey
                        );
                      });

                      const isSelected =
                        getDateKey(selectedCalendarDate) === dateKey;

                      return (
                        <button
                          key={dateKey}
                          className={`calendar-day ${isSelected ? "selected" : ""} ${hasEntry ? "has-entry" : ""}`}
                          onClick={() => setSelectedCalendarDate(date)}
                        >
                          {date.getDate()}
                          {hasEntry && <span className="calendar-dot" />}
                        </button>
                      );
                    })}
                  </div>

                  <div className="calendar-legend">
                    <span className="calendar-dot" />
                    Date with journal entry
                  </div>
                </div>

                <div className="calendar-entries">
                  <h3>
                    Entries for{" "}
                    {selectedCalendarDate.toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "long",
                      year: "numeric"
                    })}
                  </h3>

                  <div className="entries-grid">
                    {renderEntries(selectedDayEntries)}
                  </div>
                </div>
              </section>
            )}

            {/* SETTINGS */}
            {activeTab === "Settings" && (
              <section className="entries-section">
                <div className="section-heading">
                  <div>
                    <h2>Settings</h2>
                    <p>Manage your journal session.</p>
                  </div>
                </div>

                <div className="stat-card">
                  <h3>Account</h3>
                  <p>
                    Logged in as: {authCredentials?.username}
                  </p>
                  <button
                    className="read-btn"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </div>
              </section>
            )}

            {/* READ MORE MODAL */}
            {selectedEntry && (
              <div className="entry-modal-overlay">
                <div className="entry-modal">
                  <button
                    className="modal-close"
                    onClick={() => setSelectedEntry(null)}
                  >
                    ✕
                  </button>

                  <h2>{selectedEntry.title}</h2>

                  <p className="entry-date">
                    {selectedEntry.date
                      ? new Date(selectedEntry.date).toLocaleString("en-IN")
                      : "Recently"}
                  </p>

                  <div className="modal-content">
                    {selectedEntry.content}
                  </div>

                  <button
                    className="save-btn"
                    onClick={() => setSelectedEntry(null)}
                  >
                    Close
                  </button>
                </div>
              </div>
            )}

          </main>
        </div>
      )}
    </div>
  );
}

export default App;
