import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound"; // ✅ yeh line add karo
import "./App.css";

function App() {
  return (
    <Router>
      <nav className="navbar">
        <h2 className="logo">BhimaStrength</h2>
        <div className="links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/*" element={<NotFound />} /> {/* ✅ */}
      </Routes>
    </Router>
  );
}

export default App;
