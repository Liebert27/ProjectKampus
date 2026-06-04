import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaShoppingCart, FaTruck, FaBan, FaDollarSign, FaArrowUp } from "react-icons/fa";
import PageHeader from "../components/PageHeader";

export default function Dashboard() {
    // State untuk menyimpan data dari JSON
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get("/data/dashboard.json")
            .then((res) => {
                setData(res.data);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Gagal memuat data dashboard", err);
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="p-10 text-center">Loading Dashboard...</div>;

    return (
        <div id="dashboard-container" className="bg-gray-50 min-h-screen">
            <PageHeader title="Dashboard Overview" breadcrumb={["Admin", "Dashboard"]}>
                <div className="flex space-x-2">
                    <input type="date" className="border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-green-500" />
                    <button className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-md hover:bg-green-700 transition-all">
                        Generate Report
                    </button>
                </div>
            </PageHeader>

            {/* Statistik Grid Menggunakan Data JSON */}
            <div className="px-10 pb-6 grid sm:grid-cols-2 md:grid-cols-4 gap-6">
                <StatCard 
                    icon={<FaShoppingCart />} 
                    value={data.stats.orders} 
                    label="Total Orders" 
                    color="green" 
                    trend="4%" 
                />
                <StatCard 
                    icon={<FaTruck />} 
                    value={data.stats.delivered} 
                    label="Total Delivered" 
                    color="blue" 
                />
                <StatCard 
                    icon={<FaBan />} 
                    value={data.stats.canceled} 
                    label="Total Canceled" 
                    color="red" 
                />
                <StatCard 
                    icon={<FaDollarSign />} 
                    value={`Rp.${data.stats.revenue}`} 
                    label="Total Revenue" 
                    color="yellow" 
                />
            </div>

            <div className="px-10 grid grid-cols-1 lg:grid-cols-3 gap-6 pb-10">
                {/* Sales Chart Placeholder */}
                <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="font-bold text-gray-800 mb-6">Sales Chart</h3>
                    <div className="h-64 w-full bg-gray-50 rounded-xl border-2 border-dashed border-gray-200 flex items-center justify-center text-gray-400 italic">
                        [ Grafik Penjualan Dinamis ]
                    </div>
                </div>

                {/* Recent Activities Menggunakan Data JSON */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="font-bold text-gray-800 mb-6">Recent Activities</h3>
                    <div className="space-y-6">
                        {data.recentActivities.map((act) => (
                            <div key={act.id} className="flex items-center space-x-4">
                                <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-xs font-bold text-green-600">
                                    {act.id}
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-sm font-bold text-gray-800">{act.title}</span>
                                    <span className="text-xs text-gray-400">{act.time}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

// Komponen Reusable untuk Card Statistik
function StatCard({ icon, value, label, color, trend }) {
    const colors = {
        green: "bg-green-100 text-green-600",
        blue: "bg-blue-100 text-blue-600",
        red: "bg-red-100 text-red-600",
        yellow: "bg-yellow-100 text-yellow-600"
    };

    return (
        <div className="flex items-center space-x-4 bg-white rounded-2xl shadow-sm p-6 hover:translate-y-[-5px] transition-transform">
            <div className={`${colors[color]} text-2xl p-4 rounded-2xl`}>
                {icon}
            </div>
            <div className="flex flex-col">
                <span className="text-2xl font-black text-gray-900">{value}</span>
                <span className="text-gray-400 text-xs font-medium uppercase tracking-wider">{label}</span>
                {trend && (
                    <span className="text-[10px] text-green-500 mt-1 flex items-center font-bold">
                        <FaArrowUp className="mr-1"/> {trend} (30 days)
                    </span>
                )}
            </div>
        </div>
    );
}