import Navbar   from './components/Navbar';
import Hero     from './components/Hero';
import Stats    from './components/Stats';
import Services from './components/Services';
import Process  from './components/Process';
import About    from './components/About';
import Values   from './components/Values';
import Contact  from './components/Contact';
import CTAStrip from './components/CTAStrip';
import Footer   from './components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <Process />
      <About />
      <Values />
      <Contact />
      <CTAStrip />
      <Footer />
    </>
  );
}
