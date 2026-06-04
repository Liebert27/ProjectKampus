import React from "react";
import { Outlet } from "react-router-dom";
import GuestNavbar from "../components/GuestNavbar";
import GuestFooter from "../components/GuestFooter";

export default function GuestLayout() {
    return (
        <div className="min-h-screen bg-white flex flex-col">
            {/* 1. Bagian Atas: Navigasi Khusus Pengunjung (Guest) */}
            <GuestNavbar />

            {/* 2. Bagian Tengah: Konten Halaman yang Berubah-ubah */}
            {/* Tag <Outlet /> berfungsi sebagai tempat munculnya halaman seperti LandingPage */}
            <main className="flex-grow">
                <Outlet />
            </main>

            {/* 3. Bagian Bawah: Footer Khusus Pengunjung (Guest) */}
            <GuestFooter />
        </div>
    );
}