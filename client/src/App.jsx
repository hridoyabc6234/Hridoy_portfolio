import { useEffect, useState } from "react";
import "./index.css";

const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const [projects, setProjects] = useState([]);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  useEffect(() => {
    fetch(`${API_URL}/projects`)
      .then((res) => res.json())
      .then((data) => setProjects(data))
      .catch((err) => console.error("Error fetching projects:", err));
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      alert(data.message || data.error);
      if (response.ok) setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      alert("Submission failed. Ensure backend server is running.");
    }
  };

  return (
    <div className="container">
      <nav className="navbar">
        <h2>Hridoy's Portfolio</h2>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <header className="hero">
        <h1>Hello, I am Abu Bokor Siddik (Hridoy)</h1>
        <p className="subtitle">CS Student | Web Developer | Problem Solver</p>
      </header>

      <section id="about" className="section">
        <h2>About Me</h2>
        <p>I am a computer science student passionate about building scalable and aesthetic web applications.</p>
      </section>

      <section id="projects" className="section">
        <h2>Projects</h2>
        <div className="projects-grid">
          {projects.map((p) => (
            <div className="project-card" key={p.id}>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <p className="tech-stack"><strong>Tech:</strong> {p.tech.join(", ")}</p>
              <div className="card-links">
                <a href={p.github} target="_blank" rel="noreferrer">GitHub</a>
                <a href={p.demo} target="_blank" rel="noreferrer" className="primary-link">Live Demo</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="section">
        <h2>Contact Me</h2>
        <form className="contact-form" onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Your name" value={formData.name} onChange={handleChange} required />
          <input type="email" name="email" placeholder="Your email" value={formData.email} onChange={handleChange} required />
          <textarea name="message" placeholder="Your message" rows="5" value={formData.message} onChange={handleChange} required />
          <button type="submit">Send Message</button>
        </form>
      </section>

      <footer className="footer">
        <div className="footer-links">
          <a href="mailto:hridoyabc62@gmail.com">Email Me</a>
          <a href="https://facebook.com/HridoyKhan" target="_blank" rel="noreferrer">Facebook</a>
        </div>
        <p className="copyright">© AbuBokorSiddik July 2026</p>
      </footer>
    </div>
  );
}

export default App;