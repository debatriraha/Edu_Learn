import React, { useState } from "react";

export default function StudentDashboard({
  user,
  enrolled,
  courses,
  onBackHome,
  onLogout,
}) {
  const [activeMenu, setActiveMenu] = useState("dashboard");

  const enrolledCourses = courses.filter((course) =>
    enrolled.includes(course.title)
  );

  const totalCourses = enrolledCourses.length;

  const completedCourses = enrolledCourses.filter(
    (course) => course.progress >= 100
  ).length;

  const totalProgress =
    totalCourses > 0
      ? Math.round(
          enrolledCourses.reduce(
            (sum, course) => sum + (course.progress || 30),
            0
          ) / totalCourses
        )
      : 0;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f8f7ff",
        fontFamily: "'DM Sans', sans-serif",
        display: "flex",
      }}
    >
      {/* SIDEBAR */}
      <aside
        style={{
          width: 250,
          background: "linear-gradient(180deg,#1a1a2e,#302b63)",
          color: "#fff",
          minHeight: "100vh",
          padding: "1.5rem",
          position: "fixed",
          left: 0,
          top: 0,
          bottom: 0,
        }}
      >
        {/* Logo */}
        <div
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "1.7rem",
            fontWeight: 700,
            marginBottom: "2.5rem",
          }}
        >
          Edu<span style={{ color: "#a78bfa" }}>Learn</span>
        </div>

        {/* Profile */}
        <div
          style={{
            background: "rgba(255,255,255,0.08)",
            borderRadius: 14,
            padding: "1rem",
            marginBottom: "2rem",
            textAlign: "center",
          }}
        >
          <div
            style={{
              width: 55,
              height: 55,
              borderRadius: "50%",
              background: "linear-gradient(135deg,#6c63ff,#a855f7)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 10px",
              fontSize: "1.4rem",
              fontWeight: 700,
            }}
          >
            {user?.name?.charAt(0) || "S"}
          </div>

          <div style={{ fontWeight: 700 }}>
            {user?.name || "Student"}
          </div>

          <div
            style={{
              color: "#a0aec0",
              fontSize: "0.75rem",
              marginTop: 4,
            }}
          >
            Student Account
          </div>
        </div>

        {/* MENU */}
        {[
          { id: "dashboard", icon: "📊", label: "Dashboard" },
          { id: "courses", icon: "📚", label: "My Courses" },
          { id: "progress", icon: "📈", label: "My Progress" },
          { id: "certificates", icon: "🏆", label: "Certificates" },
          { id: "quiz", icon: "📝", label: "Quiz Results" },
          { id: "wishlist", icon: "❤️", label: "Wishlist" },
        ].map((item) => (
          <div
            key={item.id}
            onClick={() => setActiveMenu(item.id)}
            style={{
              padding: "0.8rem 1rem",
              borderRadius: 10,
              marginBottom: 8,
              cursor: "pointer",
              background:
                activeMenu === item.id
                  ? "linear-gradient(135deg,#6c63ff,#a855f7)"
                  : "transparent",
              color:
                activeMenu === item.id ? "#fff" : "#a0aec0",
              fontWeight: 600,
              display: "flex",
              gap: 12,
              alignItems: "center",
            }}
          >
            <span>{item.icon}</span>
            {item.label}
          </div>
        ))}

        <div
          onClick={onBackHome}
          style={{
            padding: "0.8rem 1rem",
            color: "#a0aec0",
            cursor: "pointer",
            fontWeight: 600,
            marginTop: "1rem",
          }}
        >
          🏠 Back to Home
        </div>

        <div
          onClick={onLogout}
          style={{
            padding: "0.8rem 1rem",
            color: "#fca5a5",
            cursor: "pointer",
            fontWeight: 600,
            marginTop: "auto",
          }}
        >
          🚪 Logout
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main
        style={{
          marginLeft: 250,
          width: "calc(100% - 250px)",
          padding: "2rem 3rem",
        }}
      >
        {/* TOP BAR */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "2rem",
          }}
        >
          <div>
            <h1
              style={{
                fontFamily: "'Playfair Display', serif",
                color: "#1a1a2e",
                margin: 0,
                fontSize: "2rem",
              }}
            >
              Welcome back, {user?.name || "Student"} 👋
            </h1>

            <p style={{ color: "#888", marginTop: 8 }}>
              Continue your learning journey today.
            </p>
          </div>

          <div
            style={{
              background: "#fff",
              padding: "0.7rem 1rem",
              borderRadius: 12,
              boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
            }}
          >
            🔔 Notifications
          </div>
        </div>

        {/* STAT CARDS */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(200px,1fr))",
            gap: "1.2rem",
            marginBottom: "2rem",
          }}
        >
          <StatCard
            icon="📚"
            value={totalCourses}
            label="Enrolled Courses"
          />

          <StatCard
            icon="📈"
            value={`${totalProgress}%`}
            label="Average Progress"
          />

          <StatCard
            icon="🏆"
            value={completedCourses}
            label="Completed Courses"
          />

          <StatCard
            icon="🔥"
            value="7 Days"
            label="Learning Streak"
          />
        </div>

        {/* DASHBOARD */}
        {activeMenu === "dashboard" && (
          <>
            <SectionTitle title="Continue Learning" />

            {enrolledCourses.length === 0 ? (
              <EmptyCourses onBackHome={onBackHome} />
            ) : (
              <CourseGrid courses={enrolledCourses} />
            )}

            {/* QUICK ACTIONS */}
            <SectionTitle title="Quick Actions" />

            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit,minmax(220px,1fr))",
                gap: "1rem",
              }}
            >
              <QuickAction
                icon="📝"
                title="Take a Quiz"
                text="Test your knowledge"
                onClick={() => setActiveMenu("quiz")}
              />

              <QuickAction
                icon="🏆"
                title="Certificates"
                text="View your achievements"
                onClick={() => setActiveMenu("certificates")}
              />

              <QuickAction
                icon="📈"
                title="Track Progress"
                text="Check your learning progress"
                onClick={() => setActiveMenu("progress")}
              />
            </div>
          </>
        )}

        {/* MY COURSES */}
        {activeMenu === "courses" && (
          <>
            <SectionTitle title="My Courses" />

            {enrolledCourses.length === 0 ? (
              <EmptyCourses onBackHome={onBackHome} />
            ) : (
              <CourseGrid courses={enrolledCourses} />
            )}
          </>
        )}

        {/* PROGRESS */}
        {activeMenu === "progress" && (
          <>
            <SectionTitle title="My Learning Progress" />

            <div
              style={{
                background: "#fff",
                borderRadius: 18,
                padding: "2rem",
                boxShadow: "0 5px 20px rgba(0,0,0,0.06)",
              }}
            >
              {enrolledCourses.length === 0 ? (
                <p style={{ color: "#888" }}>
                  No courses enrolled yet.
                </p>
              ) : (
                enrolledCourses.map((course) => (
                  <div key={course.id} style={{ marginBottom: "1.5rem" }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: 8,
                      }}
                    >
                      <strong>{course.icon} {course.title}</strong>
                      <span style={{ color: "#6c63ff" }}>
                        {course.progress || 30}%
                      </span>
                    </div>

                    <div
                      style={{
                        height: 10,
                        background: "#eee",
                        borderRadius: 10,
                      }}
                    >
                      <div
                        style={{
                          height: "100%",
                          width: `${course.progress || 30}%`,
                          background:
                            "linear-gradient(90deg,#6c63ff,#a855f7)",
                          borderRadius: 10,
                        }}
                      />
                    </div>
                  </div>
                ))
              )}
            </div>
          </>
        )}

        {/* CERTIFICATES */}
        {activeMenu === "certificates" && (
          <>
            <SectionTitle title="My Certificates" />

            <div
              style={{
                background: "#fff",
                borderRadius: 18,
                padding: "3rem",
                textAlign: "center",
                boxShadow: "0 5px 20px rgba(0,0,0,0.06)",
              }}
            >
              <div style={{ fontSize: "4rem" }}>🏆</div>

              <h2 style={{ color: "#1a1a2e" }}>
                Your Certificates
              </h2>

              <p style={{ color: "#888" }}>
                Complete a course to unlock your certificate.
              </p>
            </div>
          </>
        )}

        {/* QUIZ */}
        {activeMenu === "quiz" && (
          <>
            <SectionTitle title="Quiz Results" />

            <div
              style={{
                background: "#fff",
                borderRadius: 18,
                padding: "2rem",
                boxShadow: "0 5px 20px rgba(0,0,0,0.06)",
              }}
            >
              <p>
                📝 Python Programming Quiz
              </p>

              <strong style={{ color: "#6c63ff" }}>
                Score: Not attempted
              </strong>

              <hr style={{ border: 0, borderTop: "1px solid #eee", margin: "1.5rem 0" }} />

              <p>
                📝 Web Development Quiz
              </p>

              <strong style={{ color: "#6c63ff" }}>
                Score: Not attempted
              </strong>
            </div>
          </>
        )}

        {/* WISHLIST */}
        {activeMenu === "wishlist" && (
          <>
            <SectionTitle title="My Wishlist ❤️" />

            <div
              style={{
                background: "#fff",
                borderRadius: 18,
                padding: "3rem",
                textAlign: "center",
                boxShadow: "0 5px 20px rgba(0,0,0,0.06)",
              }}
            >
              <div style={{ fontSize: "4rem" }}>❤️</div>

              <h2 style={{ color: "#1a1a2e" }}>
                Your Wishlist is Empty
              </h2>

              <p style={{ color: "#888" }}>
                Save courses you want to learn later.
              </p>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

/* STAT CARD */

function StatCard({ icon, value, label }) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 16,
        padding: "1.5rem",
        boxShadow: "0 5px 20px rgba(0,0,0,0.06)",
      }}
    >
      <div style={{ fontSize: "1.8rem", marginBottom: 8 }}>
        {icon}
      </div>

      <div
        style={{
          fontSize: "1.8rem",
          fontWeight: 700,
          color: "#1a1a2e",
        }}
      >
        {value}
      </div>

      <div style={{ color: "#888", fontSize: "0.85rem" }}>
        {label}
      </div>
    </div>
  );
}

