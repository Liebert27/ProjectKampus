import React from "react";

export default function About() {
    // Data kartu ulasan/layanan berdasarkan gambar yang Anda berikan
    const aboutCards = [
        {
            id: 1,
            image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600&auto=format&fit=crop", // Foto steak & sayuran segar
            title: "Daily New Fresh Menus",
            desc: "Sedap help you treat yourself with a different meal everyday, thanks to our daily changing menus and our awesome creative chefs!"
        },
        {
            id: 2,
            image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=600&auto=format&fit=crop", // Foto rempah-rempah & bahan segar
            title: "Fresh Ingredient, Tasty Meals",
            desc: "Who said healthy food can't also be delicious? Sedap creative chefs use fresh and seasonal ingredients to make affordable meals."
        },
        {
            id: 3,
            image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?q=80&w=600&auto=format&fit=crop", // Foto koki menyiapkan hidangan
            title: "Creative & Talented Chefs",
            desc: "Sedap have offered a team of culinary professionals that make delectable dishes at memorable events for both private clients."
        }
    ];

    return (
        <section id="about" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6 sm:px-8">
                
                {/* 1. Bagian Header Utama (Centered) */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    {/* Judul Utama Utama */}
                    <h2 className="text-3xl md:text-5xl font-serif text-gray-800 tracking-wide mb-3">
                        Welcome to Sedap
                    </h2>
                    
                    {/* Ornamen Pembatas Garis Emas Sederhana */}
                    <div className="flex items-center justify-center space-x-2 my-4">
                        <div className="w-8 h-[1px] bg-[#bca374]"></div>
                        <span className="text-[#bca374] text-xs">◆</span>
                        <div className="w-8 h-[1px] bg-[#bca374]"></div>
                    </div>

                    {/* Deskripsi Pengantar */}
                    <p className="text-gray-500 text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
                        Sedap was the first restaurant to open in Italy, the restaurant was designed with the history in mind we have created a soft industrial dining room, combined with an open kitchen, coffee take out bar and on site coffee roastery.
                    </p>
                </div>

                {/* 2. Grid 3 Kolom Kartu Tentang Kami */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-12">
                    {aboutCards.map((card) => (
                        <div 
                            key={card.id} 
                            className="bg-white flex flex-col items-center text-center group"
                        >
                            {/* Wadah Gambar */}
                            <div className="w-full h-64 overflow-hidden mb-6 shadow-sm border border-gray-100">
                                <img 
                                    src={card.image} 
                                    alt={card.title} 
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>

                            {/* Judul Kartu */}
                            <h3 className="text-xl font-serif font-semibold text-gray-800 mb-3 tracking-wide">
                                {card.title}
                            </h3>

                            {/* Deskripsi Kartu */}
                            <p className="text-gray-500 text-sm leading-relaxed mb-6 max-w-sm px-2 flex-grow">
                                {card.desc}
                            </p>

                            {/* Tombol Aksen Emas Muted */}
                            <button className="bg-[#bca374] hover:bg-[#a48d63] text-white px-7 py-2.5 text-[11px] uppercase font-bold tracking-widest transition-colors duration-300 shadow-sm">
                                View More
                            </button>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}