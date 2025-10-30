
import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Stack from './components/Stack';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

export default function Home() {
  return (
    <div className="bg-black text-white min-h-screen">
      <Header />
      <Hero />
      <About />
      <Services />
      <Stack />
      <ContactForm />
      <Footer />
    </div>
  );
}
