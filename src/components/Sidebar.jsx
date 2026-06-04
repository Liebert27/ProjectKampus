import { BsFillPersonFill, BsBorderStyle } from "react-icons/bs"; 
import { 
    MdDashboard, 
    MdErrorOutline, 
    MdNoAccounts, 
    MdLockOutline 
} from "react-icons/md"; // Tambahkan import icon error di sini
import { NavLink } from "react-router-dom";

export default function Sidebar() {
    const menuClass = ({ isActive }) =>
        `flex cursor-pointer items-center rounded-xl p-4 space-x-2 transition-all ${
            isActive ? 
            "text-hijau bg-green-200 font-extrabold" : 
            "text-gray-600 hover:text-hijau hover:bg-green-200 hover:font-extrabold"
        }`;

    return (
        <div id="sidebar" className="flex min-h-screen w-80 flex-col bg-white p-10 shadow-lg">
            {/* Logo */}
            <div id="sidebar-logo" className="flex flex-col">
                <span id="logo-title" className="font-poppins text-[48px] text-gray-900">
                    Sedap <b id="logo-dot" className="text-hijau">.</b>
                </span>
                <span id="logo-subtitle" className="font-semibold text-gray-400">Modern Admin Dashboard</span>
            </div>

            {/* Menu List */}
            <div id="sidebar-menu" className="mt-10">
                <ul id="menu-list" className="space-y-3">
                    <li>
                        <NavLink id="menu-1" to="/" className={menuClass}>
                            <MdDashboard className="mr-4 text-xl" />
                            Dashboard
                        </NavLink>
                    </li>
                    <li>
                        <NavLink id="menu-2" to="/orders" className={menuClass}>
                            <BsBorderStyle className="mr-4 text-xl" />
                            Orders
                        </NavLink>
                    </li>
                    <li>
                        <NavLink id="menu-3" to="/customers" className={menuClass}>
                            <BsFillPersonFill className="mr-4 text-xl" />
                            Customers
                        </NavLink>
                    </li>

                    {/* Divider opsional untuk memisahkan menu utama dan menu error */}
                    <hr className="my-4 border-gray-100" />

                    <li>
                        <NavLink to="/error-400" className={menuClass}>
                            <MdErrorOutline className="mr-4 text-xl" />
                            Error 400
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/error-401" className={menuClass}>
                            <MdNoAccounts className="mr-4 text-xl" />
                            Error 401
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/error-403" className={menuClass}>
                            <MdLockOutline className="mr-4 text-xl" />
                            Error 403
                        </NavLink>
                    </li>   
                </ul>
            </div>

            {/* Footer */}
            <div id="sidebar-footer" className="mt-auto">
                <div id="footer-card" className="bg-hijau px-4 py-2 rounded-md shadow-lg mb-10 flex items-center">
                    <div id="footer-text" className="text-white text-sm">
                        <span>Please organize your menus through button below!</span>
                        <div id="add-menu-button" className="flex justify-center items-center p-2 mt-3 bg-white rounded-md space-x-2">
                            <span className="text-gray-600 flex items-center cursor-pointer font-bold">Add Menus</span>
                        </div>
                    </div>
                    <img id="footer-avatar" className="w-20 rounded-full ml-2" src="https://avatar.iran.liara.run/public/28" alt="avatar" />
                </div>
                <span id="footer-brand" className="font-bold text-gray-400 block">Sedap Restaurant Admin Dashboard</span>
                <p id="footer-copyright" className="font-light text-gray-400">&copy; 2025 All Right Reserved</p>
            </div>
        </div>
    );
}