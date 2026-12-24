import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import { CompareProvider } from "./context/CompareContext";

import Layout from "./components/Layout";
import AdminLayout from "./admin/AdminLayout";
import Wishlist from "./pages/Wishlist";
import FloatingAIChat from "./components/FloatingAIChat";
import CouponPopup from "./components/CouponPopup";
import { Toaster } from "react-hot-toast";

// ⭐ USER PAGES
const Home = lazy(() => import("./pages/Home"));
const RoomDetails = lazy(() => import("./pages/RoomDetails"));
const Booking = lazy(() => import("./pages/Booking"));
const Payment = lazy(() => import("./pages/Payment"));
const Account = lazy(() => import("./pages/Account"));
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const Compare = lazy(() => import("./pages/Compare"));

// ⭐ FOOTER PAGES (IMPORTANT FIX)
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Faq = lazy(() => import("./pages/Faq"));
const Help = lazy(() => import("./pages/Help"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Terms = lazy(() => import("./pages/Terms"));
const Refund = lazy(() => import("./pages/Refund"));
const Support = lazy(() => import("./pages/Support"));

// ⭐ ADMIN
const Dashboard = lazy(() => import("./admin/Dashboard"));
const AdminBookings = lazy(() => import("./admin/Bookings"));
const AddRoom = lazy(() => import("./admin/AddRoom"));
const ManageRooms = lazy(() => import("./admin/ManageRooms"));
const Users = lazy(() => import("./admin/Users"));
const Analytics = lazy(() => import("./admin/Analytics"));

// ⭐ ERROR
const NotFound = lazy(() => import("./pages/NotFound"));

function App() {
  return (
    <CompareProvider>
      <BrowserRouter>

        {/* 🔥 GLOBAL FEATURES (TRIVAGO STYLE) */}
        {/* <FloatingAIChat /> */}
        <CouponPopup />

        <Suspense fallback={<div className="page-loader">Loading...</div>}>

        <Toaster position="top-right" />
          <Routes>

            {/* ================= USER ROUTES ================= */}
            <Route path="/" element={<Layout />}>

              <Route index element={<Home />} />

              {/* HOTEL FLOW */}
              <Route path="room/:id" element={<RoomDetails />} />
              <Route path="booking/:roomId" element={<Booking />} />
              <Route path="payment" element={<Payment />} />
              <Route path="my-bookings" element={<Account />} />

              {/* USER */}
              <Route path="account" element={<Account />} />
              <Route path="wishlist" element={<Wishlist />} />
              <Route path="compare" element={<Compare />} />

              {/* AUTH */}
              <Route path="login" element={<Login />} />
              <Route path="register" element={<Register />} />

              {/* ⭐ FOOTER ROUTES FIX */}
              <Route path="about" element={<About />} />
              <Route path="contact" element={<Contact />} />
              <Route path="faq" element={<Faq />} />
              <Route path="help" element={<Help />} />
              <Route path="privacy" element={<Privacy />} />
              <Route path="terms" element={<Terms />} />
              <Route path="refund" element={<Refund />} />
              <Route path="support" element={<Support />} />

            </Route>

            {/* ================= ADMIN ================= */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="bookings" element={<AdminBookings />} />
              <Route path="add-room" element={<AddRoom />} />
              <Route path="manage-rooms" element={<ManageRooms />} />
              <Route path="users" element={<Users />} />
              <Route path="analytics" element={<Analytics />} />
            </Route>

            {/* ================= 404 ================= */}
            <Route path="*" element={<NotFound />} />

          </Routes>

        </Suspense>

      </BrowserRouter>
    </CompareProvider>
  );
}

export default App;