import { useState } from "react";
const emptyNote = { title: "", content: "" };

export default function NoteInput({ onAddNote }) {
  // inputNote tracks what the user is currently typing in the form
  const [inputNote, setInputNote] = useState(emptyNote);
  const handleChange = (e) => {
    const { name, value } = e.target;
    // Update only the field that changed, keep the other one as is
    setInputNote((prev) => ({ ...prev, [name]: value }));
  };
  // Runs when the user clicks the + button
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputNote.title && !inputNote.content) return;
    // Send the new note up to the parent (App.jsx) to be saved
    onAddNote(inputNote);
    setInputNote(emptyNote);
  };

  return (
    <div className="px-4 mt-4 relative">
      <form
        className="py-8 w-full shadow-sm rounded-lg"
        onSubmit={handleSubmit}
      >
        <input
          type="text"
          name="title"
          value={inputNote.title}
          onChange={handleChange}
          placeholder="Title"
          className="w-full py-2 px-4 text-lg focus:outline-none"
        />
        <input
          type="text"
          name="content"
          value={inputNote.content}
          onChange={handleChange}
          className="w-full py-6 px-4 text-sm focus:outline-none"
          placeholder="Take a note"
        />
        <button
          type="submit"
          className="absolute right-8 w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center cursor-pointer hover:bg-yellow-500 transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-6 h-6 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="3"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 5v14m-7-7h14"
            />
          </svg>
        </button>
      </form>
    </div>
  );
}
