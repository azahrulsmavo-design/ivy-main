import React, { useState, useEffect } from 'react';

const ScrollProgress = () => {
    const [scrollPercent, setScrollPercent] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const scrollTop = window.scrollY;
            const docHeight = document.body.offsetHeight;
            const winHeight = window.innerHeight;

            // Calculate percentage
            const totalDocScrollLength = docHeight - winHeight;
            const scrollPercent = (scrollTop / totalDocScrollLength) * 100;

            setScrollPercent(scrollPercent);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="scroll-progress">
            <div className="scroll-progress-bar" style={{ width: `${scrollPercent}%` }} />
        </div>
    );
};

export default ScrollProgress;
