import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Main from "./Components/Main";
import Navbar from "./Components/Navbar";
import About from "./Components/About";
import Service from "./Components/Service";
import Activity from "./Components/Activity";
import Experience from "./Components/Experience";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";

/* Single-page home: all sections stacked */
function HomePage() {
  return (
    <>
      <Main />
      <About />
      <Service />
      <Activity />
      <Experience />
      <Contact />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
