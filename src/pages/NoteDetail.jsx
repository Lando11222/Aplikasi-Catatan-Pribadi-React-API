import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import parser from "html-react-parser";
import { getNote } from "../utils/network-data";

function NoteDetail() {
  const { id } = useParams();
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNote = async () => {
      const { error, data } = await getNote(id);
      if (!error) setNote(data);
      setLoading(false);
    };
    fetchNote();
  }, [id]);

  if (loading) return <p>Loading...</p>;

  if (!note) {
    return (
      <div>
        <p>Catatan tidak ditemukan</p>
        <Link to="/">Kembali ke daftar catatan</Link>
      </div>
    );
  }

  return (
    <div className="note-detail">
      <h2>{note.title}</h2>
      <p>{new Date(note.createdAt).toLocaleDateString()}</p>
      <div>{parser(note.body)}</div>

      <Link to="/">Kembali ke daftar catatan</Link>
    </div>
  );
}

export default NoteDetail;
