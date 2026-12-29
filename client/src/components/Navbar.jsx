import { Link, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { useCompare } from "../context/CompareContext";
import { useTheme } from "../context/ThemeContext";
import "./Navbar.css";

const Navbar = () => {

  const navigate = useNavigate();
  const location = useLocation();

  const { dark, toggleTheme } = useTheme(); // ✅ FIXED
  const { compareList } = useCompare();

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "null");
    setIsLoggedIn(!!token);
    setIsAdmin(user?.role === "admin");
  }, [location]);

  /* SCROLL EFFECT */
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    setIsAdmin(false);
    navigate("/");
  };

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>

      {/* LOGO */}
      <Link to="/" className="logo">
        🏨 StayFinder
      </Link>

      <div className="nav-links">

        {/* 🌙 DARK MODE */}
        <button className="theme-btn" onClick={toggleTheme}>
          {dark ? "☀️" : "🌙"}
        </button>

        {/* LINKS */}
        <Link to="/" className={location.pathname === "/" ? "active" : ""}>
          Home
        </Link>

        {/* COMPARE */}
        <Link to="/compare" className="compare-link">
          Compare
          {compareList.length > 0 && (
            <span className="compare-badge">
              {compareList.length}
            </span>
          )}
        </Link>

        <Link to="/wishlist">
          Wishlist
        </Link>

        {/* ACCOUNT */}
        {isLoggedIn && (
          <Link to="/account">
            My Account
          </Link>
        )}

        {/* ADMIN */}
        {isAdmin && (
          <Link to="/admin">
            Admin
          </Link>
        )}

        {/* AUTH */}
        {!isLoggedIn ? (
          <>
            <Link to="/login" className="btn-outline">
              Login
            </Link>

            <Link to="/register" className="btn-primary">
              Register
            </Link>
          </>
        ) : (
          <button className="btn-logout" onClick={handleLogout}>
            Logout
          </button>
        )}

      </div>

    </nav>
  );
};

export default Navbar;