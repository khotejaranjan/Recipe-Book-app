import { useState } from 'react'
//Routing
import { Routes, Route } from "react-router"
import "./App.css";
//components
import Footer from "./Components/Footer";
import List from "./Components/List";
import ListItem from "./Components/ListItem";
import Navbar from "./Components/Navbar";
import Sidebar from "./Components/Sidebar";
//Pages
import About from "./Pages/About"
import Home from "./Pages/Home"
import ItemDetails from "./Pages/ItemDetails"
import NotFound from "./Pages/NotFound"



function App() {
  return (
    <div className="min-h-screen bg-orange-50 flex flex-col items-center justify-center">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/Items/:itemDetails" element={<Items />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

    </div>
  )
}

export default App
