import React from "react";
const Navbar = ({ user, activeNav, scrollTo, setPage, setUser, setEnrolled, showToast, setModal }) => {
  return (
    <nav style={{
      position: "sticky",
      top: 0,
      zIndex: 1000,
      background: "rgba(26,26,46,0.95)",
      backdropFilter: "blur(20px)"
    }}>
      <div style={{
        maxWidth: 1280,
        margin: "0 auto",
        padding: "0 2rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        height: 68
      }}>
        {/* LOGO */}
        <span style={{ color: "#fff", fontSize: "1.7rem", fontWeight: 700 }}>
          Edu<span style={{ color: "#a78bfa" }}>Learn</span>
        </span>

        {/* MENU */}
        <div style={{ display: "flex", gap: "2rem" }}>
          {["home", "courses", "about", "contact"].map(item => (
            <span key={item}
              onClick={() => scrollTo(item)}
              style={{
                color: activeNav === item ? "#a78bfa" : "#a0aec0",
                cursor: "pointer"
              }}>
              {item}
            </span>
          ))}
        </div>

        {/* AUTH BUTTONS */}
        <div>
          {user ? (
            <>
              <span style={{ color: "#fff" }}>Hi, {user.name}</span>
              <button onClick={() => {
                setUser(null);
                setEnrolled([]);
                showToast("Logged out 👋");
              }}>
                Logout
              </button>
            </>
          ) : (
            <>
              <button onClick={() => setModal("signin")}>Sign In</button>
              <button onClick={() => setModal("register")}>Register</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;