function CourseDetail({ course, onBack, onEnroll }) {
  const courseDetails = {
    1: {
      instructor: "Dr. Ankit Sharma",
      price: 2999,
      syllabus: [
        "Python Basics",
        "Variables and Data Types",
        "Conditional Statements",
        "Loops and Functions",
        "Lists, Tuples and Dictionaries",
        "Object-Oriented Programming",
        "File Handling",
        "Exception Handling",
        "Projects with Python",
      ],
    },

    2: {
      instructor: "Rahul Sen",
      price: 3499,
      syllabus: [
        "HTML5 Fundamentals",
        "CSS3 and Responsive Design",
        "JavaScript Basics",
        "DOM Manipulation",
        "Forms and Validation",
        "Bootstrap",
        "Modern Web Development",
        "Responsive Website Projects",
        "Website Deployment",
      ],
    },

    3: {
      instructor: "Priya Das",
      price: 3999,
      syllabus: [
        "React Introduction",
        "Components and JSX",
        "Props and State",
        "Event Handling",
        "Conditional Rendering",
        "React Hooks",
        "useEffect and useState",
        "Forms in React",
        "React Project",
      ],
    },

    4: {
      instructor: "Sneha Roy",
      price: 2999,
      syllabus: [
        "UI/UX Fundamentals",
        "User Research",
        "Wireframing",
        "Prototyping",
        "Color Theory",
        "Typography",
        "Figma Basics",
        "User Experience Design",
        "UI/UX Project",
      ],
    },

    5: {
      instructor: "Dr. Arjun Mehta",
      price: 4999,
      syllabus: [
        "Introduction to Artificial Intelligence",
        "AI Fundamentals",
        "Machine Learning Basics",
        "Neural Networks",
        "Natural Language Processing",
        "Computer Vision",
        "AI Tools and Applications",
        "Building AI Projects",
      ],
    },

    6: {
      instructor: "Prof. Rohan Gupta",
      price: 4499,
      syllabus: [
        "Machine Learning Fundamentals",
        "Data Preprocessing",
        "Supervised Learning",
        "Unsupervised Learning",
        "Regression Algorithms",
        "Classification Algorithms",
        "Clustering",
        "Model Evaluation",
        "Machine Learning Projects",
      ],
    },
  };

  const details = courseDetails[course?.id] || {
    instructor: "Expert Instructor",
    price: 2999,
    syllabus: [
      "Introduction",
      "Fundamentals",
      "Advanced Concepts",
      "Practical Projects",
    ],
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "40px",
        background: "#f8fafc",
      }}
    >
      {/* Back Button */}
      <button
        onClick={onBack}
        style={{
          padding: "10px 20px",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          marginBottom: "25px",
          background: "#e2e8f0",
          fontWeight: 600,
        }}
      >
        ← Back to Courses
      </button>

      {/* Course Details Card */}
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          background: "#fff",
          padding: "35px",
          borderRadius: "20px",
          boxShadow: "0 5px 25px rgba(0,0,0,0.08)",
        }}
      >
        {/* Course Title */}
        <h1
          style={{
            color: "#1e293b",
            marginBottom: "25px",
          }}
        >
          {course?.title}
        </h1>

        {/* Course Description */}
        <p
          style={{
            color: "#64748b",
            lineHeight: 1.7,
            marginBottom: "25px",
          }}
        >
          {course?.desc || course?.description}
        </p>

        {/* Course Information */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "15px",
            marginBottom: "30px",
          }}
        >
          {/* Instructor */}
          <div
            style={{
              background: "#f8f7ff",
              padding: "18px",
              borderRadius: "12px",
            }}
          >
            <strong>👨‍🏫 Instructor</strong>
            <p style={{ marginBottom: 0, color: "#64748b" }}>
              {details.instructor}
            </p>
          </div>

          {/* Duration */}
          <div
            style={{
              background: "#f8f7ff",
              padding: "18px",
              borderRadius: "12px",
            }}
          >
            <strong>⏱️ Duration</strong>
            <p style={{ marginBottom: 0, color: "#64748b" }}>
              {course?.hours} Hours
            </p>
          </div>

          {/* Price */}
          <div
            style={{
              background: "#f8f7ff",
              padding: "18px",
              borderRadius: "12px",
            }}
          >
            <strong>💰 Price</strong>
            <p
              style={{
                marginBottom: 0,
                color: "#6c63ff",
                fontWeight: 700,
              }}
            >
              ₹{details.price}
            </p>
          </div>

          {/* Rating */}
          <div
            style={{
              background: "#f8f7ff",
              padding: "18px",
              borderRadius: "12px",
            }}
          >
            <strong>⭐ Rating</strong>
            <p style={{ marginBottom: 0, color: "#64748b" }}>
              {course?.rating} / 5 ({course?.reviews})
            </p>
          </div>
        </div>

        {/* Syllabus */}
        <h2
          style={{
            color: "#1e293b",
            marginBottom: "20px",
          }}
        >
          📚 Syllabus
        </h2>

        <ul
          style={{
            paddingLeft: "25px",
            marginBottom: "30px",
          }}
        >
          {details.syllabus.map((item, index) => (
            <li
              key={index}
              style={{
                marginBottom: "12px",
                color: "#475569",
                lineHeight: 1.5,
              }}
            >
              {item}
            </li>
          ))}
        </ul>

        {/* Enroll Button */}
        <button
          onClick={() => onEnroll && onEnroll(course?.title)}
          style={{
            marginTop: "10px",
            padding: "13px 28px",
            border: "none",
            borderRadius: "10px",
            background: "linear-gradient(135deg,#6c63ff,#a855f7)",
            color: "#fff",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: 700,
          }}
        >
          Enroll Now
        </button>
      </div>
    </div>
  );
}

export default CourseDetail;