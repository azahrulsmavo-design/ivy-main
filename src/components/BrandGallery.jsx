import React from 'react';
import styles from '../styles/BrandGallery.module.css';

const subBrands = [
    {
        id: 1,
        name: "Ivy Posh",
        tagline: "Luxury Fashion / Premium Clothing",
        img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2400&auto=format&fit=crop", // High-end fashion editorial
        buttonText: "VIEW BRAND"
    },
    {
        id: 2,
        name: "Ivy English Course",
        tagline: "English Learning Center",
        img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2400&auto=format&fit=crop", // Modern study/tech workspace
        buttonText: "LEARN MORE"
    },
    {
        id: 3,
        name: "Ivy L’echarpe",
        tagline: "Timeless Modest Fashion for Women",
        subTag: "Premium Hijab & Clothing",
        img: "https://images.unsplash.com/photo-1621334692723-524ca8b99132?q=80&w=2400&auto=format&fit=crop", // Elegant modest fashion/scarf
        buttonText: "VIEW BRAND"
    }
];

const BrandGallery = () => {
    return (
        <section className={styles.section} id="brands">
            <h3 className={styles.sectionTitle}>OUR BRANDS</h3>

            <div className={styles.grid}>
                {subBrands.map((brand) => (
                    <div key={brand.id} className={styles.card}>
                        <div className={styles.imageWrapper}>
                            <img src={brand.img} alt={brand.name} className={styles.image} />
                        </div>
                        <div className={styles.content}>
                            <h4 className={styles.brandName}>{brand.name}</h4>
                            <p className={styles.tagline}>
                                {brand.tagline}
                                {brand.subTag && <><br />{brand.subTag}</>}
                            </p>
                            <button className={styles.viewButton}>{brand.buttonText}</button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default BrandGallery;
