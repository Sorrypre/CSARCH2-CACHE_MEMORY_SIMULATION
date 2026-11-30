import React from "react";
import { Routes, Route } from "react-router";
import Navbar from "./components/NavBar";
import AboutPage from "./routes/About";
import HomePage from "./routes/Home";
import SpecsPage from "./routes/Specs";
import SimPage from "./routes/Sim";

export default function App() {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/specs" element={<SpecsPage />} />
                <Route path="/sim" element={<SimPage />} />
            </Routes>
        </div>
    );
}