/* SECTION TITLE */

function SectionTitle({ title }) {
  return (
    <h2
      style={{
        fontFamily: "'Playfair Display', serif",
        color: "#1a1a2e",
        marginBottom: "1.2rem",
        marginTop: "2rem",
      }}
    >
      {title}
    </h2>
  );
}

/* COURSE GRID */

function CourseGrid({ courses }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          "repeat(auto-fill,minmax(280px,1fr))",
        gap: "1.5rem",
      }}
    >
      {courses.map((course) => (
        <div
          key={course.id}
          style={{
            background: "#fff",
            borderRadius: 18,
            overflow: "hidden",
            boxShadow: "0 5px 20px rgba(0,0,0,0.06)",
          }}
        >
          <div
            style={{
              height: 120,
              background: `linear-gradient(135deg,${course.color}22,${course.color}55)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "3rem",
            }}
          >
            {course.icon}
          </div>

          <div style={{ padding: "1.3rem" }}>
            <h3
              style={{
                fontFamily: "'Playfair Display', serif",
                color: "#1a1a2e",
                marginBottom: 10,
              }}
            >
              {course.title}
            </h3>

            <div
              style={{
                height: 8,
                background: "#eee",
                borderRadius: 10,
              }}
            >
              <div
                style={{
                  width: `${course.progress || 30}%`,
                  height: "100%",
                  background: `linear-gradient(90deg,${course.color},${course.color}aa)`,
                  borderRadius: 10,
                }}
              />
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: 8,
                fontSize: "0.8rem",
                color: "#888",
              }}
            >
              <span>
                {course.progress || 30}% complete
              </span>

              <span>
                ⏱ {course.hours} hrs
              </span>
            </div>

            <button
              style={{
                width: "100%",
                marginTop: 15,
                padding: "0.7rem",
                border: "none",
                borderRadius: 10,
                color: "#fff",
                background:
                  "linear-gradient(135deg,#6c63ff,#a855f7)",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Continue Learning →
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

/* QUICK ACTION */

function QuickAction({ icon, title, text, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: "#fff",
        padding: "1.5rem",
        borderRadius: 16,
        cursor: "pointer",
        boxShadow: "0 5px 20px rgba(0,0,0,0.05)",
      }}
    >
      <div style={{ fontSize: "2rem" }}>{icon}</div>

      <h3 style={{ color: "#1a1a2e", marginBottom: 5 }}>
        {title}
      </h3>

      <p style={{ color: "#888", fontSize: "0.85rem" }}>
        {text}
      </p>
    </div>
  );
}

/* EMPTY COURSES */

function EmptyCourses({ onBackHome }) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 18,
        padding: "4rem 2rem",
        textAlign: "center",
        boxShadow: "0 5px 20px rgba(0,0,0,0.05)",
      }}
    >
      <div style={{ fontSize: "4rem" }}>📚</div>

      <h2 style={{ color: "#1a1a2e" }}>
        No Courses Yet
      </h2>

      <p style={{ color: "#888" }}>
        Start learning by enrolling in a course.
      </p>

      <button
        onClick={onBackHome}
        style={{
          background:
            "linear-gradient(135deg,#6c63ff,#a855f7)",
          color: "#fff",
          border: "none",
          padding: "0.8rem 1.5rem",
          borderRadius: 10,
          fontWeight: 700,
          cursor: "pointer",
        }}
      >
        Browse Courses →
      </button>
    </div>
  );
}