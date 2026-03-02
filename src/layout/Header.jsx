

export default function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <h2 className="logo">StayNest</h2>
        <nav>
          <a href="#rooms">Rooms</a>
          <a href="#amenities">Amenities</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}