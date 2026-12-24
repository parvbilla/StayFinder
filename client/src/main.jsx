import { createRoot } from "react-dom/client";
import { StrictMode } from "react";

import App from "./App.jsx";

/* 🔥 CONTEXTS */
import { ThemeProvider } from "./context/ThemeContext";
import { WishlistProvider } from "./context/WishlistContext";
import { CompareProvider } from "./context/CompareContext";

/* 🔥 GLOBAL STYLES */
import "./styles/global.css";

/* ICONS */
import "@fortawesome/fontawesome-free/css/all.min.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider>
      <WishlistProvider>
        <CompareProvider>
          <App />
        </CompareProvider>
      </WishlistProvider>
    </ThemeProvider>
  </StrictMode>
);