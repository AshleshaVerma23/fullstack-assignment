import { useEffect, useState } from "react";
import api from "../api";
import "./Landing.css";

/* LAYOUT IMAGES (allowed & correct) */
import statsImg from "../assets/stats.png";
import aboutImg from "../assets/about.png";

export default function Landing() {
  const [projects, setProjects] = useState([]);
  const [clients, setClients] = useState([]);
  const [email, setEmail] = useState("");
  const [contact, setContact] = useState({
    name: "",
    email: "",
    mobile: "",
    city: ""
  });

  useEffect(() => {
    api.get("/projects").then(res => setProjects(res.data));
    api.get("/clients").then(res => setClients(res.data));
  }, []);

  const submitContact = async () => {
    await api.post("/contacts", contact);
    alert("Contact submitted");
    setContact({ name: "", email: "", mobile: "", city: "" });
  };

  const subscribe = async () => {
    await api.post("/subscribers", { email });
    alert("Subscribed");
    setEmail("");
  };

  return (
    <div className="landing">

      {/* HERO */}
      <section className="hero">
        <div className="hero-text">
          <h1>Consultation, Design & Marketing</h1>
          <p>We help you build better business experiences</p>
          <button>Get Started</button>
        </div>
      </section>

      {/* STATS */}
      <section className="stats">
        <div className="stats-text">
          <h2>Not Your Average Realtor</h2>
          <p>
            We combine experience, creativity, and data-driven
            strategies to deliver results.
          </p>
        </div>
        <img src={statsImg} className="stats-img" />
      </section>

      {/* WHY CHOOSE US */}
      <section className="why">
        <h2>Why Choose Us?</h2>
        <p className="section-desc">
          We focus on delivering value-driven solutions that help businesses grow.
        </p>
        <div className="cards">
          <div>
            <h3>Personalized</h3>
            <p>Every solution is customized for your unique business needs.</p>
          </div>
          <div>
            <h3>Design Driven</h3>
            <p>We create visually appealing and user-friendly designs.</p>
          </div>
          <div>
            <h3>Marketing Focused</h3>
            <p>Strategies that maximize reach, engagement, and ROI.</p>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about">
        <img src={aboutImg} />
        <div>
          <h2>About Us</h2>
          <p>
            We are a creative agency providing consultation, design,
            and marketing solutions tailored to modern businesses.
          </p>
        </div>
      </section>

      {/* PROJECTS (ONLY FROM BACKEND) */}
      <section className="projects">
        <h2>Our Projects</h2>
        <p className="section-desc">
          Explore some of the projects we have successfully delivered for our clients.
        </p>
        <div className="grid">
          {projects.map(p => (
            <div key={p._id} className="card">
              <img src={p.image} alt={p.name} />
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <button>Read More</button>
            </div>
          ))}
        </div>
      </section>

      {/* HAPPY CLIENTS (ONLY FROM BACKEND) */}
      <section className="clients">
        <h2>Happy Clients</h2>
        <p className="section-desc">
          Hear what our clients have to say about working with us.
        </p>
        <div className="grid">
          {clients.map(c => (
            <div key={c._id} className="card">
              <img src={c.image} alt={c.name} />
              <p>{c.description}</p>
              <h4>{c.name}</h4>
              <small>{c.designation}</small>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact">
        <h2>Contact Us</h2>
        <input
          placeholder="Name"
          value={contact.name}
          onChange={e => setContact({ ...contact, name: e.target.value })}
        />
        <input
          placeholder="Email"
          value={contact.email}
          onChange={e => setContact({ ...contact, email: e.target.value })}
        />
        <input
          placeholder="Mobile"
          value={contact.mobile}
          onChange={e => setContact({ ...contact, mobile: e.target.value })}
        />
        <input
          placeholder="City"
          value={contact.city}
          onChange={e => setContact({ ...contact, city: e.target.value })}
        />
        <button onClick={submitContact}>Submit</button>
      </section>

      {/* NEWSLETTER */}
      <section className="newsletter">
        <h2>Subscribe to Newsletter</h2>
        <input
          placeholder="Enter email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <button onClick={subscribe}>Subscribe</button>
      </section>

    </div>
  );
}
