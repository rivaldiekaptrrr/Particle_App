import React, { useState, useEffect } from 'react';
import ParticleBackground from './components/ParticleBackground';
import Hero from './components/Hero';
import Timeline from './components/Timeline';
import Gallery from './components/Gallery';
import Letter from './components/Letter';
import Reasons from './components/Reasons';
import GestureController from './components/GestureController';
import { dummyData } from './data';

function App() {
  const [interactionPos, setInteractionPos] = useState({ x: 0.5, y: 0.5 });
  const [isHandActive, setIsHandActive] = useState(false);

  // Handle Mouse Move
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isHandActive) {
        setInteractionPos({
          x: e.clientX / window.innerWidth,
          y: e.clientY / window.innerHeight
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isHandActive]);

  // Handle Gesture
  const handleGesture = (pos) => {
    if (pos) {
      setIsHandActive(true);
      setInteractionPos(pos);
    } else {
      setIsHandActive(false);
      // Optional: keep last pos or let mouse take over immediately
    }
  };

  return (
    <div className="min-h-screen relative text-white selection:bg-pink-500 selection:text-white">
      <ParticleBackground interactionPos={interactionPos} />

      <GestureController onGesture={handleGesture} />

      <main className="relative z-10">
        <Hero data={dummyData} />
        <Timeline data={dummyData} />
        <Gallery data={dummyData} />
        <Reasons data={dummyData} />
        <Letter />

        <footer className="py-8 text-center text-pink-500/50 text-sm">
          <p>Made with ❤️ & Stardust</p>
        </footer>
      </main>
    </div>
  );
}

export default App;
