import { useState, useEffect, useRef } from "react";
import StudentDashboard from "./components/StudentDashboard.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";
import CourseDetail from "./components/CourseDetail";
const COURSES = [
  {
    id: 1,
    icon: "🐍",
    title: "Python Programming",
    desc: "Master Python from basics to advanced concepts. Perfect for beginners and professionals.",
    hours: 40,
    rating: 4.8,
    reviews: "2.5k",
    color: "#3776ab",
  },
  {
    id: 2,
    icon: "🌐",
    title: "Web Development",
    desc: "Learn HTML, CSS, JavaScript and build modern responsive websites from scratch.",
    hours: 50,
    rating: 4.9,
    reviews: "3.2k",
    color: "#e44d26",
  },
  {
    id: 3,
    icon: "⚛️",
    title: "React.js Fundamentals",
    desc: "Build dynamic user interfaces with React.js and modern JavaScript frameworks.",
    hours: 35,
    rating: 4.7,
    reviews: "1.8k",
    color: "#61dafb",
  },
  {
    id: 4,
    icon: "🎨",
    title: "UI/UX Design",
    desc: "Create beautiful and intuitive user experiences using industry-standard tools.",
    hours: 30,
    rating: 4.8,
    reviews: "2.1k",
    color: "#ff6b6b",
  },
  {
    id: 5,
    icon: "🤖",
    title: "Artificial Intelligence",
    desc: "Explore AI concepts, neural networks, and build intelligent applications.",
    hours: 60,
    rating: 4.9,
    reviews: "3.5k",
    color: "#6c63ff",
  },
  {
    id: 6,
    icon: "📊",
    title: "Machine Learning",
    desc: "Master ML algorithms, data science, and predictive modeling techniques.",
    hours: 55,
    rating: 4.8,
    reviews: "2.9k",
    color: "#00b894",
  },
];

const STATS = [
  { value: "100K+", label: "Students Enrolled" },
  { value: "50+", label: "Expert Instructors" },
  { value: "200+", label: "Courses Available" },
  { value: "98%", label: "Satisfaction Rate" },
];

function useInView(ref) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, );

  return inView;
}

// ================= MODAL =================

function Modal({ type, onClose, onSwitch, onAuth }) {
  const [success, setSuccess] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    setSuccess(true);

    // LOGIN / REGISTER
    onAuth(type, name, email);

    setTimeout(() => {
      setSuccess(false);
      onClose();
    }, 800);
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.7)",
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backdropFilter: "blur(4px)",
      }}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: 20,
          padding: "2.5rem",
          width: "90%",
          maxWidth: 440,
          boxShadow: "0 30px 80px rgba(0,0,0,0.3)",
          position: "relative",
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: 16,
            right: 16,
            background: "none",
            border: "none",
            fontSize: 24,
            cursor: "pointer",
            color: "#aaa",
          }}
        >
          
        </button>

        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "1.8rem",
            marginBottom: "1.5rem",
            color: "#1a1a2e",
          }}
        >
          {type === "signin" ? "Welcome Back" : "Join EduLearn"}
        </h2>

        {success && (
          <div
            style={{
              background: "linear-gradient(135deg,#00b894,#00cec9)",
              color: "#fff",
              padding: "0.8rem 1rem",
              borderRadius: 10,
              marginBottom: "1rem",
            }}
          >
            ✓{" "}
            {type === "signin"
              ? "Signed in successfully!"
              : "Account created!"}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {type === "register" && (
            <div style={{ marginBottom: "1rem" }}>
              <label style={labelStyle}>Full Name</label>

              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Your full name"
                style={inputStyle}
              />
            </div>
          )}

          <div style={{ marginBottom: "1rem" }}>
            <label style={labelStyle}>Email</label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="your@email.com"
              style={inputStyle}
            />
          </div>

          <div style={{ marginBottom: "1.5rem" }}>
            <label style={labelStyle}>Password</label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••"
              style={inputStyle}
            />
          </div>

          <button type="submit" style={gradBtnStyle}>
            {type === "signin" ? "Sign In" : "Create Account"}
          </button>
        </form>

        <p
          style={{
            textAlign: "center",
            marginTop: "1rem",
            color: "#888",
            fontSize: "0.9rem",
          }}
        >
          {type === "signin"
            ? "Don't have an account? "
            : "Already registered? "}

          <span
            onClick={() =>
              onSwitch(type === "signin" ? "register" : "signin")
            }
            style={{
              color: "#6c63ff",
              cursor: "pointer",
              fontWeight: 700,
            }}
          >
            {type === "signin" ? "Register" : "Sign In"}
          </span>
        </p>
      </div>
    </div>
  );
}

const labelStyle = {
  display: "block",
  marginBottom: 6,
  fontWeight: 600,
  color: "#444",
  fontSize: "0.9rem",
};

const inputStyle = {
  width: "100%",
  padding: "0.75rem 1rem",
  border: "2px solid #e8e8e8",
  borderRadius: 10,
  fontSize: "0.95rem",
  outline: "none",
  fontFamily: "inherit",
  boxSizing: "border-box",
};

