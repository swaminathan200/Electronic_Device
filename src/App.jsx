import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navigation from "./Components/Navigation";
import Home from "./Components/Home";
import WhatWeBuy from "./Components/WhatWeBuy";
import Condition from "./Components/Condition";
import Weaccept from "./Components/Weaccept";
import HowItWork from "./Components/HowItWork";
import About from "./Components/About";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";


const App = () => {
  return (
    <BrowserRouter>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/what-we-buy" element={<WhatWeBuy />} />
        <Route path="/condition" element={<Condition />} />
        <Route path="/we-accept" element={<Weaccept />} />
        <Route path="/how-it-works" element={<HowItWork />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

      </Routes>
      <Footer />
    </BrowserRouter>
  );
};

export default App;
