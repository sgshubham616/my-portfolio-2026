
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Experience from "./pages/Experience";
import Contact from "./pages/Contact";
import Card from './pages/Card'

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="portfolio">
        <Navbar />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/card" element={<Card />} />
            <Route
              path="*"
              element={
                <section className="section inner-page">
                  <h1 className="page-title">404 - Page not found</h1>
                  <a className="text-link" href="/">
                    Return home ↗
                  </a>
                </section>
              }
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
