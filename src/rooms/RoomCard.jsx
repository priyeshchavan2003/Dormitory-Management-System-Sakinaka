export default function RoomCard({ room, onBook }) {
  const available = room.totalBeds - room.occupiedBeds;

  return (
    <div className="room-card">
      <h3>{room.name}</h3>
      <p>{room.type}</p>
      <p>₹{room.pricePerDay}/month</p>
      <button
        disabled={available === 0}
        onClick={() => onBook(room)}
      >
        {available === 0 ? "Full" : "Book Now"}
      </button>
    </div>
  );
}