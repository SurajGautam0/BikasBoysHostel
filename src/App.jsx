import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';

import Features from './components/Features';

import Rooms from './components/Rooms';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Location from './components/Location';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="min-h-screen bg-white">
      <Navbar onOpenBooking={openModal} />
      <Hero onOpenBooking={openModal} />

      <Features />
      <Rooms onOpenBooking={openModal} />
      <Gallery />
      <Testimonials />
      <Location />
      <Footer />
      <BookingModal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
}

export default App;
