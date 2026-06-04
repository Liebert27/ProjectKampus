import React from "react";
import { Link } from "react-router-dom";

export default function GuestNavbar() {
    return (
        // Menggunakan absolute agar menumpuk transparan di atas Hero
        <header className="absolute top-0 left-0 w-full z-50 bg-transparent">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex justify-between items-center h-24">
                    
                    {/* Logo Putih */}
                    <Link to="/guest" className="text-3xl font-poppins font-extrabold text-white tracking-tighter">
                        SEDAP<span className="text-hijau">.</span>
                    </Link>

                    {/* Navigasi Tengah (Putih) */}
                    <nav className="hidden lg:flex space-x-8 uppercase text-xs font-bold tracking-[0.2em]">
                        <Link to="/guest" className="text-white hover:text-hijau transition">Home</Link>
                        <Link to="#" className="text-white hover:text-hijau transition">Pages</Link>
                        <Link to="#" className="text-white hover:text-hijau transition">Menu</Link>
                        <Link to="#" className="text-white hover:text-hijau transition">Blog</Link>
                        <Link to="#" className="text-white hover:text-hijau transition">Contact</Link>
                    </nav>

                    {/* Tombol Log in & Register */}
                    <div className="flex items-center space-x-3">
                        <Link 
                            to="/login" 
                            className="border-2 border-white/50 text-white px-6 py-2 rounded-full 
                            text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all"
                        >
                            Log in
                        </Link>
                        <Link 
                            to="/register" 
                            className="bg-hijau border-2 border-hijau text-white px-6 py-2 rounded-full 
                            text-xs font-bold uppercase tracking-widest hover:bg-green-700 hover:border-green-700 transition-all shadow-lg"
                        >
                            Register
                        </Link>
                    </div>
                    
                </div>
            </div>
        </header>
    );
}