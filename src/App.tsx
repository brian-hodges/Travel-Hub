import React, { useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import FeaturedDestinations from './components/FeaturedDestinations';
import HotelListings from './components/HotelListings';
import BookingModal from './components/BookingModal';
import Footer from './components/Footer';

function App() {
  const [bookingModal, setBookingModal] = useState({
    isOpen: false,
    hotelName: '',
    price: 0
  });

  const openBookingModal = (hotelName: string, price: number) => {
    setBookingModal({ isOpen: true, hotelName, price });
  };

  const closeBookingModal = () => {
    setBookingModal({ isOpen: false, hotelName: '', price: 0 });
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <FeaturedDestinations />
      <HotelListings />
      <Footer />
      
      <BookingModal
        isOpen={bookingModal.isOpen}
        onClose={closeBookingModal}
        hotelName={bookingModal.hotelName}
        price={bookingModal.price}
      />
    </div>
  );
}

export default App;