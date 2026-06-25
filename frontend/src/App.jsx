```jsx
import "./App.css";

function App() {
  return (
    <div className="container">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h3>Hello, I'm</h3>
          <h1>Sharmitha</h1>
          <h2>EIE Student | Frontend Developer</h2>

          <p>
            Passionate about React, JavaScript, Java, Node.js, Express.js,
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

      {/* About Section */}
      <section className="section" id="about">
        <h2>About Me</h2>

        <p>
          I am Sharmitha, a Third-Year Electronics and Instrumentation
          Engineering (EIE) student at Kongu Engineering College.
          I am passionate about web development and continuously learning
          modern technologies like React.js, Node.js, Express.js,
          MongoDB, Java, and JavaScript.
        </p>

        <p>
          My goal is to build efficient, user-friendly applications and
          pursue a career in the software industry.
        </p>
      </section>

      {/* Skills Section */}
      <section className="section">
        <h2>Skills</h2>

        <div className="skills">
          <div className="skill-card">HTML</div>
          <div className="skill-card">CSS</div>
          <div className="skill-card">JavaScript</div>
          <div className="skill-card">React.js</div>
          <div className="skill-card">Node.js</div>
          <div className="skill-card">Express.js</div>
          <div className="skill-card">MongoDB</div>
          <div className="skill-card">Java</div>
          <div className="skill-card">Python</div>
          <div className="skill-card">Git & GitHub</div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="section">
        <h2>Projects</h2>

        <div className="project-card">
          <h3>Attendance Management System</h3>

          <p>
            A full-stack Attendance Management System developed using
            React.js, Node.js, Express.js, MongoDB Atlas, HTML, CSS,
            and JavaScript.
          </p>

          <p>
            The system allows teachers to manage daily student attendance,
            store attendance records securely in MongoDB Atlas, and view
            attendance status efficiently.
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
            Personal portfolio website built using React and Vite to
            showcase skills, projects, and achievements.
          </p>
        </div>

        <div className="project-card">
          <h3>EV BMS Charge Monitor</h3>

          <p>
            Battery Management System for monitoring battery health,
            charge levels, and fire protection in electric vehicles.
          </p>
        </div>
      </section>

      {/* Contact Section */}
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
```
