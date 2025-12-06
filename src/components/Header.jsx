import React, { useState, useEffect } from 'react';
import styles from '../styles/Header.module.css';
import { FaInstagram, FaWhatsapp } from 'react-icons/fa';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [showBrands, setShowBrands] = useState(false);
    const contactWa = "https://wa.me/6285755931596";

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`${styles.header} ${isScrolled ? styles.sticky : ''}`}>
            {/* 1. Left: Logo */}
            <div className={styles.leftSection}>
                <a href="/" className={styles.logoText}>IVY GROUP</a>
            </div>

            {/* 2. Right: Nav + Icons */}
            <nav className={styles.nav}>
                <a href="#about" className={styles.navItem}>ABOUT</a>

                {/* Brands Dropdown */}
                <div
                    className={styles.navItemWrapper}
                    onMouseEnter={() => setShowBrands(true)}
                    onMouseLeave={() => setShowBrands(false)}
                >
                    <a href="#brands" className={styles.navItem}>BRANDS ▼</a>
                    <div className={`${styles.dropdown} ${showBrands ? styles.show : ''}`}>
                        <a href="#brands" className={styles.dropdownItem}>Ivy Posh</a>
                        <a href="#brands" className={styles.dropdownItem}>Ivy English Course</a>
                        <a href="#brands" className={styles.dropdownItem}>Ivy L’echarpe</a>
                    </div>
                </div>

                <a href="#contact" className={styles.navItem}>CONTACT</a>

                <div className={styles.iconGroup}>
                    <a href="https://instagram.com" target="_blank" rel="noreferrer" className={styles.icon}>
                        <FaInstagram size={18} />
                    </a>
                    <a href={contactWa} target="_blank" rel="noreferrer" className={styles.icon}>
                        <FaWhatsapp size={18} />
                    </a>
                </div>
            </nav>
        </header>
    );
};

export default Header;
