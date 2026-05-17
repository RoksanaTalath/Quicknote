import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Toaster } from "react-hot-toast";
import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
    <Toaster
      position="bottom-right"
      toastOptions={{
        duration: 3000,
        style: {
          background: "#302b22",
          color: "#e8e5de",
          border: "1px solid #4a4133",
          borderRadius: "12px",
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "14px",
        },
        success: {
          iconTheme: { primary: "#f59e0b", secondary: "#302b22" },
        },
        error: {
          iconTheme: { primary: "#ef4444", secondary: "#302b22" },
        },
      }}
    />
  </StrictMode>
);
