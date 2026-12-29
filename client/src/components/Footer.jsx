import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {

  const year = new Date().getFullYear();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubscribe = async () => {

    if (!email.includes("@")) {
      setMessage("Enter valid email");
      return;
    }

    try {
      setLoading(true);

      await new Promise((res) => setTimeout(res, 1000));

      setMessage("🎉 You're subscribed!");
      setEmail("");

    } catch {
      setMessage("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (

    <footer className="footer">

      <div className="footer-container">

        {/* BRAND */}
        <div className="footer-brand">
          <h2>🏨 StayFinder</h2>
          <p>
            Find and compare the best hotels, resorts and stays worldwide.
          </p>

          <div className="socials">
            <a href="https://www.facebook.com/"><i className="fab fa-facebook"></i></a>
            <a href="https://www.instagram.com/"><i className="fab fa-instagram"></i></a>
            <a href="https://x.com/"><i className="fab fa-twitter"></i></a>
          </div>
        </div>

        {/* LINKS */}
        <div className="footer-links">

          <div>
            <h4>Company</h4>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div>
            <h4>Support</h4>
            <Link to="/support">Help Center</Link>
            <Link to="/faq">FAQs</Link>
            <Link to="/my-bookings">My Bookings</Link>
          </div>

          <div>
            <h4>Legal</h4>
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
            <Link to="/refund">Refund</Link>
          </div>

        </div>

        {/* NEWSLETTER */}
        <div className="footer-newsletter">

          <h4>Get Deals</h4>

          <p>Sign up for exclusive hotel offers.</p>

          <div className="newsletter-box">

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
            />

            <button onClick={handleSubscribe}>
              {loading ? "..." : "Subscribe"}
            </button>

          </div>

          {message && <p className="msg">{message}</p>}

        </div>

      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">

        <p>© {year} StayFinder</p>

        <div>
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
          <Link to="/cookies">Cookies</Link>
        </div>

      </div>

    </footer>

  );
};

export default Footer;