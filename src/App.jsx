import { useEffect } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  useEffect(() => {
    const icons = document.querySelectorAll('.icon-circle, .tech-icon');

    icons.forEach((icon) => {
      const svg = icon.querySelector('svg');
      let animationFrame;

      const onMove = (e) => {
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
    });

    const handleScroll = () => {
      document.querySelectorAll('.section, .hero').forEach((section) => {
        const offset = section.getBoundingClientRect().top / window.innerHeight;
        section.style.transform = `perspective(1200px) translateZ(${offset * -100}px)`;
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app">
      <Navbar />
      <main className="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
