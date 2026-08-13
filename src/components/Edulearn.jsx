import { useState, useRef } from "react";
import { useInView } from "framer-motion"; // ⚠️ change this if useInView comes from somewhere else
import ThemeToggle from "./ThemeToggle";
import StudentDashboard from "./StudentDashboard";
import CourseCard from "./CourseCard";
import CourseDetail from "./CourseDetail";
import { COURSES, STATS } from "../data"; // ⚠️ change this to wherever COURSES/STATS actually live

export default function EduLearn() {
  const [modal, setModal] = useState(null);
  const [activeNav, setActiveNav] = useState("home");
  const [toast, setToast] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);

  // IMPORTANT
  const [page, setPage] = useState("home");

  // LOGGED USER
  const [user, setUser] = useState(null);

  // ENROLLED COURSES
  const [enrolled, setEnrolled] = useState([]);

  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [, setContactSent] = useState(false);

  const showToast = (message) => {
    setToast(message);
  };

  // ================= LOGIN / REGISTER =================

  const handleAuth = (type, name, email) => {
    setUser({
      name: name || "Student",
      email: email || "student@edu.com",
    });

    // After login/register go to HOME
    setPage("home");

    showToast(
      type === "signin"
        ? "Welcome back! 👋"
        : "Account created successfully! 🎉"
    );
  };

  // ================= ENROLL =================

  const handleEnroll = (title) => {
    // If not logged in
    if (!user) {
      showToast("Please Sign In first 🔐");
      setModal("signin");
      return;
    }

    // Add course
    if (!enrolled.includes(title)) {
      setEnrolled((previous) => [...previous, title]);

      showToast(`🎉 Enrolled in ${title}!`);
    } else {
      showToast(`Already enrolled in ${title}`);
    }
  };

  const scrollTo = (id) => {
    setPage("home");

    setTimeout(() => {
      const element = document.getElementById(id);

      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
        });
      }

      setActiveNav(id);
    }, 100);
  };

  // ================= CONTACT =================

  const handleContact = (e) => {
    e.preventDefault();

    setContactSent(true);

    showToast(
      `Thanks ${contactForm.name}! We'll reply within 24hrs 📬`
    );

    setContactForm({
      name: "",
      email: "",
      message: "",
    });

    setTimeout(() => {
      setContactSent(false);
    }, 3000);
  };

  const statsRef = useRef();
  const statsInView = useInView(statsRef);

  // =====================================================
  // STUDENT DASHBOARD
  // =====================================================

  if (page === "dashboard" && user) {
    return (
      <StudentDashboard
        user={user}
        enrolled={enrolled}
        courses={COURSES}
        onBackHome={() => {
          setPage("home");
          setActiveNav("home");
        }}
        onLogout={() => {
          setUser(null);
          setEnrolled([]);
          setPage("home");
          setActiveNav("home");

          showToast("Logged out successfully 👋");
        }}
      />
    );
  }

  // =====================================================
  // HOME PAGE
  // =====================================================

  return (
    <div
      style={{
        fontFamily: "'DM Sans', sans-serif",
        background: darkMode ? "#111827" : "#fff",
        color: darkMode ? "#f8fafc" : "#1a1a2e",
        minHeight: "100vh",
        transition: "all 0.3s ease",
      }}
    >
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=DM+Sans:wght@400;500;600;700&display=swap');

          * {
            box-sizing: border-box;
          }

          html {
            scroll-behavior: smooth;
          }

          body {
            margin: 0;
          }
        `}
      </style>

      {/* ================= NAVBAR ================= */}

      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 1000,
          background: "rgba(26,26,46,0.97)",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
        }}
      >
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            padding: "0 2rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            minHeight: 68,
            gap: "1rem",
          }}
        >
          {/* LOGO */}

          <span
            style={{
              fontFamily: "'Playfair Display', serif",
              color: "#fff",
              fontSize: "1.7rem",
              fontWeight: 700,
            }}
          >
            Edu<span style={{ color: "#a78bfa" }}>Learn</span>
          </span>

          <div
            style={{
              display: "flex",
              gap: "1.5rem",
              alignItems: "center",
              flexWrap: "wrap",
            }}
          >
            {["home", "courses", "about", "contact"].map((item) => (
              <span
                key={item}
                onClick={() => scrollTo(item)}
                style={{
                  color:
                    activeNav === item ? "#a78bfa" : "#a0aec0",
                  cursor: "pointer",
                  fontWeight: 600,
                  fontSize: "0.9rem",
                  textTransform: "capitalize",
                }}
              >
                {item}
              </span>
            ))}

            {/* ⭐ DASHBOARD BUTTON */}

            {user && (
              <button
                onClick={() => setPage("dashboard")}
                style={{
                  background:
                    "linear-gradient(135deg,#6c63ff,#a855f7)",
                  border: "none",
                  color: "#fff",
                  borderRadius: 20,
                  padding: "0.5rem 1rem",
                  cursor: "pointer",
                  fontWeight: 700,
                }}
              >
                📊 Dashboard
              </button>
            )}
          </div>

          {/* AUTH BUTTONS */}

          <div
            style={{
              display: "flex",
              gap: "0.75rem",
              alignItems: "center",
            }}
          >
            {/* DARK / LIGHT MODE BUTTON */}
            <ThemeToggle
              darkMode={darkMode}
              setDarkMode={setDarkMode}
            />
            {user ? (
              <>
                <span
                  style={{
                    color: "#a0aec0",
                    fontSize: "0.85rem",
                  }}
                >
                  Hi, {user.name}
                </span>

                <button
                  onClick={() => {
                    setUser(null);
                    setEnrolled([]);
                    setPage("home");

                    showToast("Logged out 👋");
                  }}
                  style={{
                    background: "transparent",
                    border: "1.5px solid #a78bfa",
                    color: "#a78bfa",
                    borderRadius: 20,
                    padding: "0.45rem 1rem",
                    cursor: "pointer",
                    fontWeight: 600,
                  }}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setModal("signin")}
                  style={{
                    background: "transparent",
                    border: "1.5px solid #a78bfa",
                    color: "#a78bfa",
                    borderRadius: 20,
                    padding: "0.45rem 1rem",
                    cursor: "pointer",
                  }}
                >
                  Sign In
                </button>

                <button
                  onClick={() => setModal("register")}
                  style={{
                    background:
                      "linear-gradient(135deg,#6c63ff,#a855f7)",
                    border: "none",
                    color: "#fff",
                    borderRadius: 20,
                    padding: "0.45rem 1rem",
                    cursor: "pointer",
                    fontWeight: 700,
                  }}
                >
                  Register
                </button>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* ================= HERO ================= */}

      <section
        id="home"
        style={{
          background:
            "linear-gradient(135deg,#0f0c29,#302b63,#24243e)",
          minHeight: "90vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "4rem 2rem",
        }}
      >
        <div style={{ maxWidth: 750 }}>
          <div
            style={{
              display: "inline-block",
              background: "rgba(108,99,255,0.2)",
              border: "1px solid rgba(108,99,255,0.4)",
              borderRadius: 50,
              padding: "0.4rem 1.2rem",
              color: "#a78bfa",
              fontSize: "0.85rem",
              fontWeight: 600,
              marginBottom: "1.5rem",
            }}
          >
            🚀 WORLD-CLASS ONLINE EDUCATION
          </div>

          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2.5rem,6vw,4rem)",
              color: "#fff",
              lineHeight: 1.2,
              marginBottom: "1.5rem",
            }}
          >
            Unlock Your{" "}
            <span
              style={{
                color: "#a78bfa",
              }}
            >
              Full Potential
            </span>
            <br />
            with Expert-Led Courses
          </h1>

          <p
            style={{
              color: "#94a3b8",
              fontSize: "1.15rem",
              lineHeight: 1.7,
              marginBottom: "2.5rem",
            }}
          >
            Join 100,000+ learners worldwide. Master in-demand
            skills with hands-on projects and industry-recognized
            certifications.
          </p>

          <div
            style={{
              display: "flex",
              gap: "1rem",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <button
              onClick={() => scrollTo("courses")}
              style={{
                background:
                  "linear-gradient(135deg,#6c63ff,#a855f7)",
                color: "#fff",
                border: "none",
                borderRadius: 30,
                padding: "1rem 2.5rem",
                fontSize: "1rem",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Explore Courses →
            </button>

            <button
              onClick={() => setModal("register")}
              style={{
                background: "transparent",
                color: "#fff",
                border: "2px solid rgba(255,255,255,0.3)",
                borderRadius: 30,
                padding: "1rem 2.5rem",
                cursor: "pointer",
              }}
            >
              Start Free Today
            </button>
          </div>
        </div>
      </section>

      {/* ================= STATS ================= */}

      <div
        ref={statsRef}
        style={{
          background:
            "linear-gradient(135deg,#6c63ff,#a855f7)",
          padding: "3rem 2rem",
        }}
      >
        <div
          style={{
            maxWidth: 1000,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(180px,1fr))",
            gap: "2rem",
            textAlign: "center",
          }}
        >
          {STATS.map((stat, index) => (
            <div
              key={stat.label}
              style={{
                opacity: statsInView ? 1 : 0,
                transition: `all 0.6s ease ${index * 0.1}s`,
              }}
            >
              <div
                style={{
                  fontSize: "2.5rem",
                  color: "#fff",
                  fontWeight: 700,
                }}
              >
                {stat.value}
              </div>

              <div
                style={{
                  color: "rgba(255,255,255,0.75)",
                  fontSize: "0.9rem",
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================= COURSES ================= */}

      <section
        id="courses"
        style={{
          padding: "5rem 2rem",
          background: darkMode ? "#1f2937" : "#f8f7ff",
          transition: "all 0.3s ease",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
          }}
        >
          <div
            style={{
              textAlign: "center",
              marginBottom: "3.5rem",
            }}
          >
            <p
              style={{
                color: "#a78bfa",
                fontWeight: 700,
                letterSpacing: "2px",
              }}
            >
              WHAT WE OFFER
            </p>

            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "2.8rem",
                color: darkMode ? "#ffffff" : "#1a1a2e",
              }}
            >
              Popular Courses
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fill,minmax(340px,1fr))",
              gap: "1.8rem",
            }}
          >
            {COURSES.map((course, index) => (
              <CourseCard
                key={course.id}
                course={course}
                index={index}
                onEnroll={() => handleEnroll(course.title)}
                onViewDetails={() => setSelectedCourse(course)}
              />
            ))}
          </div>

          {/* Course Details */}
          {selectedCourse && (
            <CourseDetail
              course={selectedCourse}
              onBack={() => setSelectedCourse(null)}
            />
          )}
        </div>
      </section>

      {/* ================= ABOUT ================= */}

      <section
        id="about"
        style={{
          padding: "5rem 2rem",
          background: darkMode ? "#111827" : "#fff",
          transition: "all 0.3s ease",
        }}
      >
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "4rem",
            alignItems: "center",
          }}
        >
          <div>
            <p
              style={{
                color: "#a78bfa",
                fontWeight: 700,
                letterSpacing: "2px",
                fontSize: "0.85rem",
                marginBottom: 10,
              }}
            >
              OUR STORY
            </p>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(1.8rem,3vw,2.6rem)",
                color: darkMode ? "#ffffff" : "#1a1a2e",
                marginBottom: "1.5rem",
                lineHeight: 1.3,
              }}
            >
              Empowering Learners
              <br />
              <span style={{ fontStyle: "italic", color: "#a78bfa" }}>
                Worldwide
              </span>{" "}
              Since 2026
            </h2>
            <p
              style={{
                color: darkMode ? "#cbd5e1" : "#64748b",
                lineHeight: 1.8,
                marginBottom: "1rem",
              }}
            >
              EduLearn is a leading online education platform dedicated to
              empowering learners worldwide with high-quality, accessible
              courses taught by industry experts.
            </p>
            <p
              style={{
                color: darkMode ? "#ffffff" : "#64748b",
                lineHeight: 1.8,
                marginBottom: "2rem",
              }}
            >
              Founded in 2026, we've helped over 100,000 students achieve
              their career goals through our comprehensive curriculum
              spanning technology, design, business, and more.
            </p>
            {[
              "Expert instructors with real-world experience",
              "Lifetime access to course materials",
              "Industry-recognized certifications",
              "24/7 student support community",
            ].map((item) => (
              <div
                key={item}
                style={{
                  display: "flex",
                  gap: 10,
                  alignItems: "center",
                  marginBottom: 10,
                }}
              >
                <span
                  style={{
                    background: "linear-gradient(135deg,#6c63ff,#a855f7)",
                    color: "#fff",
                    borderRadius: "50%",
                    width: 22,
                    height: 22,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.75rem",
                    flexShrink: 0,
                  }}
                >
                  ✓
                </span>
                <span style={{ color: "#475569", fontSize: "0.95rem" }}>
                  {item}
                </span>
              </div>
            ))}
          </div>
          {/* second grid column (e.g. an image) can go here */}
        </div>
      </section>
    </div>
  );
}