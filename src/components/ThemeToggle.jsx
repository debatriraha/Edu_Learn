function ThemeToggle({ darkMode, setDarkMode }) {
  return (
    <button
      onClick={() => setDarkMode((prev) => !prev)}
      style={{
        background: "transparent",
        border: "1px solid #a78bfa",
        borderRadius: "20px",
        padding: "7px 14px",
        cursor: "pointer",
        color: "#a78bfa",
        fontSize: "15px",
      }}
    >
      {darkMode ? "☀️ Light" : "🌙 Dark"}
    </button>
  );
}

export default ThemeToggle;