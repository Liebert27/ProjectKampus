import React from "react";
import Hero from "../components/Hero";
import About from "../components/About";
import TopProducts from "../components/TopProducts"; 
import Testimonials from "../components/Testimonials";

export default function LandingPage() {
    return (
        <div>
            <Hero />
            
            <About />
            
            <TopProducts />
            <Testimonials />
        </div>
    );
}