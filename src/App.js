import { useState, useEffect, useRef } from "react";
const COURSES = [
  { id: 1, icon: "🐍", title: "Python Programming", desc: "Master Python from basics to advanced concepts. Perfect for beginners and professionals.", hours: 40, rating: 4.8, reviews: "2.5k", color: "#3776ab" },
  { id: 2, icon: "🌐", title: "Web Development", desc: "Learn HTML, CSS, JavaScript and build modern responsive websites from scratch.", hours: 50, rating: 4.9, reviews: "3.2k", color: "#e44d26" },
  { id: 3, icon: "⚛️", title: "React.js Fundamentals", desc: "Build dynamic user interfaces with React.js and modern JavaScript frameworks.", hours: 35, rating: 4.7, reviews: "1.8k", color: "#61dafb" },
  { id: 4, icon: "🎨", title: "UI/UX Design", desc: "Create beautiful and intuitive user experiences using industry-standard tools.", hours: 30, rating: 4.8, reviews: "2.1k", color: "#ff6b6b" },
  { id: 5, icon: "🤖", title: "Artificial Intelligence", desc: "Explore AI concepts, neural networks, and build intelligent applications.", hours: 60, rating: 4.9, reviews: "3.5k", color: "#6c63ff" },
  { id: 6, icon: "📊", title: "Machine Learning", desc: "Master ML algorithms, data science, and predictive modeling techniques.", hours: 55, rating: 4.8, reviews: "2.9k", color: "#00b894" },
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
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return inView;
}
function Modal({ type, onClose, onSwitch }) {
  const [success, setSuccess] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
 
  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => { setSuccess(false); onClose(); }, 1500);
  };
  return (
    <div onClick={(e) => e.target === e.currentTarget && onClose()} style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 9999,
      display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(4px)"
    }}>
      <div style={{
        background: "#fff", borderRadius: 20, padding: "2.5rem", width: "90%", maxWidth: 440,
        boxShadow: "0 30px 80px rgba(0,0,0,0.3)", animation: "slideDown 0.3s ease",
        position: "relative"
      }}>
        <button onClick={onClose} style={{
          position: "absolute", top: 16, right: 16, background: "none", border: "none",
          fontSize: 24, cursor: "pointer", color: "#aaa", lineHeight: 1
        }}>×</button>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem", marginBottom: "1.5rem", color: "#1a1a2e" }}>
          {type === "signin" ? "Welcome Back" : "Join EduLearn"}
        </h2>
        {success && (
          <div style={{ background: "linear-gradient(135deg,#00b894,#00cec9)", color: "#fff", padding: "0.8rem 1rem", borderRadius: 10, marginBottom: "1rem", fontSize: "0.95rem" }}>
            ✓ {type === "signin" ? "Signed in successfully!" : "Account created!"}
          </div>
        )}
        <form onSubmit={handleSubmit}>
          {type === "register" && (
            <div style={{ marginBottom: "1rem" }}>
              <label style={labelStyle}>Full Name</label>
              <input value={name} onChange={e => setName(e.target.value)} required placeholder="Your full name" style={inputStyle} />
            </div>
          )}
          <div style={{ marginBottom: "1rem" }}>
            <label style={labelStyle}>Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="your@email.com" style={inputStyle} />
          </div>
          <div style={{ marginBottom: "1.5rem" }}>
            <label style={labelStyle}>Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required placeholder="••••••••" style={inputStyle} />
          </div>
          <button type="submit" style={gradBtnStyle}>
            {type === "signin" ? "Sign In" : "Create Account"}
          </button>
        </form>
        <p style={{ textAlign: "center", marginTop: "1rem", color: "#888", fontSize: "0.9rem" }}>
          {type === "signin" ? "Don't have an account? " : "Already registered? "}
          <span onClick={() => onSwitch(type === "signin" ? "register" : "signin")} style={{ color: "#6c63ff", cursor: "pointer", fontWeight: 700 }}>
            {type === "signin" ? "Register" : "Sign In"}
          </span>
        </p>
      </div>
    </div>
  );
}
const labelStyle = { display: "block", marginBottom: 6, fontWeight: 600, color: "#444", fontSize: "0.9rem" };
const inputStyle = {
  width: "100%", padding: "0.75rem 1rem", border: "2px solid #e8e8e8",
  borderRadius: 10, fontSize: "0.95rem", outline: "none", fontFamily: "inherit",
  transition: "border-color 0.2s", boxSizing: "border-box"
};
const gradBtnStyle = {
  width: "100%", padding: "0.9rem", background: "linear-gradient(135deg,#6c63ff,#a855f7)",
  color: "#fff", border: "none", borderRadius: 10, fontSize: "1rem",
  fontWeight: 700, cursor: "pointer", letterSpacing: "0.5px"
};
function CourseCard({ course, onEnroll, index }) {
  const ref = useRef();
  const inView = useInView(ref);
  return (
    <div ref={ref} style={{
      background: "#fff", borderRadius: 18, overflow: "hidden",
      boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
      transition: "transform 0.3s, box-shadow 0.3s",
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(40px)",
      transitionDelay: `${index * 0.07}s`,
      transitionProperty: "opacity, transform, box-shadow"
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-8px)"; e.currentTarget.style.boxShadow = "0 20px 50px rgba(108,99,255,0.18)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 24px rgba(0,0,0,0.08)"; }}
    >
      <div style={{
        height: 160, display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: "3.5rem", background: `linear-gradient(135deg, ${course.color}22, ${course.color}44)`,
        borderBottom: `3px solid ${course.color}33`
      }}>{course.icon}</div>
      <div style={{ padding: "1.4rem" }}>
        <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.2rem", color: "#1a1a2e", marginBottom: 8 }}>{course.title}</h3>
        <p style={{ color: "#777", fontSize: "0.88rem", lineHeight: 1.6, marginBottom: 12 }}>{course.desc}</p>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.82rem", color: "#aaa", marginBottom: 14 }}>
          <span>⏱️ {course.hours} hours</span>
          <span>⭐ {course.rating} ({course.reviews} reviews)</span>
        </div>
        <button onClick={() => onEnroll(course.title)} style={{
          width: "100%", padding: "0.7rem", background: `linear-gradient(135deg, ${course.color}, ${course.color}cc)`,
          color: "#fff", border: "none", borderRadius: 10, fontWeight: 700,
          cursor: "pointer", fontSize: "0.9rem", letterSpacing: "0.3px"
        }}>Enroll Now</button>
      </div>
    </div>
  );
}
function Toast({ msg, onClose }) {
  useEffect(() => { const t = setTimeout(onClose, 3000); return () => clearTimeout(t); }, []);
  return (
    <div style={{
      position: "fixed", bottom: 30, right: 30, background: "linear-gradient(135deg,#6c63ff,#a855f7)",
      color: "#fff", padding: "1rem 1.5rem", borderRadius: 14, zIndex: 9999,
      boxShadow: "0 10px 30px rgba(108,99,255,0.4)", fontSize: "0.95rem", fontWeight: 600,
      animation: "slideUp 0.3s ease"
    }}>{msg}</div>
  );
}
export default function EduLearn() {
  const [modal, setModal] = useState(null);
  const [activeNav, setActiveNav] = useState("home");
  const [toast, setToast] = useState(null);
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(null);
  const [enrolled, setEnrolled] = useState([]);
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [contactSent, setContactSent] = useState(false);
 
  const showToast = (msg) => setToast(msg);
 
  const handleEnroll = (title) => {
    if (!user) { setModal("signin"); return; }
    if (!enrolled.includes(title)) {
      setEnrolled(prev => [...prev, title]);
      showToast(`🎉 Enrolled in ${title}!`);
    } else {
      showToast(`Already enrolled in ${title}`);
    }
  };
  const handleAuth = (type) => {
    setUser({ name: "Student", email: "student@edu.com" });
    setModal(null);
    showToast(type === "signin" ? "Welcome back! 👋" : "Account created! 🎉");
  };
  const scrollTo = (id) => {
    setPage("home");
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
      setActiveNav(id);
    }, 50);
  };
  const heroRef = useRef(); const statsRef = useRef();
  const statsInView = useInView(statsRef);
 
  const handleContact = (e) => {
    e.preventDefault();
    setContactSent(true);
    showToast(`Thanks ${contactForm.name}! We'll reply within 24hrs 📬`);
    setContactForm({ name: "", email: "", message: "" });
    setTimeout(() => setContactSent(false), 3000);
  };
  if (page === "dashboard") return (
    <div style={{ minHeight: "100vh", background: "#f8f7ff", fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=DM+Sans:wght@400;500;600;700&display=swap');@keyframes slideDown{from{opacity:0;transform:translateY(-20px)}to{opacity:1;transform:translateY(0)}}@keyframes slideUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}@keyframes fadeIn{from{opacity:0}to{opacity:1}}*{box-sizing:border-box}`}</style>
      <nav style={{ background: "linear-gradient(135deg,#1a1a2e,#16213e)", padding: "1rem 2rem", display: "flex", justifyContent: "space-between", alignItems: "center", position: "sticky", top: 0, zIndex: 100 }}>
        <span style={{ fontFamily: "'Playfair Display', serif", color: "#fff", fontSize: "1.6rem", fontWeight: 700 }}>EduLearn</span>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <span style={{ color: "#a0aec0", fontSize: "0.9rem" }}>Welcome, {user?.name || "Student"}</span>
          <button onClick={() => { setPage("home"); setUser(null); setEnrolled([]); }} style={{ background: "linear-gradient(135deg,#6c63ff,#a855f7)", color: "#fff", border: "none", borderRadius: 20, padding: "0.5rem 1.2rem", cursor: "pointer", fontWeight: 600 }}>Logout</button>
        </div>
      </nav>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "3rem 2rem" }}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.2rem", color: "#1a1a2e", marginBottom: "0.5rem" }}>My Learning Dashboard</h1>
        <p style={{ color: "#888", marginBottom: "2rem" }}>{enrolled.length} course{enrolled.length !== 1 ? "s" : ""} enrolled</p>
        {enrolled.length === 0 ? (
          <div style={{ textAlign: "center", padding: "4rem", color: "#aaa" }}>
            <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>📚</div>
            <p style={{ fontSize: "1.1rem" }}>No courses yet! <span onClick={() => setPage("home")} style={{ color: "#6c63ff", cursor: "pointer", fontWeight: 700 }}>Browse courses →</span></p>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: "1.5rem" }}>
            {COURSES.filter(c => enrolled.includes(c.title)).map((course, i) => (
              <div key={course.id} style={{ background: "#fff", borderRadius: 16, overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,0.07)" }}>
                <div style={{ height: 120, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "3rem", background: `linear-gradient(135deg,${course.color}22,${course.color}44)` }}>{course.icon}</div>
                <div style={{ padding: "1.2rem" }}>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", color: "#1a1a2e", marginBottom: 6 }}>{course.title}</h3>
                  <div style={{ height: 8, background: "#f0f0f0", borderRadius: 4, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: "30%", background: `linear-gradient(90deg,${course.color},${course.color}99)`, borderRadius: 4 }} />
                  </div>
                  <p style={{ color: "#aaa", fontSize: "0.8rem", marginTop: 4 }}>30% complete</p>
                  <button style={{ marginTop: 12, width: "100%", padding: "0.65rem", background: `linear-gradient(135deg,${course.color},${course.color}bb)`, color: "#fff", border: "none", borderRadius: 8, fontWeight: 700, cursor: "pointer" }}>Continue Learning</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      {toast && <Toast msg={toast} onClose={() => setToast(null)} />}
    </div>
  );
  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#fff", color: "#1a1a2e" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=DM+Sans:wght@400;500;600;700&display=swap');@keyframes slideDown{from{opacity:0;transform:translateY(-20px)}to{opacity:1;transform:translateY(0)}}@keyframes slideUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}@keyframes fadeInUp{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:translateY(0)}}@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}*{box-sizing:border-box}::-webkit-scrollbar{width:6px}::-webkit-scrollbar-thumb{background:#6c63ff44;border-radius:3px}`}</style>
 
      {/* NAV */}
      <nav style={{ position: "sticky", top: 0, zIndex: 1000, background: "rgba(26,26,46,0.95)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}></nav>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem", display: "flex", justifyContent: "space-between", alignItems: "center", height: 68 }}>
          <span style={{ fontFamily: "'Playfair Display', serif", color: "#fff", fontSize: "1.7rem", fontWeight: 700, letterSpacing: "-0.5px" }}>
            Edu<span style={{ color: "#a78bfa" }}>Learn</span>
          </span>
          <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
            {["home", "courses", "about", "contact"].map(item => (
              <span key={item} onClick={() => scrollTo(item)} style={{
                color: activeNav === item ? "#a78bfa" : "#a0aec0", cursor: "pointer",
                fontWeight: 600, fontSize: "0.9rem", textTransform: "capitalize",
                textDecoration: "none", transition: "color 0.2s",
                borderBottom: activeNav === item ? "2px solid #a78bfa" : "2px solid transparent",
                paddingBottom: 2
              }}>{item}</span>
            ))}
</div>
            {user && <span onClick={() => setPage("dashboard")} style={{ color: "#a0aec0", cursor: "pointer", fontWeight: 600, fontSize: "0.9rem" }}>Dashboard</span>}
          </div>
          <div style={{ display: "flex", gap: "0.75rem" }}>
            {user ? (
              <>
                <span style={{ color: "#a0aec0", fontSize: "0.9rem", alignSelf: "center" }}>Hi, {user.name}</span>
                <button onClick={() => { setUser(null); setEnrolled([]); showToast("Logged out 👋"); }} style={{ background: "transparent", border: "1.5px solid #a78bfa", color: "#a78bfa", borderRadius: 20, padding: "0.45rem 1.2rem", cursor: "pointer", fontWeight: 600, fontSize: "0.85rem" }}>Logout</button>
              </>
            ) : (
              <>
                <button onClick={() => setModal("signin")} style={{ background: "transparent", border: "1.5px solid #a78bfa44", color: "#a0aec0", borderRadius: 20, padding: "0.45rem 1.2rem", cursor: "pointer", fontWeight: 600, fontSize: "0.85rem" }}>Sign In</button>
                <button onClick={() => setModal("register")} style={{ background: "linear-gradient(135deg,#6c63ff,#a855f7)", border: "none", color: "#fff", borderRadius: 20, padding: "0.45rem 1.3rem", cursor: "pointer", fontWeight: 700, fontSize: "0.85rem" }}>Register</button>
              </>
            )}
          </div>
        </div>
      
      {/*Hero*/}
      <section id="home" style={{ background: "linear-gradient(135deg,#0f0c29,#302b63,#24243e)", minHeight: "90vh", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "4rem 2rem", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(ellipse at 20% 50%,#6c63ff22 0%,transparent 60%), radial-gradient(ellipse at 80% 20%,#a855f722 0%,transparent 60%)" }} />
        <div style={{ position: "relative", maxWidth: 750 }}>
          <div style={{ display: "inline-block", background: "rgba(108,99,255,0.2)", border: "1px solid rgba(108,99,255,0.4)", borderRadius: 50, padding: "0.4rem 1.2rem", color: "#a78bfa", fontSize: "0.85rem", fontWeight: 600, marginBottom: "1.5rem", letterSpacing: "1px" }}>
            🚀 WORLD-CLASS ONLINE EDUCATION
          </div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.5rem,6vw,4rem)", color: "#fff", lineHeight: 1.2, marginBottom: "1.5rem", animation: "fadeInUp 1s ease" }}>
            Unlock Your{" "}
            <span style={{ background: "linear-gradient(135deg,#a78bfa,#f472b6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Full Potential
            </span>
            <br />with Expert-Led Courses
          </h1>
          <p style={{ color: "#94a3b8", fontSize: "1.15rem", lineHeight: 1.7, marginBottom: "2.5rem", animation: "fadeInUp 1.2s ease" }}>
            Join 100,000+ learners worldwide. Master in-demand skills with hands-on projects and industry-recognized certifications.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap", animation: "fadeInUp 1.4s ease" }}>
          
            <button onClick={() => scrollTo("courses")} style={{ background: "linear-gradient(135deg,#6c63ff,#a855f7)", color: "#fff", border: "none", borderRadius: 30, padding: "1rem 2.5rem", fontSize: "1rem", fontWeight: 700, cursor: "pointer", boxShadow: "0 15px 40px rgba(108,99,255,0.4)" }}>
              Explore Courses →
            </button>
            <button onClick={() => setModal("register")} style={{ background: "transparent", color: "#fff", border: "2px solid rgba(255,255,255,0.3)", borderRadius: 30, padding: "1rem 2.5rem", fontSize: "1rem", fontWeight: 600, cursor: "pointer" }}>
              Start Free Today
            </button>
          </div>

       {/* RIGHT IMAGE */}
      <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
      <div
      style={{
      background: "rgba(255,255,255,0.05)",
      padding: "20px",
      borderRadius: "20px",
      boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
      backdropFilter: "blur(10px)",
      border: "1px solid rgba(255,255,255,0.1)",
      transition: "0.3s",
    }}
  >
        <img
      src="https://cdn-icons-png.flaticon.com/512/3135/3135755.png"
      alt="E-learning"
      style={{
        width: "100%",
        maxWidth: "300px",
        borderRadius: "15px",
      }}
    />
    
  </div>
</div>
        <div style={{ display: "flex", gap: "2.5rem", justifyContent: "center", marginTop: "3.5rem", flexWrap: "wrap" }}>
            {["100K+ Students", "50+ Experts", "200+ Courses"].map(s => (
              <div key={s} style={{ color: "#64748b", fontSize: "0.9rem", fontWeight: 500 }}>
                <span style={{ color: "#a78bfa", fontWeight: 700 }}>✓</span> {s}
              </div>
            ))}
          </div>
        </div>
      </section>
    </section>
      {/* STATS */}
      <div 
      ref={statsRef} 
      style={ background: "linear-gradient(135deg,#6c63ff,#a855f7)", padding: "3rem 2rem" }>
        <div style={{ maxWidth: 1000, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: "2rem", textAlign: "center" }}>
          {STATS.map((s, i) => (
            <div key={s.label} style={{ opacity: statsInView ? 1 : 0, transform: statsInView ? "translateY(0)" : "translateY(30px)", transition: `all 0.6s ease ${i * 0.1}s` }}>
              <div style={{ fontSize: "2.5rem", fontFamily: "'Playfair Display', serif", color: "#fff", fontWeight: 700 }}>{s.value}</div>
              <div style={{ color: "rgba(255,255,255,0.75)", fontSize: "0.9rem", marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
 
      {/* COURSES */}
      <section 
      id="courses" 
      style={ padding: "5rem 2rem", background: "#f8f7ff" }>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <p style={{ color: "#a78bfa", fontWeight: 700, letterSpacing: "2px", fontSize: "0.85rem", marginBottom: 8 }}>WHAT WE OFFER</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem,4vw,2.8rem)", color: "#1a1a2e" }}>Popular Courses</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(340px,1fr))", gap: "1.8rem" }}>
            {COURSES.map((c, i) => <CourseCard key={c.id} course={c} onEnroll={handleEnroll} index={i} />)}
          </div>
        </div>
      </section>
  <div style={{ minHeight: "100vh", background: "#f8f7ff", fontFamily: "'DM Sans', sans-serif" }}>
    <style>{`@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=DM+Sans:wght@400;500;600;700&display=swap');@keyframes slideDown{from{opacity:0;transform:translateY(-20px)}to{opacity:1;transform:translateY(0)}}@keyframes slideUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}*{box-sizing:border-box}`}</style>

    {/* NAV */}
    <nav style={{ background: "linear-gradient(135deg,#1a1a2e,#16213e)", padding: "1rem 2rem", display: "flex", justifyContent: "space-between", alignItems: "center", position: "sticky", top: 0, zIndex: 100 }}>
      <span style={{ fontFamily: "'Playfair Display', serif", color: "#fff", fontSize: "1.6rem", fontWeight: 700 }}>
       
      </span>
      <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <button onClick={() => scrollTo("courses")} style={{ background: "transparent", border: "1.5px solid rgba(167,139,250,0.4)", color: "#a78bfa", borderRadius: 20, padding: "0.45rem 1.2rem", cursor: "pointer", fontWeight: 600, fontSize: "0.85rem" }}>Browse Courses</button>
        <button onClick={() => { setPage("home"); setUser(null); setEnrolled([]); }} style={{ background: "linear-gradient(135deg,#6c63ff,#a855f7)", color: "#fff", border: "none", borderRadius: 20, padding: "0.5rem 1.2rem", cursor: "pointer", fontWeight: 600 }}>Logout</button>
      </div>
    </nav>

    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "2.5rem 2rem" }}>

      {/* Page header */}
      <div style={{ marginBottom: "1.8rem" }}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", color: "#1a1a2e", margin: "0 0 0.3rem" }}>
          My Learning Dashboard
        </h1>
        <p style={{ color: "#888", margin: 0, fontSize: "0.9rem" }}>
          Welcome back, {user?.name}! You have {enrolled.length} course{enrolled.length !== 1 ? "s" : ""} in progress.
        </p>
      </div>

      {/* Stats row */}
      {enrolled.length > 0 && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", gap: "1rem", marginBottom: "2rem" }}>
          {[
            { label: "Enrolled", value: enrolled.length },
            { label: "Avg progress", value: "30%" },
            { label: "Completed", value: 0 },
            { label: "Hours left", value: `${COURSES.filter(c => enrolled.includes(c.title)).reduce((a, c) => a + Math.round(c.hours * 0.7), 0)}h` },
          ].map(s => (
            <div key={s.label} style={{ background: "#fff", borderRadius: 14, padding: "1.1rem 1.3rem", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
              <p style={{ fontSize: "0.78rem", color: "#aaa", margin: "0 0 4px", textTransform: "uppercase", letterSpacing: "0.5px" }}>{s.label}</p>
              <p style={{ fontSize: "1.6rem", fontWeight: 700, color: "#1a1a2e", margin: 0 }}>{s.value}</p>
            </div>
          ))}
        </div>
      )}

      {/* Courses */}
      {enrolled.length === 0 ? (
        <div style={{ textAlign: "center", padding: "5rem 2rem", background: "#fff", borderRadius: 20, boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
          <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>📚</div>
          <p style={{ fontSize: "1.1rem", color: "#aaa" }}>
            No courses yet!{" "}
            <span onClick={() => setPage("home")} style={{ color: "#6c63ff", cursor: "pointer", fontWeight: 700 }}>
              Browse courses →
            </span>
          </p>
        </div>
      ) : (
        <>
          <p style={{ fontSize: "0.8rem", fontWeight: 700, color: "#aaa", letterSpacing: "1.5px", textTransform: "uppercase", margin: "0 0 1rem" }}>Your courses</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: "1.2rem" }}>
            {COURSES.filter(c => enrolled.includes(c.title)).map((course, i) => {
              const progress = [30, 45, 20, 60, 15, 50][i % 6];
              const doneHours = Math.round(course.hours * progress / 100);
              return (
                <div key={course.id} style={{ background: "#fff", borderRadius: 18, overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,0.07)" }}>
                  <div style={{ height: 100, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2.8rem", background: `linear-gradient(135deg,${course.color}18,${course.color}30)`, borderBottom: `1px solid ${course.color}22` }}>
                    {course.icon}
                  </div>
                  <div style={{ padding: "1.2rem" }}>
                    <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.05rem", color: "#1a1a2e", margin: "0 0 2px" }}>{course.title}</p>
                    <p style={{ fontSize: "0.78rem", color: "#aaa", margin: "0 0 12px" }}>{course.hours} hrs total</p>

                    {/* Progress bar */}
                    <div style={{ height: 7, background: "#f0f0f0", borderRadius: 4, overflow: "hidden", marginBottom: 6 }}>
                      <div style={{ height: "100%", width: `${progress}%`, background: `linear-gradient(90deg,${course.color},${course.color}bb)`, borderRadius: 4, transition: "width 0.8s ease" }} />
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", color: "#aaa", marginBottom: 14 }}>
                      <span>{progress}% complete</span>
                      <span>{doneHours} / {course.hours} hrs</span>
                    </div>

                    <button style={{ width: "100%", padding: "0.65rem", background: `linear-gradient(135deg,${course.color},${course.color}cc)`, color: "#fff", border: "none", borderRadius: 10, fontWeight: 700, cursor: "pointer", fontSize: "0.88rem", letterSpacing: "0.3px" }}>
                      Continue Learning →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Browse more nudge */}
          <div style={{ marginTop: "2rem", textAlign: "center", padding: "2rem", border: "2px dashed #e8e4ff", borderRadius: 16 }}>
            <p style={{ color: "#aaa", marginBottom: "0.8rem", fontSize: "0.95rem" }}>Want to learn something new?</p>
            <button onClick={() => { setPage("home"); setTimeout(() => scrollTo("courses"), 50); }} style={{ background: "linear-gradient(135deg,#6c63ff,#a855f7)", color: "#fff", border: "none", borderRadius: 20, padding: "0.6rem 1.8rem", fontWeight: 700, cursor: "pointer", fontSize: "0.9rem" }}>
              Browse All Courses →
            </button>
          </div>
        </>
      )}
    </div>

    {toast && <Toast msg={toast} onClose={() => setToast(null)} />}
  </div>
);

      {/* ABOUT */}
      <section id="about" style={{ padding: "5rem 2rem", background: "#fff" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }}>
          <div>
            <p style={{ color: "#a78bfa", fontWeight: 700, letterSpacing: "2px", fontSize: "0.85rem", marginBottom: 10 }}>OUR STORY</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem,3vw,2.6rem)", color: "#1a1a2e", marginBottom: "1.5rem", lineHeight: 1.3 }}>
              Empowering Learners<br />
              <span style={{ fontStyle: "italic", color: "#a78bfa" }}>Worldwide</span> Since 2025
            </h2>
            <p style={{ color: "#64748b", lineHeight: 1.8, marginBottom: "1rem" }}>EduLearn is a leading online education platform dedicated to empowering learners worldwide with high-quality, accessible courses taught by industry experts.</p>
            <p style={{ color: "#64748b", lineHeight: 1.8, marginBottom: "2rem" }}>Founded in 2025, we've helped over 100,000 students achieve their career goals through our comprehensive curriculum spanning technology, design, business, and more.</p>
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
      {/* CONTACT */}
      <section id="contact" style={{ padding: "5rem 2rem", background: "#f8f7ff" }}>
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
 
      {/* FOOTER */}
      <footer style={{ background: "#0f0c29", color: "#475569", padding: "2rem", textAlign: "center" }}>
        <p style={{ fontFamily: "'Playfair Display', serif", color: "#a78bfa", fontSize: "1.4rem", marginBottom: "0.5rem" }}>EduLearn</p>
        <p style={{ fontSize: "0.85rem", marginBottom: "0.3rem" }}>© 2026 EduLearn. All rights reserved. Empowering learners worldwide.</p>
        <p style={{ fontSize: "0.8rem" }}>debatriraha@gmail.com · arkabiswas98203@gmail.com</p>
      </footer>
 
      {modal && (
        <div onClick={() => {}}>
          <Modal type={modal} onClose={() => setModal(null)} onSwitch={setModal} />
        </div>
      )}
      {toast && <Toast msg={toast} onClose={() => setToast(null)} />}
    </div>
    );
  }
