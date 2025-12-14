import { ReactNode, CSSProperties } from 'react';

export type ViewType = 'home' | 'about' | 'brochure' | 'comparison' | 'materials' | 'enrollment' | 'features' | 'results' | 'courses' | 'contact';

export interface ScrollRevealProps {
    children: ReactNode;
    className?: string;
    delay?: number;
    style?: CSSProperties;
}

export interface NavbarProps {
    currentView: string;
    onChangeView: (view: ViewType) => void;
}

export interface PageProps {
    onBack: () => void;
}
