export default function Amenities() {
  const amenities = [
    "🛜 High-Speed WiFi",
    "🍽️ Mess Facility",
    "🔒 24/7 Security",
    "🧺 Laundry",
    "❄️ AC Rooms",
    "📚 Study Room"
  ];

  return (
    <section id="amenities">
      <h2>Everything Included</h2>

      <div className="amenities-grid">
        {amenities.map((a, i) => (
          <div key={i} className="amenity-card">
            {a}
          </div>
        ))}
      </div>
    </section>
  );
}