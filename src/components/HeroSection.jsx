import React, { useEffect, useState } from 'react';
import styles from '../styles/HeroSection.module.css';

const HeroSection = () => {
    // Super HD Image (Luxury Fashion / Editorial Vibe)
    const heroImage = "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=3000&auto=format&fit=crop";

    const [offset, setOffset] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            setOffset(window.pageYOffset);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <section className={styles.heroSection}>
            <div className={styles.bgWrapper}>
                <img
                    src={heroImage}
                    alt="Ivy Main"
                    className={styles.heroImage}
                    style={{ transform: `translateY(${offset * 0.5}px)` }}
                />
            </div>
            {/* Overlay if needed for extra darkening, otherwise just image filter */}
            {/* <div className={styles.overlay}></div> */}

            <div className={styles.content}>
                <h1 className={styles.headline}>Elevate Your Mind & Style.</h1>
                <p className={styles.subtext}>EDUCATION / FASHION / CURATED</p>
                <a href="#brands" className={styles.heroButton}>
                    VIEW WORK
                </a>
            </div>
        </section>
    );
};

export default HeroSection;
