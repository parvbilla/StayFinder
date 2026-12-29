import { useState, useEffect, useRef } from "react";
import "./CouponPopup.css";

const MAX_SHOWS  = 4;
const FIRST_DELAY = 2000;   // 2s before first show
const REPEAT_MS   = 5000;   // 5s between re-shows

const CouponPopup = () => {
  const [show,     setShow]     = useState(false);
  const [email,    setEmail]    = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [copied,   setCopied]   = useState(false);
  const [closing,  setClosing]  = useState(false);

  // Refs avoid stale closures inside timers
  const visibleRef  = useRef(false);
  const timerRef    = useRef(null);

  useEffect(() => {
    // Never show if already subscribed
    if (localStorage.getItem("isSubscribed") === "true") return;

    const schedule = () => {
      const count = parseInt(localStorage.getItem("popupCount") || "0", 10);
      if (count >= MAX_SHOWS) return;

      const delay = count === 0 ? FIRST_DELAY : REPEAT_MS;

      timerRef.current = setTimeout(() => {
        // Re-check subscription in case user subscribed while timer was running
        if (localStorage.getItem("isSubscribed") === "true") return;
        if (visibleRef.current) return; // already visible

        const currentCount = parseInt(localStorage.getItem("popupCount") || "0", 10);
        if (currentCount >= MAX_SHOWS) return;

        localStorage.setItem("popupCount", String(currentCount + 1));
        visibleRef.current = true;
        setShow(true);
      }, delay);
    };

    schedule();

    return () => clearTimeout(timerRef.current);
  }, []); // eslint-disable-line

  // After popup is hidden (not subscribed), schedule the next appearance
  useEffect(() => {
    if (show || unlocked) return;
    if (localStorage.getItem("isSubscribed") === "true") return;

    const count = parseInt(localStorage.getItem("popupCount") || "0", 10);
    if (count === 0 || count >= MAX_SHOWS) return;

    timerRef.current = setTimeout(() => {
      if (localStorage.getItem("isSubscribed") === "true") return;
      if (visibleRef.current) return;

      const c = parseInt(localStorage.getItem("popupCount") || "0", 10);
      if (c >= MAX_SHOWS) return;

      localStorage.setItem("popupCount", String(c + 1));
      visibleRef.current = true;
      setShow(true);
    }, REPEAT_MS);

    return () => clearTimeout(timerRef.current);
  }, [show, unlocked]);

  const handleUnlock = () => {
    if (!email.includes("@")) { alert("Enter a valid email"); return; }
    localStorage.setItem("isSubscribed", "true");
    localStorage.removeItem("popupCount");
    clearTimeout(timerRef.current);
    setUnlocked(true);
  };

  const closePopup = () => {
    setClosing(true);
    setTimeout(() => {
      setClosing(false);
      setShow(false);
      visibleRef.current = false;
    }, 280);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText("STAY20");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!show) return null;

  return (
    <div className={`cp-overlay${closing ? " cp-overlay--out" : ""}`} onClick={closePopup}>
      <div className={`cp-box${closing ? " cp-box--out" : ""}`} onClick={(e) => e.stopPropagation()}>

        <button className="cp-close" onClick={closePopup} aria-label="Close">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {!unlocked ? (
          <>
            <div className="cp-badge">Limited Time Offer</div>
            <div className="cp-hero">
              <div className="cp-emoji">🎉</div>
              <h2 className="cp-title">Get 20% OFF!</h2>
              <p className="cp-subtitle">Subscribe to unlock your exclusive coupon code instantly</p>
            </div>
            <div className="cp-trust">
              <span>🔒 No spam</span><span>·</span>
              <span>✅ Instant delivery</span><span>·</span>
              <span>🎁 1-time use</span>
            </div>
            <div className="cp-input-wrap">
              <span className="cp-input-icon">✉️</span>
              <input
                className="cp-input"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleUnlock()}
                type="email"
              />
            </div>
            <button className="cp-btn" onClick={handleUnlock}>
              <span>Unlock My Coupon</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
            <p className="cp-terms">By subscribing you agree to our privacy policy</p>
          </>
        ) : (
          <>
            <div className="cp-success-icon">🎊</div>
            <h2 className="cp-title">Your Coupon is Ready!</h2>
            <p className="cp-subtitle">Use this code at checkout to save 20%</p>
            <div className="cp-coupon-box">
              <div className="cp-coupon-label">YOUR COUPON CODE</div>
              <div className="cp-coupon-row">
                <span className="cp-coupon-code">STAY20</span>
                <button className={`cp-copy-btn${copied ? " cp-copy-btn--copied" : ""}`} onClick={handleCopy}>
                  {copied ? "Copied ✅" : "Copy"}
                </button>
              </div>
            </div>
            <p className="cp-coupon-note">🕐 Valid for 24 hours · Single use only</p>
            <button className="cp-btn" onClick={closePopup}>
              <span>Start Booking</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </>
        )}

      </div>
    </div>
  );
};

export default CouponPopup;
