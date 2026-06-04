import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Hero() {
    // 1. Data untuk setiap slide
    const slides = [
        {
            id: 1,
            image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop",
            title: "The Best Tasting",
            highlight: "Experience!",
            desc: "SEDAP is a food, bar and coffee rush inaugurated in 2025. We have awesome recipes and the most talented chefs in town ready to serve you the best meal of your life."
        },
        {
            id: 2,
            image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=2070&auto=format&fit=crop",
            title: "Authentic & Fresh",
            highlight: "Ingredients",
            desc: "Kami memastikan setiap bahan yang digunakan adalah pilihan terbaik dari petani lokal, diracik dengan bumbu rahasia untuk kesegaran rasa yang tak terlupakan."
        },
        {
            id: 3,
            image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            title: "Master Chef",
            highlight: "Creations",
            desc: "Koki-koki andal kami siap menghidangkan karya seni kuliner di meja Anda. Rasakan harmoni rasa bintang lima dengan harga yang bersahabat."
        }
    ];

    // 2. State untuk melacak slide mana yang sedang aktif
    const [current, setCurrent] = useState(0);

    // 3. Fungsi untuk tombol panah
    const nextSlide = () => setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    const prevSlide = () => setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

    // 4. Efek geser otomatis (Auto-play) setiap 6 detik
    useEffect(() => {
        const timer = setInterval(() => {
            nextSlide();
        }, 6000);
        
        // Membersihkan timer agar tidak bocor saat komponen tidak digunakan
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black">
            
            {/* --- LOOPING SLIDES --- */}
            {slides.map((slide, index) => (
                <div 
                    key={slide.id}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out flex items-center justify-center ${
                        index === current ? "opacity-100 z-10" : "opacity-0 z-0"
                    }`}
                    style={{
                        backgroundImage: `url('${slide.image}')`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center'
                    }}
                >
                    {/* Overlay Hitam untuk membuat teks mudah dibaca */}
                    <div className="absolute inset-0 bg-black/60 z-0"></div>
                    
                    {/* Konten Teks: Diberi efek naik (translate-y) saat muncul */}
                    <div className={`relative z-10 text-center px-4 max-w-4xl transform transition-transform duration-1000 ${
                        index === current ? "translate-y-0" : "translate-y-10"
                    }`}>
                        <h1 className="text-4xl md:text-7xl font-poppins font-bold text-white leading-tight mb-6 drop-shadow-lg">
                            {slide.title} <br /> 
                            <span className="text-hijau">{slide.highlight}</span>
                        </h1>

                        <p className="text-gray-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed drop-shadow-md">
                            {slide.desc}
                        </p>

                        <div className="flex justify-center">
                            <Link 
                                to="/guest" 
                                className="bg-hijau hover:bg-green-700 text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest transition-all transform hover:scale-105 shadow-xl"
                            >
                                More Detail
                            </Link>
                        </div>
                    </div>
                </div>
            ))}

            {/* --- TOMBOL PANAH NAVIGASI (KIRI & KANAN) --- */}
            <div className="absolute inset-y-0 left-5 hidden md:flex items-center z-20">
                <button 
                    onClick={prevSlide}
                    className="text-white/40 hover:text-white transition-all text-5xl hover:-translate-x-1"
                >
                    ❮
                </button>
            </div>
            <div className="absolute inset-y-0 right-5 hidden md:flex items-center z-20">
                <button 
                    onClick={nextSlide}
                    className="text-white/40 hover:text-white transition-all text-5xl hover:translate-x-1"
                >
                    ❯
                </button>
            </div>

          
            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
                {slides.map((_, index) => (
                    <button 
                        key={index}
                        onClick={() => setCurrent(index)}
                        className={`h-3 rounded-full transition-all duration-300 ${
                            index === current ? "bg-hijau w-10" : "bg-white/50 w-3 hover:bg-white"
                        }`}
                        aria-label={`Go to slide ${index + 1}`}
                    ></button>
                ))}
            </div>

        </section>
    );
}