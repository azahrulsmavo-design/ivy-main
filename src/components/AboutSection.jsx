import React from 'react';
import styles from '../styles/AboutSection.module.css';

const AboutSection = () => {
    // Placeholder image for the "Person/Craftsman" look
    const aboutImage = "https://images.unsplash.com/photo-1601058268499-e52658b8bb88?q=80&w=2000&auto=format&fit=crop";

    return (
        <section className={styles.aboutSection} id="about">
            <div className={styles.container}>
                {/* Left: Image with offset border */}
                <div className={styles.imageWrapper}>
                    <div className={styles.imageFrame}>
                        <img src={aboutImage} alt="Craftsman" className={styles.image} />
                    </div>
                </div>

                {/* Right: Text Content */}
                <div className={styles.content}>
                    <div className={styles.sectionLabel}></div>
                    <h2 className={styles.headline}>MASTERING THE<br />ART OF DESIGN</h2>
                    <p className={styles.description}>
                        We believe that true luxury lies in the details. Every piece is a testament to
                        intentional design, where form meets function in a silence that speaks volumes.
                        Our approach is rooted in the appreciation of raw materials and the precise
                        hands that shape them.
                    </p>
                    <a href="#contact" className={styles.link}>
                        READ OUR STORY
                    </a>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
