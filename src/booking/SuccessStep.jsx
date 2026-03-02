export default function SuccessStep({ room, onClose }) {

  const bookingId =
    "SN" + Math.random().toString(36).substring(2, 10).toUpperCase();

  return (
    <div style={{ textAlign: "center" }}>
      <h3>🎉 Booking Confirmed!</h3>

      <p>
        Your bed in <strong>{room.name}</strong> has been reserved.
      </p>

      <div style={{
        margin: "20px 0",
        padding: 15,
        background: "#f5f5f5",
        borderRadius: 10
      }}>
        <div>Booking Reference</div>
        <strong>{bookingId}</strong>
      </div>

      <button onClick={onClose}>
        Done
      </button>
    </div>
  );
}