import React from "react";
import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div>
      <h1>404</h1>
      <h2>Halaman Tidak Ditemukan</h2>
      <p>Maaf, halaman yang tuju tidak tersedia.</p>
      <Link to="/">Kembali ke Daftar Catatan</Link>
    </div>
  );
}

export default NotFoundPage;
