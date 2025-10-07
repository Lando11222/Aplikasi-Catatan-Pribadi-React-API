import React, { useState, useEffect, useContext } from "react";
import NoteList from "../components/NoteList";
import { Link } from "react-router-dom";
import {
  getArchivedNotes,
  unarchiveNote,
  deleteNote,
} from "../utils/network-data";
import { LanguageContext } from "../contexts/LanguageContext";

function ArchivedPage() {
  const [archivedNotes, setArchivedNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const { language } = useContext(LanguageContext);

  const fetchArchived = async () => {
    setLoading(true);
    const { error, data } = await getArchivedNotes();
    if (!error) setArchivedNotes(data);
    setLoading(false);
  };

  const handleUnarchive = async (id) => {
    await unarchiveNote(id);
    fetchArchived();
  };

  const handleDelete = async (id) => {
    await deleteNote(id);
    fetchArchived();
  };

  useEffect(() => {
    fetchArchived();
  }, []);

  if (loading) return <p>{language === "id" ? "Memuat..." : "Loading..."}</p>;

  if (archivedNotes.length === 0) {
    return (
      <div className="archived-page-empty">
        <p>{language === "id" ? "Arsip Kosong" : "No Archived Notes"}</p>
        <Link className="back-button" to="/">
          {language === "id"
            ? "Kembali ke Daftar Catatan"
            : "Back to Notes List"}
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1>{language === "id" ? "Catatan Arsip" : "Archived Notes"}</h1>
      <NoteList
        notes={archivedNotes}
        onDelete={handleDelete}
        onUnarchive={handleUnarchive}
      />
    </div>
  );
}

export default ArchivedPage;
