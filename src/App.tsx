import { useEffect, useState } from 'react';
import ParticleField from '@/components/ParticleField';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Socials from '@/components/Socials';
import Work from '@/components/Work';
import LatestVideos from '@/components/LatestVideos';
import AdminPanel from '@/components/AdminPanel';
import Gallery from '@/components/Gallery';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import MusicPlayer from '@/components/MusicPlayer';

export default function App() {
  const [isAdmin, setIsAdmin] = useState(window.location.hash === '#admin');

  useEffect(() => {
    const onHash = () => setIsAdmin(window.location.hash === '#admin');
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  if (isAdmin) {
    return (
      <div className="relative min-h-screen overflow-x-clip">
        <AdminPanel />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <ParticleField />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Socials />
        <Work />
        <LatestVideos />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <MusicPlayer />
    </div>
  );
}
