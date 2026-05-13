import React, { Suspense } from 'react';
import Hero from './components/Hero';
import Services from './components/Services';

// Lazy load below-the-fold components
const Pricing = React.lazy(() => import('./components/Pricing'));
const Footer = React.lazy(() => import('./components/Footer'));

function App() {
  return (
    <div className="min-h-screen font-arabic">
      {/* Background base */}
      <div className="fixed inset-0 bg-background -z-50" />
      
      {/* Header / Navbar could go here */}
      <header className="py-6 px-8 flex justify-between items-center max-w-7xl mx-auto w-full z-40 relative">
        <div className="text-2xl font-bold text-white tracking-wider">
          <span className="text-primary">A</span>dam <span className="text-secondary">A</span>del
        </div>
        <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-300">
          <a href="#" className="hover:text-primary transition-colors">الرئيسية</a>
          <a href="#" className="hover:text-primary transition-colors">الخدمات</a>
          <a href="#" className="hover:text-primary transition-colors">الأسعار</a>
          <a href="#" className="hover:text-primary transition-colors">اتصل بنا</a>
        </nav>
      </header>

      <main>
        <Hero />
        <Services />
        
        {/* Suspense boundary for lazy loaded components */}
        <Suspense fallback={
          <div className="py-20 flex justify-center items-center">
            <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          </div>
        }>
          <Pricing />
          <Footer />
        </Suspense>
      </main>
    </div>
  );
}

export default App;
