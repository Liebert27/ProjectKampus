import React, { useState, useEffect } from "react";
import axios from "axios";
import PageHeader from "../components/PageHeader";

export default function Customer() {
    const [customerData, setCustomerData] = useState([]);
    const [loading, setLoading] = useState(true);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newCust, setNewCust] = useState({ name: "", email: "", phone: "", loyalty: "Bronze" });
    // ===================================================

    useEffect(() => {
        axios.get("/data/customers.json")
            .then((response) => {
                if (Array.isArray(response.data)) {
                    setCustomerData(response.data);
                }
            })
            .catch((error) => console.error("Gagal mengambil data:", error))
            .finally(() => setLoading(false));
    }, []);

    const handleSave = (e) => {
        e.preventDefault();
        const id = `CUST-${500 + customerData.length + 1}`;
        setCustomerData([{ id, ...newCust }, ...customerData]); // Tambah ke baris paling atas
        setIsModalOpen(false); // Tutup modal
        setNewCust({ name: "", email: "", phone: "", loyalty: "Bronze" }); // Reset form
    };
    // ===============================================

    if (loading) return <div className="p-4 text-center">Memuat data...</div>;

    return (
        <div>
            <PageHeader title="Customer Management" breadcrumb={["Dashboard", "Customers"]}>
                {/* === BAGIAN PERUBAHAN 3: Trigger onClick === */}
                <button 
                    onClick={() => setIsModalOpen(true)}
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-600 transition"
                >
                    + New Customer
                </button>
                {/* =========================================== */}
            </PageHeader>

            <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                        <tr>
                            <th className="p-4">ID</th>
                            <th className="p-4">Name</th>
                            <th className="p-4">Contact</th>
                            <th className="p-4 text-center">Loyalty</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {customerData.length > 0 ? (
                            customerData.map((cust) => (
                                <tr key={cust.id} className="hover:bg-gray-50 transition-colors text-sm text-gray-700">
                                    <td className="p-4 text-gray-400 font-mono text-xs">{cust.id}</td>
                                    <td className="p-4 font-bold">{cust.name}</td>
                                    <td className="p-4">
                                        <div className="flex flex-col">
                                            <span>{cust.email}</span>
                                            <span className="text-xs text-gray-400">{cust.phone}</span>
                                        </div>
                                    </td>
                                    <td className="p-4 text-center">
                                        <span className={`px-4 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border-2 ${
                                            cust.loyalty === 'Gold' ? 'border-yellow-400 text-yellow-600 bg-yellow-50' :
                                            cust.loyalty === 'Silver' ? 'border-gray-300 text-gray-500 bg-gray-50' : 'border-orange-300 text-orange-600 bg-orange-50'
                                        }`}>
                                            {cust.loyalty}
                                        </span>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr><td colSpan="4" className="p-4 text-center text-gray-500">Tidak ada data.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* === BAGIAN PERUBAHAN 4: UI Modal === */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <form onSubmit={handleSave} className="bg-white rounded-xl p-6 w-full max-w-md">
                        <h3 className="text-lg font-bold mb-4">Add Customer</h3>
                        <div className="space-y-3">
                            <input type="text" placeholder="Name" required className="w-full border p-2 rounded" 
                                onChange={e => setNewCust({...newCust, name: e.target.value})} />
                            <input type="email" placeholder="Email" required className="w-full border p-2 rounded" 
                                onChange={e => setNewCust({...newCust, email: e.target.value})} />
                            <input type="text" placeholder="Phone" required className="w-full border p-2 rounded" 
                                onChange={e => setNewCust({...newCust, phone: e.target.value})} />
                            <select className="w-full border p-2 rounded" onChange={e => setNewCust({...newCust, loyalty: e.target.value})}>
                                <option value="Bronze">Bronze</option>
                                <option value="Silver">Silver</option>
                                <option value="Gold">Gold</option>
                            </select>
                        </div>
                        <div className="flex justify-end gap-2 mt-6">
                            <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-gray-500">Cancel</button>
                            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded font-bold">Save</button>
                        </div>
                    </form>
                </div>
            )}
            {/* ===================================== */}
        </div>
    );
}