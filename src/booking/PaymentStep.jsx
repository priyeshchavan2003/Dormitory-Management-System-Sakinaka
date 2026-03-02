import { useState } from "react";

export default function PaymentStep({ room, onBack, onSuccess }) {

  const [method, setMethod] = useState("card");
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    setLoading(true);

    // Simulate API call
    await new Promise(r => setTimeout(r, 2000));

    setLoading(false);
    onSuccess();
  };

  return (
    <div>
      <h3>Payment</h3>

      <div>
        <strong>{room.name}</strong> - ₹{room.pricePerDay}/month
      </div>

      <div style={{ marginTop: 20 }}>
        <button onClick={() => setMethod("card")}>
          💳 Card
        </button>

        <button onClick={() => setMethod("upi")}>
          📱 UPI
        </button>
      </div>

      {method === "card" && (
        <div>
          <input placeholder="Card Number" />
          <input placeholder="Expiry MM/YY" />
          <input placeholder="CVV" type="password" />
        </div>
      )}

      {method === "upi" && (
        <div>
          <input placeholder="yourname@upi" />
        </div>
      )}

      <div style={{ marginTop: 20 }}>
        <button onClick={onBack}>← Back</button>

        <button onClick={handlePayment} disabled={loading}>
          {loading ? "Processing..." : `Pay ₹${room.pricePerDay}`}
        </button>
      </div>
    </div>
  );
}