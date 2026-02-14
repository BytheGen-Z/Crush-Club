import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import Features from './components/Features';
import SocialProof from './components/SocialProof';
import FeaturePreview from './components/FeaturePreview';
import CTA from './components/CTA';
import Footer from './components/Footer';
import LinktreeBanner from './components/LinktreeBanner';
import Modal from './components/Modal';
import './App.css';

function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('signup');

  const openModal = (mode = 'signup') => {
    setModalMode(mode);
    setModalOpen(true);
  };

  return (
    <div className="App">
      <LinktreeBanner />
      <Navbar onOpenModal={openModal} />
      <Hero onOpenModal={openModal} />
      <HowItWorks />
      <Features />
      <SocialProof />
      <FeaturePreview />
      <CTA onOpenModal={openModal} />
      <Footer />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} initialMode={modalMode} />
    </div>
  );
}

export default App;
