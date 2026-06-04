import React, { useState, useEffect } from "react";
import axios from "axios";

export default function Menu() {
    const [menuItems, setMenuItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get("/data/products.json")
            .then((res) => {
                setMenuItems(res.data);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Gagal memuat menu:", err);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <div className="py-20 text-center text-gray-500">Memuat hidangan spesial...</div>;
    }

    return (
        <section id="menu-section" className="w-full">
            
            {/* --- BAGIAN ATAS: Header Kategori --- */}
            <div className="bg-white pt-20 pb-12 text-center">
                <div className="max-w-3xl mx-auto px-6">
                    <h2 className="text-4xl md:text-5xl font-serif text-[#1e293b] mb-4 tracking-wide">
                        Discover Our Menu
                    </h2>
                    
                    {/* Ornamen Pemisah Emas */}
                    <div className="flex items-center justify-center space-x-2 mb-6">
                        <div className="w-8 h-[1px] bg-[#bca374]"></div>
                        <span className="text-[#bca374] text-xs">◆</span>
                        <div className="w-8 h-[1px] bg-[#bca374]"></div>
                    </div>

                    <p className="text-gray-500 text-sm md:text-base mb-12 leading-relaxed">
                        Everyone has taste, even if they don't realize it. Even if you're not a great chef, there's nothing to stop you understanding the difference between what tastes good and what doesn't.
                    </p>

                    {/* Navigasi Kategori (Tabs) */}
                    <div className="flex flex-wrap justify-center gap-6 md:gap-10 text-gray-500 font-serif text-lg md:text-xl">
                        <button className="text-gray-900 font-bold border-b-2 border-[#bca374] pb-1">All</button>
                        <button className="hover:text-[#bca374] transition pb-1">Lunch</button>
                        <button className="hover:text-[#bca374] transition pb-1">Dinner</button>
                        <button className="hover:text-[#bca374] transition pb-1">Dessert</button>
                        <button className="hover:text-[#bca374] transition pb-1">Main</button>
                    </div>
                </div>
            </div>

            {/* --- BAGIAN BAWAH: Grid Papan Catur 3 Kolom --- */}
            <div 
                className="py-16 px-4"
                style={{
                    // Background kayu gelap untuk luar area konten
                    backgroundImage: "url('https://static.vecteezy.com/system/resources/previews/015/942/510/large_2x/wooden-texture-background-brown-wood-texture-old-wood-texture-for-add-text-or-work-design-for-backdrop-product-top-view-wood-food-table-free-photo.JPG')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundAttachment: "fixed" // Efek Parallax
                }}
            >
                <div className="max-w-[1200px] mx-auto bg-white/5 shadow-2xl">
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                        
                        {menuItems.map((item) => (
                            <React.Fragment key={item.id}>
                                
                                <div className="bg-[#fcfbf9] p-8 lg:p-12 flex flex-col justify-center items-center text-center h-[350px] lg:h-[400px]">
                                    <div className="text-[#bca374] font-bold text-lg mb-2">
                                        Rp {item.price.toLocaleString("id-ID")}
                                    </div>
                                    <div className="font-serif text-xl lg:text-2xl text-[#1e293b] font-bold mb-3">
                                        {item.name}
                                    </div>
                                    
                                    <div className="flex items-center justify-center space-x-1 my-2 mb-4 opacity-50">
                                        <div className="w-10 h-[1px] bg-gray-400"></div>
                                        <span className="text-gray-400 text-[10px]">❖</span>
                                        <div className="w-10 h-[1px] bg-gray-400"></div>
                                    </div>

                                    <div className="text-gray-500 text-xs lg:text-[13px] leading-relaxed max-w-[280px]">
                                        {item.description}
                                    </div>
                                </div>

                                <div className="h-[350px] lg:h-[400px] relative overflow-hidden group">
                                    <img 
                                        src={item.image} 
                                        alt={item.name} 
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                                        <div className="w-12 h-12 rounded-full border-2 border-white/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 scale-75 group-hover:scale-100">
                                            +
                                        </div>
                                    </div>
                                </div>

                            </React.Fragment>
                        ))}

                    </div>
                </div>
            </div>
            
        </section>
    );
}