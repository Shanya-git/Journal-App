
import { useState } from "react";
import { ArrowLeft, Save, BookHeart } from "lucide-react";
import "./CreateEntry.css";

function CreateEntry({ onSave, onCancel }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [mood, setMood] = useState("😊 Happy");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      alert("Please enter title and your thoughts!");
      return;
    }

    const newEntry = {
      title,
      content,
      mood,
      date: "Just now",
      color: "green"
    };

    onSave(newEntry);
  };

  return (
    <div className="create-page">
      <button className="back-btn" onClick={onCancel}>
        <ArrowLeft size={18} /> Back to Dashboard
      </button>

      <div className="create-heading">
        <div className="create-icon">
          <BookHeart size={25} />
        </div>
        <h1>Create a New Entry</h1>
        <p>Write your thoughts, capture your moments.</p>
      </div>

      <form className="entry-form" onSubmit={handleSubmit}>
        <label>Entry Title</label>
        <input
          type="text"
          placeholder="Give your entry a title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label>How are you feeling today?</label>
        <select
          value={mood}
          onChange={(e) => setMood(e.target.value)}
        >
          <option>😊 Happy</option>
          <option>😌 Calm</option>
          <option>😔 Sad</option>
          <option>✨ Motivated</option>
          <option>💚 Grateful</option>
          <option>😴 Tired</option>
        </select>

        <label>Your Thoughts</label>
        <textarea
          rows="9"
          placeholder="Dear diary, today..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <div className="form-footer">
          <button
            type="button"
            className="cancel-btn"
            onClick={onCancel}
          >
            Cancel
          </button>

          <button type="submit" className="save-btn">
            <Save size={18} /> Save Entry
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateEntry;
