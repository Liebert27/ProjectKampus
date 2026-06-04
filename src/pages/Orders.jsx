import React, { useState, useEffect } from "react";
import axios from "axios";
import PageHeader from "../components/PageHeader";

export default function Orders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get("/data/orders.json")
            .then((res) => {
                setOrders(res.data);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Gagal memuat data orders:", err);
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="p-10 text-center">Memuat riwayat pesanan...</div>;

    return (
        <div>
            <PageHeader title="Orders List" breadcrumb={["Dashboard", "Orders"]}>
                <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-md transition-all">
                    Download Report
                </button>
            </PageHeader>

            <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
                        <tr>
                            <th className="p-4 font-semibold">Order ID</th>
                            <th className="p-4 font-semibold">Customer</th>
                            <th className="p-4 font-semibold">Status</th>
                            <th className="p-4 font-semibold">Total Price</th>
                            <th className="p-4 font-semibold">Order Date</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {orders.length > 0 ? (
                            orders.map((order) => (
                                <tr key={order.id} className="hover:bg-gray-50 transition-colors text-sm text-gray-700">
                                    <td className="p-4 font-medium text-green-600 font-mono">{order.id}</td>
                                    <td className="p-4 font-semibold">{order.name}</td>
                                    <td className="p-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                                            order.status === 'Completed' ? 'bg-green-100 text-green-600' :
                                            order.status === 'Pending' ? 'bg-yellow-100 text-yellow-600' : 'bg-red-100 text-red-600'
                                        }`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="p-4 font-bold">{order.total}</td>
                                    <td className="p-4 text-gray-400">{order.date}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="p-10 text-center text-gray-500 italic">
                                    Belum ada data pesanan yang tercatat.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}