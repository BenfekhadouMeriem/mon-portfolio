import { useEffect } from 'react';
import { I18nProvider } from '../../i18n/I18nProvider';

import Navbar from './Navbar';
import Hero from './Hero';
import About from './About';
import Experience from './Experience';
import Education from './Education';

import Skills from './Skills';
import Projects from './Projects';
import Certificates from './Certificates';
import Contact from './Contact';
import Footer from './Footer';

export default function App() {
  useEffect(() => {
    if (document.body.classList.contains("reduce-motion")) return;

    const icons = document.querySelectorAll<HTMLElement>('.icon-circle, .tech-icon');
    const cleanups: (() => void)[] = [];

    icons.forEach((icon) => {
      const svg = icon.querySelector('svg');
      let animationFrame = 0;

      const onMove = (e: MouseEvent) => {
        const rect = icon.getBoundingClientRect();
        const x = ((e.clientX - rect.left) - rect.width / 2) / 4;
        const y = ((e.clientY - rect.top) - rect.height / 2) / 4;
        icon.style.setProperty('--reflect-x', `${50 + x}%`);
        icon.style.setProperty('--reflect-y', `${50 + y}%`);
        cancelAnimationFrame(animationFrame);
        animationFrame = requestAnimationFrame(() => {
          icon.style.transform = `perspective(1000px) rotateX(${-y}deg) rotateY(${x}deg) scale(1.15) translateZ(30px)`;
          if (svg) {
            svg.style.transform = `perspective(1000px) rotateX(${-y * 0.5}deg) rotateY(${x * 0.5}deg) translateZ(20px)`;
          }
        });
      };
      const onLeave = () => {
        cancelAnimationFrame(animationFrame);
        icon.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1) translateZ(0)';
        if (svg) svg.style.transform = 'perspective(1000px) translateZ(0)';
      };
      icon.addEventListener('mousemove', onMove);
      icon.addEventListener('mouseleave', onLeave);
      cleanups.push(() => {
        icon.removeEventListener('mousemove', onMove);
        icon.removeEventListener('mouseleave', onLeave);
      });
    });

    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        document.querySelectorAll<HTMLElement>('.section, .hero').forEach((section) => {
          const offset = section.getBoundingClientRect().top / window.innerHeight;
          section.style.transform = `perspective(1200px) translateZ(${offset * -100}px)`;
        });
        ticking = false;
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    cleanups.push(() => window.removeEventListener('scroll', handleScroll));
    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <I18nProvider>
      <div className="app">
      <Navbar />
      <main className="main">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Education />
        <Certificates />
        <Contact />
      </main>
        <Footer />
      </div>
    </I18nProvider>
  );
}
