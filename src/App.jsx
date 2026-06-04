import React, { Suspense } from "react"; 
import { Routes, Route } from "react-router-dom";

// Import Layouts
import MainLayout from "./layouts/MainLayout";
import AuthLayout from "./layouts/AuthLayout";
import GuestLayout from "./layouts/GuestLayout"; // Import GuestLayout Anda

// Import Komponen Pendukung
import Loading from "./components/Loading"; 
import "./assets/tailwind.css";

// Lazy Loading Halaman Publik (Guest)
const LandingPage = React.lazy(() => import("./pages/LandingPage"));

// Lazy Loading Halaman Admin
const Dashboard = React.lazy(() => import("./pages/Dashboard"));
const Orders = React.lazy(() => import("./pages/Orders"));
const Customer = React.lazy(() => import("./pages/Customer"));

// Lazy Loading Halaman Auth
const Login = React.lazy(() => import("./pages/auth/Login"));
const Register = React.lazy(() => import("./pages/auth/Register"));
const Forgot = React.lazy(() => import("./pages/auth/Forgot"));

const ErrorPage = React.lazy(() => import("./pages/ErrorPage"));

function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        
        {/* ================= ROUTE UTAMA / ADMIN ================= */}
        {/* Rute admin kembali menggunakan path semula agar tidak merusak Sidebar atau link lama */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/customers" element={<Customer />} />
        </Route>

        {/* ================= ROUTE KHUSUS GUEST (/guest) ================= */}
        {/* Menggunakan parameter path="/guest" sebagai pembungkus utama */}
        <Route path="/guest" element={<GuestLayout />}>
          {/* Properti 'index' membuat LandingPage otomatis tampil saat mengakses /guest */}
          <Route index element={<LandingPage />} />
        </Route>

        {/* ================= ROUTE AUTENTIKASI ================= */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot" element={<Forgot />} />
        </Route>

        {/* Error Routes */}
        <Route path="*" element={<ErrorPage errorCode="404" title="Not Found" />} />
      </Routes>
    </Suspense>
  );
}

export default App;