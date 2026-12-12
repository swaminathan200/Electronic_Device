import React, { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navigation from "./Components/Navigation";
import Footer from "./Components/Footer";

// ============================================================
// LAZY LOADING
// ============================================================

const Home = lazy(() => import("./Components/Home"));
const WhatWeBuy = lazy(() => import("./Components/WhatWeBuy"));

const Weaccept = lazy(() => import("./Components/Weaccept"));
const HowItWork = lazy(() => import("./Components/HowItWork"));
const About = lazy(() => import("./Components/About"));
const Contact = lazy(() => import("./Components/Contact"));
const Product = lazy(() => import("./Components/Product"));

// ============================================================
// LOADING COMPONENT
// ============================================================

const Loading = () => {
  return (
    <div
      style={{
        minHeight: "60vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "18px",
        fontWeight: "600",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      Please wait...
    </div>
  );
};

// ============================================================
// APP
// ============================================================

const App = () => {
  return (
    <BrowserRouter>
      {/* NAVIGATION */}
      <Navigation />

      {/* PAGE CONTENT */}
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/" element={<Home />} />
             <Route path="/product" element={<Product />} />
          <Route path="/what-we-buy" element={<WhatWeBuy />} />
       
          <Route path="/we-accept" element={<Weaccept />} />
          <Route path="/how-it-works" element={<HowItWork />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
       
        </Routes>
      </Suspense>

      {/* FOOTER */}
      <Footer />
    </BrowserRouter>
  );
};

export default App;