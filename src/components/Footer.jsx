import React from 'react';
import { FaInstagram, FaWhatsapp, FaEnvelope } from 'react-icons/fa';
import styles from '../styles/Footer.module.css';

const Footer = () => {
    return (
        <footer className={styles.footer} id="contact">
            {/* Block 1: Logo */}
            <div className={styles.logoBlock}>
                <h2 className={styles.logoText}>IVY GROUP</h2>
            </div>

            {/* Block 2: Info */}
            <div className={styles.infoBlock}>
                <p>Yogyakarta, Indonesia &nbsp;·&nbsp; Est. 2025</p>
            </div>

            {/* Block 3: Icons Row (Email, Phone, 3x Instagram) */}
            <div className={styles.iconRow}>
                <a href="mailto:info@ivygroup.id" className={styles.iconLink} title="Email Us">
                    <FaEnvelope />
                </a>
                <a href="https://wa.me/6285755931596" className={styles.iconLink} title="WhatsApp">
                    <FaWhatsapp />
                </a>
                <div className={styles.dividerVertical}></div>
                <a href="https://instagram.com/ivyposh" target="_blank" rel="noopener noreferrer" className={styles.iconLink} title="Ivy Posh">
                    <FaInstagram />
                </a>
                <a href="https://instagram.com/ivyenglishcourseyogyakarta" target="_blank" rel="noopener noreferrer" className={styles.iconLink} title="Ivy English Course">
                    <FaInstagram />
                </a>
                <a href="https://instagram.com/ivylecharpe" target="_blank" rel="noopener noreferrer" className={styles.iconLink} title="Ivy L’echarpe">
                    <FaInstagram />
                </a>
            </div>

            {/* Block 4: Copyright */}
            <div className={styles.copyrightBlock}>
                <div className={styles.microLine}></div>
                <p>© 2025 Ivy Group. All Rights Reserved. &nbsp;|&nbsp; Website by Azahr</p>
            </div>
        </footer>
    );
};

export default Footer;
