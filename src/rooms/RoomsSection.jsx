import RoomCard from "./RoomCard";


export default function RoomsSection({ stats, onBook }) {
  return (
    <section className="rooms" id="rooms">
      <h2>Available Room</h2>
      <div className="room-grid">
        {stats.rooms.map(room => (
          <RoomCard key={room.id} room={room} onBook={onBook} />
        ))}
      </div>
    </section>
  );
}