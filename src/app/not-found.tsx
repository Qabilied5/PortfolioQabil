import Link from "next/link";

export default function NotFound() {
  return (
    <main className="sec c" style={{ minHeight: "100svh", display: "grid", placeContent: "center" }}>
      <p className="kick">404</p>
      <h2>Halaman tidak ditemukan.</h2>
      <p>
        <Link className="btn" href="/">
          Kembali ke beranda
        </Link>
      </p>
    </main>
  );
}