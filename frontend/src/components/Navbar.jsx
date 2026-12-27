
import { BookHeart, Search, Bell, UserCircle } from "lucide-react";
import "./Navbar.css";

function Navbar({ searchQuery, setSearchQuery }){
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <BookHeart size={28} />
        <h2>MyJournal</h2>
      </div>

      <div className="navbar-search">
        <Search size={19} />
       <input
  type="text"
  placeholder="Search your entries..."
  value={searchQuery}
  onChange={(e) => setSearchQuery(e.target.value)}
/>
      </div>

      <div className="navbar-actions">
        <button className="notification-btn">
          <Bell size={21} />
        </button>

        <div className="profile-icon">
          <UserCircle size={30} />
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
