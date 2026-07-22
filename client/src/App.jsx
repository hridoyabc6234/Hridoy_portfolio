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
        <h2>My Portfolio</h2>
        <div>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>
      <section className="hero">
        <h1>Hello, I am [Your Name]</h1>
        <p>CS Student | Web Developer | Problem Solver</p>
      </section>
      <section id="about">
        <h2>About Me</h2>
        <p>I am a computer science student passionate about building scalable web apps.</
p>
      </section>
      <section id="projects">
        <h2>Projects</h2>
        <div className="projects-grid">
          {projects.map((p) => (
            <div className="project-card" key={p.id}>
              <h3>{p.title}</h3>
                   <p>{p.description}</p>
              <p><strong>Tech:</strong> {p.tech.join(", ")}</p>
              <a href={p.github} target="_blank" rel="noreferrer">GitHub</a> | 
              <a href={p.demo} target="_blank" rel="noreferrer"> Live Demo</a>
            </div>
          ))}
        </div>
      </section>
      <section id="contact">
        <h2>Contact Me</h2>
        <form className="contact-form" onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Your name" value={formData.name} 
onChange={handleChange} required />
          <input type="email" name="email" placeholder="Your email" value={formData.email} 
onChange={handleChange} required />
          <textarea name="message" placeholder="Your message" rows="5" 
value={formData.message} onChange={handleChange} required />
          <button type="submit">Send Message</button>
        </form>
      </section>
    </div>
  );
}
export default App;