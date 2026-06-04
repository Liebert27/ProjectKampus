import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaQuoteRight } from "react-icons/fa";

export default function Testimonials() {
    const [testimonials, setTestimonials] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // State untuk fitur Slider
    const [currentIndex, setCurrentIndex] = useState(0);
    const [itemsPerPage, setItemsPerPage] = useState(3);

    // 1. Mengambil data JSON
    useEffect(() => {
        axios.get("/data/testimonials.json")
            .then((res) => {
                setTestimonials(res.data);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Gagal memuat data testimoni:", err);
                setLoading(false);
            });
    }, []);

    // 2. Mengecek ukuran layar untuk membuat slider yang responsif
    useEffect(() => {
        const handleResize = () => {
            // Jika di HP tampil 1 data per halaman, jika di Laptop tampil 3 data per halaman
            if (window.innerWidth < 768) {
                setItemsPerPage(1);
            } else {
                setItemsPerPage(3);
            }
        };
        
        handleResize(); // Jalankan saat pertama dimuat
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // 3. Memecah 5 data menjadi beberapa "Halaman" (Chunking)
    const pages = [];
    for (let i = 0; i < testimonials.length; i += itemsPerPage) {
        pages.push(testimonials.slice(i, i + itemsPerPage));
    }

    // Mengamankan error jika layar di-resize dan index melebihi jumlah halaman baru
    useEffect(() => {
        if (currentIndex >= pages.length && pages.length > 0) {
            setCurrentIndex(pages.length - 1);
        }
    }, [pages.length, currentIndex]);

    // 4. Efek Geser Otomatis (Auto-Play) setiap 5 Detik
    useEffect(() => {
        if (pages.length === 0) return;
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % pages.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [pages.length]);

    if (loading) {
        return <div className="py-20 text-center text-white bg-[#333]">Memuat buku tamu...</div>;
    }

    return (
        <section 
            id="guestbook-section" 
            className="w-full py-24 relative overflow-hidden"
            style={{
                backgroundColor: "#333333",
                backgroundImage: "url('https://www.transparenttextures.com/patterns/food.png')",
                backgroundBlendMode: "overlay"
            }}
        >
            <div className="max-w-6xl mx-auto px-6 relative z-10">
                
                {/* --- HEADER --- */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-serif text-white tracking-wide mb-4 capitalize">
                        Our Guestbook
                    </h2>
                    <div className="flex items-center justify-center space-x-2">
                        <div className="w-8 h-[1px] bg-[#bca374]"></div>
                        <span className="text-[#bca374] text-xs">◆</span>
                        <div className="w-8 h-[1px] bg-[#bca374]"></div>
                    </div>
                </div>

                {/* --- AREA SLIDER --- */}
                <div className="overflow-hidden w-full">
                    {/* Wadah Panjang yang bergeser ke kiri/kanan berdasarkan Index */}
                    <div 
                        className="flex transition-transform duration-700 ease-in-out"
                        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                    >
                        {/* Render per Halaman */}
                        {pages.map((page, pageIdx) => (
                            <div key={pageIdx} className="w-full flex-shrink-0 flex flex-wrap md:flex-nowrap">
                                
                                {/* Render Item di dalam Halaman Tersebut */}
                                {page.map((item) => (
                                    <div key={item.id} className="w-full md:w-1/3 px-4 mb-8 md:mb-0">
                                        <div className="bg-white p-10 flex flex-col items-center text-center shadow-lg h-full transform transition-transform duration-300 hover:-translate-y-2">
                                            <FaQuoteRight className="text-[#bca374] text-3xl mb-8 opacity-80" />
                                            <p className="font-serif italic text-gray-600 text-[15px] leading-relaxed mb-10 flex-grow">
                                                "{item.review}"
                                            </p>
                                            <div className="flex flex-col items-center">
                                                <img 
                                                    src={item.avatar} 
                                                    alt={`Avatar ${item.name}`} 
                                                    className="w-16 h-16 rounded-full object-cover mb-4 border-2 border-gray-100"
                                                />
                                                <h4 className="font-bold text-gray-800 text-sm tracking-wide">
                                                    {item.name}
                                                </h4>
                                                <span className="text-gray-400 text-xs mt-1 font-medium">
                                                    Customer
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                ))}

                            </div>
                        ))}
                    </div>
                </div>

                {/* --- TITIK NAVIGASI (DOTS) --- */}
                <div className="flex justify-center items-center space-x-3 mt-8">
                    {pages.map((_, idx) => (
                        <button 
                            key={idx}
                            onClick={() => setCurrentIndex(idx)}
                            className={`rounded-full transition-all duration-300 ${
                                currentIndex === idx 
                                ? "w-3 h-3 bg-transparent border-2 border-[#bca374]" // Titik Aktif
                                : "w-2 h-2 bg-white opacity-50 hover:opacity-100" // Titik Tidak Aktif
                            }`}
                            aria-label={`Go to page ${idx + 1}`}
                        ></button>
                    ))}
                </div>

            </div>
        </section>
    );
}