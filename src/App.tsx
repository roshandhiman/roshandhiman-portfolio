import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import MatrixBackground from './components/MatrixBackground';

export default function App() {
  return (
    <div className="min-h-screen bg-dark-900 text-gray-200">
      {/* Hacking-style animated background */}
      <MatrixBackground />

      {/* CRT scanline overlay */}
      <div className="matrix-scanline" />
      <div className="crt-overlay" />

      {/* Main content */}
      <div className="relative" style={{ zIndex: 3 }}>
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
