import React from 'react';
import styles from '../styles/ProjectGallery.module.css';

const projects = [
    { id: 1, img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop", name: "Gallery / Image 01" },
    { id: 2, img: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=2000&auto=format&fit=crop", name: "Gallery / Image 02" },
    { id: 3, img: "https://images.unsplash.com/photo-1595515106967-1b081190ae61?q=80&w=2000&auto=format&fit=crop", name: "Gallery / Image 03" },
    { id: 4, img: "https://images.unsplash.com/photo-1617806118233-18e1de247200?q=80&w=2000&auto=format&fit=crop", name: "Gallery / Image 04" },
    { id: 5, img: "https://images.unsplash.com/photo-1595514020180-5658f8c02054?q=80&w=2000&auto=format&fit=crop", name: "Gallery / Image 05" },
    { id: 6, img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=2000&auto=format&fit=crop", name: "Gallery / Image 06" },
    { id: 7, img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2000&auto=format&fit=crop", name: "Gallery / Image 07" },
    { id: 8, img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2000&auto=format&fit=crop", name: "Gallery / Image 08" },
];

const ProjectGallery = () => {
    return (
        <section className={styles.section}>
            <div className={styles.header}>
                <h2 className={styles.title}>Visual Journal</h2>
            </div>

            <div className={styles.masonryGrid}>
                {projects.map((item) => (
                    <div key={item.id} className={styles.gridItem}>
                        <img src={item.img} alt={item.name} className={styles.image} />

                        {/* Corner Label */}
                        <div className={styles.cornerLabel}>
                            {item.name}
                        </div>

                        {/* Hover Overlay */}
                        <div className={styles.overlay}></div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ProjectGallery;
