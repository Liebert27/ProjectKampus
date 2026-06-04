import { Link } from "react-router-dom";
import { TbError404 } from "react-icons/tb"; // Gunakan react-icons agar konsisten dengan Sidebar

export default function NotFound() {
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center text-center p-5">
      {/* Icon atau Ilustrasi */}
      <PageHeader/> 
      <div className="relative mb-6">
        <TbError404 className="text-[150px] text-green-200 animate-pulse" />
        <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-4xl font-extrabold text-hijau">Oops!</span>
        </div>
      </div>

      {/* Teks Pesan */}
      <h1 className="text-3xl font-bold text-gray-800 mb-2">
        Halaman Tidak Ditemukan
      </h1>
      <p className="text-gray-500 mb-8 max-w-md">
        Maaf, halaman yang Anda cari tidak tersedia atau telah dipindahkan. 
        Silakan kembali ke Dashboard untuk melanjutkan aktivitas Anda.
      </p>

      {/* Tombol Kembali */}
      <Link
        to="/"
        className="flex items-center px-6 py-3 bg-hijau text-white font-bold rounded-xl shadow-lg hover:bg-green-700 transition-all transform hover:scale-105"
      >
        Kembali ke Dashboard
      </Link>

      {/* Tambahan visual dekoratif di pojok (opsional) */}
      <div className="mt-12 text-gray-300 font-medium italic">
        Sedap Restaurant Admin Dashboard
      </div>
    </div>
  );
}