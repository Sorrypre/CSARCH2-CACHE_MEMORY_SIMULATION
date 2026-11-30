import React, { useEffect, useRef, useState } from "react";

// Wraps content and fades it in the first time it scrolls into view
// direction: "up" (default), "left", or "right" picks where it slides in from
// delay (in ms) waits a bit before the fade starts, so sections can appear one after another
export default function FadeIn({ children, direction = "up", delay = 0 }) {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        // The observer fires when the wrapper enters the screen
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);      // trigger the fade-in
                    observer.disconnect(); // only animate once
                }
            },
            { threshold: 0.15 } // fire when 15% of it is visible
        );
        observer.observe(ref.current);
        return () => observer.disconnect(); // cleanup
    }, []);

    return (
        <div
            ref={ref}
            className={`fade-in-section fade-${direction} ${visible ? "is-visible" : ""}`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {children}
        </div>
    );
}