import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { HowWeWork } from './components/HowWeWork';
import { Approach } from './components/Approach';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  const [selectedService, setSelectedService] = useState('');

  const handleSelectService = (serviceOption) => {
    setSelectedService(serviceOption);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <Header />
      <main id="main-content">
        <Hero />
        <Services onSelectService={handleSelectService} />
        <HowWeWork />
        <Approach />
        <Contact selectedService={selectedService} />
      </main>
      <Footer onSelectService={handleSelectService} />
    </>
  );
}

export default App;
