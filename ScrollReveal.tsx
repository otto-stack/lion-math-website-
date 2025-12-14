import React from 'react';
import { ScrollRevealProps } from '../types';

export const ScrollReveal: React.FC<ScrollRevealProps> = ({ children, className = "", delay = 0, style = {} }) => {
    return (
        <div 
            className={`animate-on-scroll ${className}`} 
            style={{ transitionDelay: `${delay}ms`, ...style }}
        >
            {children}
        </div>
    );
};
