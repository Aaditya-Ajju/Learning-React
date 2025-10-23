import React from "react";
import { Link } from "react-router-dom"; // ✅ bas Link import kar le

export default function NotFound() {
  const container = {
    minHeight: "70vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "24px",
    boxSizing: "border-box",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    color: "#222",
    background: "linear-gradient(180deg, #f7f9fc 0%, #ffffff 100%)",
  };

  const card = {
    textAlign: "center",
    padding: "32px",
    borderRadius: "14px",
    boxShadow: "0 10px 30px rgba(22, 28, 45, 0.08)",
    maxWidth: "720px",
    width: "100%",
  };

  const codeStyle = {
    fontSize: "88px",
    fontWeight: 800,
    margin: "0 0 8px 0",
    lineHeight: 1,
    letterSpacing: "-4px",
    display: "inline-block",
    transformOrigin: "center",
    animation: "float 3s ease-in-out infinite",
    color: "#0f172a",
  };

  const title = {
    fontSize: "22px",
    margin: "8px 0 12px 0",
    fontWeight: 700,
  };

  const text = {
    margin: "0 0 20px 0",
    color: "#394249",
    fontSize: "15px",
  };

  const linkStyle = {
    display: "inline-block",
    padding: "10px 18px",
    borderRadius: "10px",
    fontWeight: 600,
    fontSize: "14px",
    textDecoration: "none",
    background: "#0f172a",
    color: "#fff",
    boxShadow: "0 6px 18px rgba(15, 23, 42, 0.12)",
  };

  const hint = {
    marginTop: "14px",
    fontSize: "13px",
    color: "#6b7280",
  };

  const keyframes = `
    @keyframes float {
      0% { transform: translateY(0); }
      50% { transform: translateY(-8px) rotate(-2deg); }
      100% { transform: translateY(0); }
    }
  `;

  return (
    <div style={container}>
      <style>{keyframes}</style>

      <div style={card}>
        <div style={codeStyle}>404</div>
        <h1 style={title}>Page not found</h1>
        <p style={text}>
          Oops — the page you are looking for doesn't exist or has been moved.
        </p>

        {/* ✅ navigate ke jagah Link use kiya */}
        <Link to="/" style={linkStyle}>
          Go to Home
        </Link>

        <div style={hint}>
          Tip: check the URL for typos or use the main menu to navigate.
        </div>
      </div>
    </div>
  );
}
