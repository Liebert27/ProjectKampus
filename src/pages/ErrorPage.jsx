import React from 'react';
import { Link } from 'react-router-dom';

export default function ErrorPage({ errorCode, title, description, imageUrl }) {
    return (
        <div className="flex min-h-[80vh] flex-col items-center justify-center p-5 text-center">
            {/* Gambar Error */}
            <div className="mb-6 max-w-sm">
                <img 
                    src={imageUrl || "https://illustrations.popsy.co/gray/falling.svg"} 
                    alt={`Error ${errorCode}`} 
                    className="w-64 h-64 object-contain"
                />
            </div>

            {/* Kode & Judul Error */}
            <h1 className="text-8xl font-black text-green-200 mb-2 relative">
                {errorCode}
                <span className="absolute inset-0 flex items-center justify-center text-2xl text-hijau mt-8">
                    {title}
                </span>
            </h1>

            {/* Deskripsi */}
            <p className="max-w-md text-gray-500 mb-8 mt-4">
                {description}
            </p>

            {/* Tombol Navigasi */}
            <div className="flex space-x-4">
                <Link
                    to="/"
                    className="px-6 py-3 bg-hijau text-white font-bold rounded-xl shadow-lg hover:bg-green-700 transition-all transform hover:scale-105"
                >
                    Back to Dashboard
                </Link>
                <button 
                    onClick={() => window.location.reload()}
                    className="px-6 py-3 border-2 border-gray-200 text-gray-600 font-bold rounded-xl hover:bg-gray-50 transition-all"
                >
                    Try Again
                </button>
            </div>
        </div>
    );
}