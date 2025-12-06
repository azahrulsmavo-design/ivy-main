import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import BrandGallery from './components/BrandGallery'; // This is "Our Work" (4 cols)
import ProjectGallery from './components/ProjectGallery'; // This is "Project Gallery" (Masonry)
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';

function App() {
    return (
        <div className="app">
            <ScrollProgress />
            <Header />
            <HeroSection />
            <BrandGallery />
            <AboutSection />
            <ProjectGallery />
            <Footer />
        </div>
    );
}

export default App;
