import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { LanguageContext } from "../contexts/LanguageContext";

function NoteList({ notes, onDelete, onArchive, onUnarchive }) {
  const { language } = useContext(LanguageContext);

  if (!notes || notes.length === 0)
    return (
      <p>{language === "id" ? "Tidak ada catatan" : "No notes available"}</p>
    );

  return (
    <ul>
      {notes.map((note) => (
        <li key={note.id}>
          <Link to={`/notes/${note.id}`}>
            <h3>{note.title}</h3>
          </Link>
          <p>{new Date(note.createdAt).toLocaleDateString()}</p>
          <p>{note.body}</p>

          <button onClick={() => onDelete(note.id)}>
            {language === "id" ? "Hapus" : "Delete"}
          </button>
          {note.archived ? (
            <button onClick={() => onUnarchive(note.id)}>
              {language === "id" ? "Batalkan Arsip" : "Unarchive"}
            </button>
          ) : (
            <button onClick={() => onArchive(note.id)}>
              {language === "id" ? "Arsipkan" : "Archive"}
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}

export default NoteList;
