import { useState } from "react"; // ✅ add this
import Header from "./components/Header";
import NoteInput from "./components/NoteInput";
import Note from "./components/Note";
import Footer from "./components/Footer";
import notes from "./data/notes";
import "./App.css";

function App() {
  const [allNotes, setAllNotes] = useState(notes);
  // Called by NoteInput when user clicks the + button
  const handleAddNote = (newNote) => {
    setAllNotes((prev) => [...prev, { ...newNote, id: Date.now() }]);
  };

  return (
    <div className="min-h-screen bg-gray-100 relative">
      <Header />
      <NoteInput onAddNote={handleAddNote} />
      {allNotes.map((note) => (
        <Note
          allNotes={allNotes}
          key={note.id}
          title={note.title}
          content={note.content}
        />
      ))}
      <Footer />
    </div>
  );
}

export default App;
