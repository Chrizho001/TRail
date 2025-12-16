import React, { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeatureShowcase from "./components/FeatureShowcase";
import InfoGrid from "./components/InfoGrid";
import CardStream from "./components/CardStream";
import ClaimSection from "./components/ClaimSection";
import Influence from "./components/Influence";
import Arena from "./components/Arena";
import BadgeLogs from "./components/BadgeLogs";
import Leaderboard from "./components/Leaderboard";
import Roadmap from "./components/Roadmap";
import Footer from "./components/Footer";

import HowItWorks from "./pages/HowitWorks";
import ForPlayers from "./pages/ForPlayers";
import ForCreators from "./pages/ForCreators";
import ForEnterprise from "./pages/ForEnterprise";
import BookAPilot from "./pages/BookAPilot";
import Waitlist from "./pages/Waitlist";

import "./styles/App.css";

function HomePage() {
    return (
        <>
            <Hero />
            <FeatureShowcase />
            <InfoGrid />
            <CardStream />
            <ClaimSection />
            <Influence />
            <Arena />
            <BadgeLogs />
            <Leaderboard />
            <Roadmap />
        </>
    );
}

export default function App() {
    const location = useLocation();

    useEffect(() => {
        if (window.gtag) {
            window.gtag("event", "page_view", {
                page_path: location.pathname,
            });
        }
    }, [location]);

    return (
        <div className="app">
            <Navbar />
            <main>
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/how-it-works" element={<HowItWorks />} />
                    <Route path="/for-players" element={<ForPlayers />} />
                    <Route path="/for-creators" element={<ForCreators />} />
                    <Route path="/for-enterprise" element={<ForEnterprise />} />
                    <Route path="/book-a-pilot" element={<BookAPilot />} />
                    <Route path="/waitlist" element={<Waitlist />} />
                </Routes>
            </main>
            <Footer />
        </div>
    );
}
