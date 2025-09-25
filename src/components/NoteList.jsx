import React from "react";
import { Link } from "react-router-dom";

function NoteList({ notes }) {
  if (!notes || notes.length === 0) return <p>Tidak ada catatan</p>;

  return (
    <ul>
      {notes.map((note) => (
        <li key={note.id}>
          <Link to={`/notes/${note.id}`}>
            <h3>{note.title}</h3>
          </Link>
          <p>{newDate(note.createdAt).toLocaleDateString()}</p>
          <p>{note.body}</p>
        </li>
      ))}
    </ul>
  );
}

export default NoteList;
