import { FaShoppingCart, FaTruck, FaBan, FaDollarSign } from "react-icons/fa";
import PageHeader from "../components/PageHeader";
export default function Dashboard() {
    return (
        <div id="dashboard-container" className="bg-latar min-h-screen">
<PageHeader/> 
            <div id="dashboard-grid" className="p-10 grid sm:grid-cols-2 md:grid-cols-4 gap-6">
                
                {/* 1. Total Orders */}
                <div id="dashboard-orders" className="flex items-center space-x-4 bg-white rounded-xl shadow-sm p-6">
                    <div id="orders-icon" className="bg-[#00B074] text-white text-2xl p-4 rounded-full">
                        <FaShoppingCart />
                    </div>
                    <div id="orders-info" className="flex flex-col">
                        <span id="orders-count" className="text-2xl font-bold text-gray-900">75</span>
                        <span id="orders-text" className="text-gray-400 text-sm">Total Orders</span>
                    </div>
                </div>

                {/* 2. Total Delivered */}
                <div id="dashboard-delivered" className="flex items-center space-x-4 bg-white rounded-xl shadow-sm p-6">
                    <div id="delivered-icon" className="bg-[#2D9CDB] text-white text-2xl p-4 rounded-full">
                        <FaTruck />
                    </div>
                    <div id="delivered-info" className="flex flex-col">
                        <span id="delivered-count" className="text-2xl font-bold text-gray-900">175</span>
                        <span id="delivered-text" className="text-gray-400 text-sm">Total Delivered</span>
                    </div>
                </div>

                {/* 3. Total Canceled */}
                <div id="dashboard-canceled" className="flex items-center space-x-4 bg-white rounded-xl shadow-sm p-6">
                    <div id="canceled-icon" className="bg-[#FF5B5B] text-white text-2xl p-4 rounded-full">
                        <FaBan />
                    </div>
                    <div id="canceled-info" className="flex flex-col">
                        <span id="canceled-count" className="text-2xl font-bold text-gray-900">40</span>
                        <span id="canceled-text" className="text-gray-400 text-sm">Total Canceled</span>
                    </div>
                </div>

                {/* 4. Total Revenue */}
                <div id="dashboard-revenue" className="flex items-center space-x-4 bg-white rounded-xl shadow-sm p-6">
                    <div id="revenue-icon" className="bg-[#FFBC11] text-white text-2xl p-4 rounded-full">
                        <FaDollarSign />
                    </div>
                    <div id="revenue-info" className="flex flex-col">
                        <span id="revenue-amount" className="text-2xl font-bold text-gray-900">Rp.128</span>
                        <span id="revenue-text" className="text-gray-400 text-sm">Total Revenue</span>
                    </div>
                </div>

            </div>
        </div>
    );
}