import "./Header.css";

function Header({ total }) {
  return (
    <div className="header">
      <div className="header-badge">⚡ Quiz App</div>
      <h1 className="header-title">React Fundamentals</h1>
      <p className="header-subtitle">{total} questions · logic building</p>
    </div>
  );
}

export default Header;
