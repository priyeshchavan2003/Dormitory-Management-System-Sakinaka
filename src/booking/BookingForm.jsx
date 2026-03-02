import { useState } from "react";

export default function BookingForm({ form, setForm, onNext }) {

  const handleChange = (e) => {
    setForm(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const isValid =
    form.name &&
    form.email &&
    form.phone &&
    form.checkIn &&
    form.checkOut;

  return (
    <div>
      <h3>Guest Details</h3>

      <input
        name="name"
        placeholder="Full Name"
        value={form.name || ""}
        onChange={handleChange}
      />

      <input
        name="email"
        type="email"
        placeholder="Email"
        value={form.email || ""}
        onChange={handleChange}
      />

      <input
        name="phone"
        placeholder="Phone"
        value={form.phone || ""}
        onChange={handleChange}
      />

      <input
        name="checkIn"
        type="date"
        value={form.checkIn || ""}
        onChange={handleChange}
      />

      <input
        name="checkOut"
        type="date"
        value={form.checkOut || ""}
        onChange={handleChange}
      />

      <button
        disabled={!isValid}
        onClick={onNext}
      >
        Continue to Payment →
      </button>
    </div>
  );
}