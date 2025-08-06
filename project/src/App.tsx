import React, { useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import WhyChoose from './components/WhyChoose';
import Services from './components/Services';
import ServiceArea from './components/ServiceArea';
import Gallery from './components/Gallery';
import CTA from './components/CTA';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    // Smooth scroll behavior for the entire page
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Update document title
    document.title = 'AVG GARAGE - Excelență în vopsitorie și reparații auto | Cristești, Iași';
    
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="font-['Poppins',sans-serif] bg-white text-[#1A1A1A]">
      <Navigation />
      <main>
        <Hero />
        <About />
        <WhyChoose />
        <Services />
        <ServiceArea />
        <Gallery />
        <CTA />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

export default App;