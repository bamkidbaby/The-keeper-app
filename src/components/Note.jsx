import Card from "./Card";
export default function Note({ allNotes }) {
  return (
    <div className="py-4 grid grid-auto-rows md:grid-cols-4">
      {allNotes.map((note) => (
        <Card key={note.id} name={note.title} content={note.content} />
      ))}
    </div>
  );
}
