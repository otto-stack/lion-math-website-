import React, { useState } from 'react';
import { useScrollAnimation } from './hooks';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { 
  Hero, 
  PainPoints, 
  About, 
  Features, 
  Results, 
  Courses, 
  IGShowcase 
} from './components/HomeSections';
import { 
  BrochurePage, 
  ComparisonPage, 
  MaterialsPage, 
  EnrollmentPage 
} from './components/DetailPages';
import { ViewType } from './types';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('home');

  useScrollAnimation(currentView);

  const handleChangeView = (view: ViewType) => {
    setCurrentView(view);
  };

  return (
    <div className="font-sans text-gray-800 bg-gray-50 selection:bg-[#C5A059] selection:text-white overflow-x-hidden">
      <style>{`
        .hero-bg {
            background-color: #1a1a1a;
            background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C5A059' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
        }
        @keyframes fade-in-up {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
            animation: fade-in-up 0.8s ease-out forwards;
        }

        /* Scroll Animation Styles */
        .animate-on-scroll {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.8s cubic-bezier(0.2, 0.8, 0.2, 1), transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        .animate-on-scroll.visible {
            opacity: 1;
            transform: translateY(0);
        }
      `}</style>
      
      <Navbar currentView={currentView} onChangeView={handleChangeView} />
      
      <main>
        {currentView === 'home' && (
          <>
            <Hero />
            <PainPoints />
            <About />
            <Features />
            <Results />
            <Courses />
            <IGShowcase />
          </>
        )}

        {currentView === 'brochure' && (
          <BrochurePage onBack={() => handleChangeView('home')} />
        )}

        {currentView === 'comparison' && (
          <ComparisonPage onBack={() => handleChangeView('home')} />
        )}

        {currentView === 'materials' && (
          <MaterialsPage onBack={() => handleChangeView('home')} />
        )}

        {currentView === 'enrollment' && (
          <EnrollmentPage onBack={() => handleChangeView('home')} />
        )}
      </main>

      <Footer />
    </div>
  );
}