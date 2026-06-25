import "./App.css";

function App() {
  return (
    <div className="container">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h3>Hello, I'm</h3>
          <h1>Sharmitha</h1>
          <h2>Frontend Developer | EIE Student</h2>

          <p>
            Passionate about React, Java, JavaScript, Node.js, Express.js,
            MongoDB, and building user-friendly web applications.
          </p>

          <div className="buttons">
            <a href="#about" className="btn">
              About Me
            </a>

            <a href="#contact" className="btn">
              Contact Me
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="section" id="about">
        <h2>About Me</h2>

        <p>
          I am Sharmitha, a Third-Year Electronics and Instrumentation
          Engineering (EIE) student at Kongu Engineering College.
          I am passionate about Frontend Development and Full Stack Web
          Development. I enjoy creating responsive and user-friendly
          applications using modern technologies.
        </p>
      </section>

      {/* Skills */}
      <section className="section">
        <h2>Skills</h2>

        <div className="skills">
          <div className="skill-card">HTML</div>
          <div className="skill-card">CSS</div>
          <div className="skill-card">JavaScript</div>
          <div className="skill-card">React</div>
          <div className="skill-card">Node.js</div>
          <div className="skill-card">Express.js</div>
          <div className="skill-card">MongoDB Atlas</div>
          <div className="skill-card">Java</div>
          <div className="skill-card">Python</div>
          <div className="skill-card">Git & GitHub</div>
        </div>
      </section>

      {/* Projects */}
      <section className="section">
        <h2>Projects</h2>

        <div className="project-card">
          <h3>Attendance Management System</h3>

          <p>
            A full-stack Attendance Management System built using React,
            Node.js, Express.js, MongoDB Atlas, HTML, CSS, and JavaScript.
          </p>

          <p>
            This application stores and manages daily student attendance
            records in MongoDB Atlas. Users can mark attendance, update
            records, and track student attendance efficiently through a
            simple and responsive interface.
          </p>

          <a
            href="https://attendance-system-2kec-frontend.onrender.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
          >
            View Live Project
          </a>
        </div>

        <div className="project-card">
          <h3>Portfolio Website</h3>

          <p>
            Personal portfolio website developed using React and Vite to
            showcase my skills, projects, and achievements.
          </p>
        </div>

        <div className="project-card">
          <h3>EV BMS Charge Monitor</h3>

          <p>
            Battery Management System for monitoring battery status,
            charging conditions, and fire protection in electric vehicles.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section className="section" id="contact">
        <h2>Contact Me</h2>

        <p>Email: sharmithacs.24eie@kongu.edu</p>

        <div className="links">
          <a href="#">LinkedIn</a>
          <a href="#">GitHub</a>
          <a href="#">LeetCode</a>
        </div>
      </section>
    </div>
  );
}

export default App;

