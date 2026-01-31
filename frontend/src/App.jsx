import { Link, Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";

function App() {
  const location = useLocation();

  return (
    <div style={{ fontFamily: "Segoe UI, sans-serif" }}>
      {/* NAVBAR */}
      <nav style={navbarStyle}>
        <h2 style={logoStyle}>📝 Task Manager</h2>

        <div>
          <Link
            to="/"
            style={{
              ...navLinkStyle,
              ...(location.pathname === "/" ? activeLink : {}),
            }}
          >
            Home
          </Link>

          <Link
            to="/about"
            style={{
              ...navLinkStyle,
              ...(location.pathname === "/about" ? activeLink : {}),
            }}
          >
            About
          </Link>
        </div>
      </nav>

      {/* ROUTES */}
      <div style={pageContainer}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </div>
  );
}

/* ---------------- STYLES ---------------- */

const navbarStyle = {
  position: "sticky",
  top: 0,
  zIndex: 1000,
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "14px 40px",
  background: "linear-gradient(135deg, #43cea2, #185a9d)",
  boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
};

const logoStyle = {
  margin: 0,
  color: "white",
  fontWeight: "700",
  letterSpacing: "1px",
};

const navLinkStyle = {
  marginLeft: "25px",
  fontSize: "17px",
  color: "white",
  textDecoration: "none",
  padding: "6px 12px",
  borderRadius: "20px",
  transition: "all 0.3s ease",
};

const activeLink = {
  backgroundColor: "rgba(255,255,255,0.25)",
};

const pageContainer = {
  padding: "30px",
  minHeight: "100vh",
  backgroundColor: "#f4f6f8",
};

export default App;
