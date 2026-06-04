import React from "react";
import { Link } from "react-router-dom";
import { 
    FaFacebookF, 
    FaInstagram, 
    FaTwitter, 
    FaYoutube, 
    FaMapMarkerAlt, 
    FaPhoneAlt, 
    FaEnvelope 
} from "react-icons/fa";

export default function GuestFooter() {
    return (
        <footer className="bg-[#222222] text-gray-400 pt-16 pb-8 border-t border-neutral-800 font-sans">
            <div className="max-w-6xl mx-auto px-6">
                
                {/* Grid Utama Footer */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
                    
                    {/* Kolom 1: Logo & Sosial Media */}
                    <div className="flex flex-col space-y-5">
                        <span className="text-3xl font-poppins font-extrabold text-white tracking-tight">
                            Sedap<b className="text-[#bca374]">.</b>
                        </span>
                        <p className="text-sm leading-relaxed text-neutral-400">
                            Menyajikan pengalaman kuliner terbaik dengan bahan-bahan segar pilihan dan keahlian koki profesional langsung ke meja Anda.
                        </p>
                        {/* Tautan Sosial Media */}
                        <div className="flex space-x-3 pt-2">
                            <a href="#" className="w-9 h-9 bg-neutral-800 hover:bg-[#bca374] hover:text-white rounded-full flex items-center justify-center transition-colors duration-300 text-neutral-400">
                                <FaFacebookF size={14} />
                            </a>
                            <a href="#" className="w-9 h-9 bg-neutral-800 hover:bg-[#bca374] hover:text-white rounded-full flex items-center justify-center transition-colors duration-300 text-neutral-400">
                                <FaInstagram size={14} />
                            </a>
                            <a href="#" className="w-9 h-9 bg-neutral-800 hover:bg-[#bca374] hover:text-white rounded-full flex items-center justify-center transition-colors duration-300 text-neutral-400">
                                <FaTwitter size={14} />
                            </a>
                            <a href="#" className="w-9 h-9 bg-neutral-800 hover:bg-[#bca374] hover:text-white rounded-full flex items-center justify-center transition-colors duration-300 text-neutral-400">
                                <FaYoutube size={14} />
                            </a>
                        </div>
                    </div>

                    {/* Kolom 2: Navigasi Cepat */}
                    <div>
                        <h4 className="text-white font-serif font-semibold text-lg mb-5 tracking-wide">Navigation</h4>
                        <ul className="space-y-3 text-sm">
                            <li><Link to="/guest" className="hover:text-[#bca374] transition-colors">Home</Link></li>
                            <li><a href="#about" className="hover:text-[#bca374] transition-colors">About Us</a></li>
                            <li><a href="#menu-section" className="hover:text-[#bca374] transition-colors">Our Menu</a></li>
                            <li><a href="#guestbook-section" className="hover:text-[#bca374] transition-colors">Guestbook</a></li>
                        </ul>
                    </div>

                    {/* Kolom 3: Informasi Kontak */}
                    <div>
                        <h4 className="text-white font-serif font-semibold text-lg mb-5 tracking-wide">Contact Info</h4>
                        <ul className="space-y-4 text-sm">
                            <li className="flex items-start space-x-3">
                                <FaMapMarkerAlt className="text-[#bca374] mt-1 flex-shrink-0" />
                                <span className="text-neutral-400">Jl. Jenderal Sudirman No. 123, Pekanbaru, Riau</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <FaPhoneAlt className="text-[#bca374] flex-shrink-0" />
                                <span className="text-neutral-400">+62 812-3456-7890</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <FaEnvelope className="text-[#bca374] flex-shrink-0" />
                                <span className="text-neutral-400">info@sedaprestaurant.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Kolom 4: Gambar/Logo Partner */}
                    <div>
                        <h4 className="text-white font-serif font-semibold text-lg mb-5 tracking-wide">Our Partners</h4>
                        <p className="text-xs text-neutral-500 mb-4">Kami bekerja sama dengan mitra pengiriman terpercaya:</p>
                        
                        {/* Grid Minimalis Logo Partner */}
                        <div className="grid grid-cols-2 gap-2">
                            <div className="bg-neutral-800/50 border border-neutral-800 rounded p-2 flex items-center justify-center text-center group hover:border-[#bca374] transition-colors">
                                <span className="text-xs font-bold tracking-wider text-neutral-400 group-hover:text-white">GO-FOOD</span>
                            </div>
                            <div className="bg-neutral-800/50 border border-neutral-800 rounded p-2 flex items-center justify-center text-center group hover:border-[#bca374] transition-colors">
                                <span className="text-xs font-bold tracking-wider text-neutral-400 group-hover:text-white">GRAB-FOOD</span>
                            </div>
                            <div className="bg-neutral-800/50 border border-neutral-800 rounded p-2 flex items-center justify-center text-center group hover:border-[#bca374] transition-colors">
                                <span className="text-xs font-bold tracking-wider text-neutral-400 group-hover:text-white">SHOPEE-FOOD</span>
                            </div>
                            <div className="bg-neutral-800/50 border border-neutral-800 rounded p-2 flex items-center justify-center text-center group hover:border-[#bca374] transition-colors">
                                <span className="text-xs font-bold tracking-wider text-neutral-400 group-hover:text-white">DELIV-CO</span>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Garis Pembatas Bawah */}
                <div className="border-t border-neutral-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-neutral-500 space-y-3 md:space-y-0">
                    <span>&copy; 2026 Sedap Restaurant. All Rights Reserved.</span>
                    <div className="space-x-4">
                        <a href="#" className="hover:text-neutral-400 transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-neutral-400 transition-colors">Terms of Service</a>
                    </div>
                </div>

            </div>
        </footer>
    );
}