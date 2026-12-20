import { useState } from "react";
import { Mail, MapPin, Phone, Send, Github, Linkedin, Code2 } from "lucide-react";
import toast from "react-hot-toast";
import { profile } from "../data";
import { sendContactMessage } from "../api/contactApi";
import SectionHeading from "./SectionHeading";

const initialForm = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);

  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  async function handleSubmit(event) {
    event.preventDefault();
    if (form.name.trim().length < 2) return toast.error("Please enter your name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return toast.error("Enter a valid email address.");
    if (form.message.trim().length < 10) return toast.error("Message must contain at least 10 characters.");

    try {
      setLoading(true);
      const result = await sendContactMessage(form);
      toast.success(result.message || "Message sent successfully!");
      setForm(initialForm);
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not send your message. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <SectionHeading eyebrow="GET IN TOUCH" title="Let's build something great." description="Have an opportunity, project idea, or just want to connect? Send me a message." />
        <div className="contact-grid">
          <div className="contact-info panel">
            <h3>Contact information</h3>
            <p className="muted">I'm open to discussing software development, data, and AI opportunities.</p>
            <a className="contact-detail" href={`mailto:${profile.email}`}><span><Mail size={18}/></span><div><small>Email</small><strong>{profile.email}</strong></div></a>
            <a className="contact-detail" href={`tel:${profile.phone}`}><span><Phone size={18}/></span><div><small>Phone</small><strong>{profile.phone}</strong></div></a>
            <div className="contact-detail"><span><MapPin size={18}/></span><div><small>Location</small><strong>{profile.location}</strong></div></div>
            <div className="social-row">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
              <a href={profile.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode"><Code2 /></a>
            </div>
          </div>

          <form className="contact-form panel" onSubmit={handleSubmit}>
            <div className="form-row">
              <label>Your name<input name="name" value={form.name} onChange={update} placeholder="Enter your name" required minLength="2" maxLength="80" /></label>
              <label>Email address<input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" required /></label>
            </div>
            <label>Subject<input name="subject" value={form.subject} onChange={update} placeholder="What would you like to discuss?" maxLength="120" /></label>
            <label>Message<textarea name="message" value={form.message} onChange={update} placeholder="Write your message..." rows="5" required minLength="10" maxLength="2000" /></label>
            <button className="button button-primary submit-button" type="submit" disabled={loading}>
              {loading ? "Sending..." : "Send message"} <Send size={16}/>
            </button>
            <p className="form-note">Your message is submitted securely to the portfolio backend and stored in its database.</p>
          </form>
        </div>
      </div>
    </section>
  );
}
