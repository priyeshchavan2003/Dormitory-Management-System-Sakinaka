    import { useState } from "react";
import { mockStats } from "/Users/priye/Dormitory-Management-System/data/mockData.js";
import Header from "../layout/Header.jsx";
import Hero from "../layout/Hero.jsx";
import RoomsSection from "../rooms/RoomsSection.jsx";
import Amenities from "../layout/Amenities.jsx";
import Contact from "../layout/Contact.jsx";
import BookingModal from "../booking/BookingModal.jsx";
import "/Users/priye/Dormitory-Management-System/src/App.css";

export default function PublicPage() {
  const [stats] = useState(mockStats);
  const [selectedRoom, setSelectedRoom] = useState(null);

  return (
    <>
      <Header />
      <Hero stats={stats} />
      <RoomsSection stats={stats} onBook={setSelectedRoom} />
      <Amenities />
      <Contact />
      {selectedRoom && (
        <BookingModal
          room={selectedRoom}
          onClose={() => setSelectedRoom(null)}
        />
      )}
    </>
  );
}