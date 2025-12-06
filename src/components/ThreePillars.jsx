import React from 'react';
import styles from '../styles/ThreePillars.module.css';
import { brands } from '../data/brands';
import { FaMapMarkerAlt } from 'react-icons/fa';

const ThreePillars = () => {
    return (
        <section className={styles.pillars}>
            <div className={styles.container}>
                {brands.map((brand) => (
                    <div
                        key={brand.id}
                        className={styles.card}
                        style={{
                            borderColor: brand.color,
                            backgroundColor: brand.background // 10% opacity color from data
                        }}
                    >
                        {/* Location Badge */}
                        <div className={styles.locationBadge} title="Yogyakarta & Kudus">
                            <FaMapMarkerAlt color="white" size={10} />
                        </div>

                        <img src={brand.image} alt={brand.name} className={styles.image} />

                        <h3 className={styles.tagline}>{brand.tagline}</h3>

                        <div className={styles.buttons}>
                            <a href={`https://wa.me/${brand.whatsappNumber}`} className={styles.button}>
                                {brand.cta1}
                            </a>
                            <a href={brand.shopeeLink} className={styles.button} target="_blank" rel="noopener noreferrer">
                                {brand.cta2}
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ThreePillars;
