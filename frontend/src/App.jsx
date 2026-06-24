import "./App.css";

function App() {
  return (
    <div className="container">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h3>Hello, I'm</h3>
          <h1>Sharmitha !</h1>
          <h2>Frontend Developer | EIE Student</h2>

          <p>
            Passionate about React, Java, Web Development and building
            user-friendly applications.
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
          I am a Computer Science Engineering student with a strong interest in
          Frontend Development, Java Programming, and modern web technologies.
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
          <div className="skill-card">Java</div>
          <div className="skill-card">MySQL</div>
          <div className="skill-card">Git & GitHub</div>
        </div>
      </section>

      {/* Projects */}
      <section className="section">
        <h2>Projects</h2>

        <div className="project-card">
          <h3>Attendance Management System</h3>
          <p>React-based attendance tracking application.</p>
        </div>

        <div className="project-card">
          <h3>Portfolio Website</h3>
          <p>Personal portfolio built using React and Vite.</p>
        </div>

        <div className="project-card">
          <h3>EV BMS Charge Monitor</h3>
          <p>Battery monitoring and fire protection system.</p>
        </div>
      </section>

      {/* Contact */}
      <section className="section" id="contact">
        <h2>Contact Me</h2>

        <p>Email: yourmail@gmail.com</p>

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