const gradBtnStyle = {
  width: "100%",
  padding: "0.9rem",
  background: "linear-gradient(135deg,#6c63ff,#a855f7)",
  color: "#fff",
  border: "none",
  borderRadius: 10,
  fontSize: "1rem",
  fontWeight: 700,
  cursor: "pointer",
};

// ================= COURSE CARD =================

function CourseCard({ course, onEnroll, onViewDetails, index }) {
  const ref = useRef();
  const inView = useInView(ref);

  return (
    <div
      ref={ref}
      style={{
        background: "#fff",
        borderRadius: 18,
        overflow: "hidden",
        boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(40px)",
        transition: "opacity 0.5s, transform 0.5s",
        transitionDelay: `${index * 0.07}s`,
      }}
    >
      <div
        style={{
          height: 160,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "3.5rem",
          background: `linear-gradient(135deg, ${course.color}22, ${course.color}44)`,
        }}
      >
        {course.icon}
      </div>

      <div style={{ padding: "1.4rem" }}>
        <h3
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "1.2rem",
            color: "#1a1a2e",
            marginBottom: 8,
          }}
        >
          {course.title}
        </h3>

        <p
          style={{
            color: "#777",
            fontSize: "0.88rem",
            lineHeight: 1.6,
            marginBottom: 12,
          }}
        >
          {course.desc}
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "0.82rem",
            color: "#aaa",
            marginBottom: 14,
          }}
        >
          <span>⏱️ {course.hours} hours</span>
          <span>
            ⭐ {course.rating} ({course.reviews})
          </span>
        </div>

        <button
        onClick={onViewDetails}
        style={{
          flex: 1,
          padding: "0.7rem",
          background: "transparent",
          color: course.color,
          border: `2px solid ${course.color}`,
          borderRadius: 10,
          fontWeight: 700,
          cursor: "pointer",
        }}
      >
        View Details
      </button>
    </div>

  
  <button
    onClick={() => onEnroll(course.title)}
    style={{
      flex: 1,
      padding: "0.7rem",
      background: `linear-gradient(135deg, ${course.color}, ${course.color}cc)`,
      color: "#fff",
      border: "none",
      borderRadius: 10,
      fontWeight: 700,
      cursor: "pointer",
    }}
  >
    Enroll Now

        </button>
      </div>
  );
}
function Toast({ msg, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      style={{
        position: "fixed",
        bottom: 30,
        right: 30,
        background: "linear-gradient(135deg,#6c63ff,#a855f7)",
        color: "#fff",
        padding: "1rem 1.5rem",
        borderRadius: 14,
        zIndex: 9999,
        boxShadow: "0 10px 30px rgba(108,99,255,0.4)",
        fontWeight: 600,
      }}
    >
      {msg}
    </div>
  );
}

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
                 onEnroll={handleEnroll}
                onViewDetails={() => setSelectedCourse(course)}
              />
            ))}
          </div>
            {/* Course Details */}
            {selectedCourse && (
           <CourseDetail
    course={selectedCourse}
    onBack={() => {
      setSelectedCourse(null);

      setTimeout(() => {
        document.getElementById("courses")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
    }}
    onEnroll={handleEnroll}
  />
  )}
  
        </div>
      </section>

       {/* ABOUT */}
      <section
  id="about"
  style={{
    padding: "5rem 2rem",
    background: darkMode ? "#111827" : "#fff",
    transition: "all 0.3s ease",
  }}
>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }}>
          <div>
            <p style={{ color: "#a78bfa", fontWeight: 700, letterSpacing: "2px", fontSize: "0.85rem", marginBottom: 10 }}>OUR STORY</p>
            <h2 style={{  fontFamily: "'Playfair Display', serif",
    fontSize: "clamp(1.8rem,3vw,2.6rem)",
    color: darkMode ? "#ffffff" : "#1a1a2e",
    marginBottom: "1.5rem",
    lineHeight: 1.3}}>
              Empowering Learners<br />
              <span style={{ fontStyle: "italic", color: "#a78bfa" }}>Worldwide</span> Since 2026
            </h2>
            <p style={{color: darkMode ? "#cbd5e1" : "#64748b",
    lineHeight: 1.8,
    marginBottom: "1rem"
            }}>
              EduLearn is a leading online education platform dedicated to empowering learners worldwide with high-quality, accessible courses taught by industry experts.
            </p>
            <p style={{ color: darkMode ? "#ffffff" : "#64748b", lineHeight: 1.8, marginBottom: "2rem" }}>Founded in 2026, we've helped over 100,000 students achieve their career goals through our comprehensive curriculum spanning technology, design, business, and more.</p>
            {["Expert instructors with real-world experience", "Lifetime access to course materials", "Industry-recognized certifications", "24/7 student support community"].map(item => (
              <div key={item} style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 10 }}>
                <span style={{ background: "linear-gradient(135deg,#6c63ff,#a855f7)", color: "#fff", borderRadius: "50%", width: 22, height: 22, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.75rem", flexShrink: 0 }}>✓</span>
                <span style={{ color: "#475569", fontSize: "0.95rem" }}>{item}</span>
              </div>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            {[
              { icon: "🏆", label: "Award Winning", sub: "Best EdTech 2025" },
              { icon: "🌍", label: "Global Reach", sub: "50+ countries" },
              { icon: "📱", label: "Mobile First", sub: "Learn anywhere" },
              { icon: "🎓", label: "Certified", sub: "Industry recognized" },
            ].map(item => (
              <div key={item.label} style={{ background: "linear-gradient(135deg,#f8f7ff,#ede9fe)", borderRadius: 16, padding: "1.5rem", textAlign: "center", border: "1px solid #e8e4ff" }}>
                <div style={{ fontSize: "2.5rem", marginBottom: 8 }}>{item.icon}</div>
                <div style={{ fontWeight: 700, color: "#1a1a2e", marginBottom: 4 }}>{item.label}</div>
                <div style={{ color: "#94a3b8", fontSize: "0.82rem" }}>{item.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CONTACT ================= */}

    <section
  id="contact"
  style={{
    padding: "5rem 2rem",
    background: darkMode ? "#1f2937" : "#f8f7ff",
    transition: "all 0.3s ease",
  }}
  >
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <p style={{ color: "#a78bfa", fontWeight: 700, letterSpacing: "2px", fontSize: "0.85rem", marginBottom: 8 }}>GET IN TOUCH</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem,3vw,2.5rem)", color: "#1a1a2e" }}>Contact Us</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2.5rem" }}>
            <div style={{ background: "#fff", padding: "2.5rem", borderRadius: 20, boxShadow: "0 4px 24px rgba(0,0,0,0.07)" }}>
              <form onSubmit={handleContact}>
                {[
                  { label: "Full Name", type: "text", key: "name", placeholder: "Your name" },
                  { label: "Email", type: "email", key: "email", placeholder: "your@email.com" },
                ].map(f => (
                  <div key={f.key} style={{ marginBottom: "1.2rem" }}>
                    <label style={labelStyle}>{f.label}</label>
                    <input type={f.type} value={contactForm[f.key]} onChange={e => setContactForm(p => ({ ...p, [f.key]: e.target.value }))} required placeholder={f.placeholder} style={inputStyle} />
                  </div>
                ))}
                <div style={{ marginBottom: "1.5rem" }}>
                  <label style={labelStyle}>Message</label>
                  <textarea value={contactForm.message} onChange={e => setContactForm(p => ({ ...p, message: e.target.value }))} required placeholder="Your message..." rows={4} style={{ ...inputStyle, resize: "vertical", minHeight: 100 }} />
                </div>
                <button type="submit" style={gradBtnStyle}>Send Message</button>
              </form>
            </div>
            <div style={{ background: "linear-gradient(135deg,#1a1a2e,#302b63)", padding: "2.5rem", borderRadius: 20, color: "#fff" }}>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", marginBottom: "1.5rem" }}>EduLearn Office</h3>
              {[
                { icon: "📍", text: "Salt Lake Sector V, Kolkata\nWest Bengal – 700091" },
                { icon: "📧", text: "debatriraha@gmail.com" },
                { icon: "⏰", text: "Mon–Fri: 9AM – 6PM IST" },
              ].map(item => (
                <div key={item.icon} style={{ display: "flex", gap: 14, marginBottom: "1.5rem" }}>
                  <span style={{ fontSize: "1.3rem", marginTop: 2 }}>{item.icon}</span>
                  <span style={{ color: "#94a3b8", lineHeight: 1.7, whiteSpace: "pre-line", fontSize: "0.9rem" }}>{item.text}</span>
                </div>
              ))}
              <div style={{ background: "rgba(255,255,255,0.05)", borderRadius: 12, padding: "1.2rem", marginTop: "1rem" }}>
                <p style={{ color: "#a78bfa", fontWeight: 700, marginBottom: 8, fontSize: "0.9rem" }}>🌟 Quick Response Guarantee</p>
                <p style={{ color: "#64748b", fontSize: "0.85rem" }}>We respond to all inquiries within 24 hours, Monday through Friday.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}

       <footer style={{ background: "#0f0c29", color: "#475569", padding: "2rem", textAlign: "center" }}>
        <p style={{ fontFamily: "'Playfair Display', serif", color: "#a78bfa", fontSize: "1.4rem", marginBottom: "0.5rem" }}>EduLearn</p>
        <p style={{ fontSize: "0.85rem", marginBottom: "0.3rem" }}>© 2026 EduLearn. All rights reserved. Empowering learners worldwide.</p>
        <p style={{ fontSize: "0.8rem" }}>debatriraha@gmail.com </p>
      </footer>

      {modal && (
        <Modal
          type={modal}
          onClose={() => setModal(null)}
          onSwitch={setModal}
          onAuth={handleAuth}
        />
      )}

      {toast && (
        <Toast
          msg={toast}
          onClose={() => setToast(null)}
        />
      )}
    </div>
    );
  }
