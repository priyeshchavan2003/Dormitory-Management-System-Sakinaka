// import "../../styles/hero.css";

export default function Hero({ stats }) {
  const occupancyRate = Math.round(
    (stats.occupiedBeds / stats.totalBeds) * 100
  );

  return (
    <section className="hero">
      <h1>Your comfort, our priority</h1>
      <div className="stats">
        <div>Total: {stats.totalBeds}</div>
        <div>Available: {stats.availableBeds}</div>
        <div>Occupied: {stats.occupiedBeds}</div>
      </div>
      <div className="progress">
        <div style={{ width: `${occupancyRate}%` }} />
      </div>
    </section>
  );
}