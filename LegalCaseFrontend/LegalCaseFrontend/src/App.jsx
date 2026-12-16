import React from "react";
import { Routes, Route } from "react-router-dom";

import GlobalStyles from "./styles/GlobalStyles";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";
import DashboardClient from "./pages/DashboardClient";
import DashboardLawyer from "./pages/DashboardLawyer";

function App() {
  return (
    <div className="app-shell">
      <GlobalStyles />
      <Navbar />

      <div className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard-client" element={<DashboardClient />} />
          <Route path="/dashboard-lawyer" element={<DashboardLawyer />} />
        </Routes>
      </div>

      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;
