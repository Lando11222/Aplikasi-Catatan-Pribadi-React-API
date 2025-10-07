import React, { useState, useEffect, useContext } from "react";
import NoteList from "../components/NoteList";
import { Link, useSearchParams } from "react-router-dom";
import {
  getActiveNotes,
  archiveNote,
  unarchiveNote,
  deleteNote,
} from "../utils/network-data";
import { LanguageContext } from "../contexts/LanguageContext";

function HomePageWrapper() {
  const [notes, setNotes] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const { language, toggleLanguage } = useContext(LanguageContext);

  const keyword = searchParams.get("search") || "";

  function changeSearchParams(keyword) {
    if (keyword) setSearchParams({ search: keyword });
    else setSearchParams({});
  }

  const fetchNotes = async () => {
    setLoading(true);
    const { error, data } = await getActiveNotes();
    if (!error) setNotes(data);
    setLoading(false);
  };

  const handleArchive = async (id) => {
    await archiveNote(id);
    fetchNotes();
  };

  const handleUnarchive = async (id) => {
    await unarchiveNote(id);
    fetchNotes();
  };

  const handleDelete = async (id) => {
    await deleteNote(id);
    fetchNotes();
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(keyword.toLowerCase())
  );

  if (loading)
    return (
      <p>{language === "id" ? "Memuat catatan..." : "Loading notes..."}</p>
    );

  return (
    <div className="homepage">
      <h1>{language === "id" ? "Daftar Catatan" : "Notes List"}</h1>

      <input
        type="text"
        placeholder={language === "id" ? "Cari catatan..." : "Search notes..."}
        value={keyword}
        onChange={(e) => changeSearchParams(e.target.value)}
      />
      <Link to="/notes/new">
        {language === "id" ? "+Tambah Catatan  " : "+ Add Note "}
      </Link>
      <Link to="/archives">
        {language === "id" ? " Lihat Arsip " : "View Archive "}
      </Link>
      <NoteList
        notes={filteredNotes}
        onArchive={handleArchive}
        onUnarchive={handleUnarchive}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default HomePageWrapper;
