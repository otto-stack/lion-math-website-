import { useEffect } from 'react';

export const useScrollAnimation = (trigger: string) => {
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            },
            {
                threshold: 0.1,
                rootMargin: "0px 0px -50px 0px" 
            }
        );

        const timeoutId = setTimeout(() => {
            const hiddenElements = document.querySelectorAll('.animate-on-scroll');
            hiddenElements.forEach((el) => observer.observe(el));
        }, 100);

        return () => {
            clearTimeout(timeoutId);
            observer.disconnect();
        };
    }, [trigger]);
};
