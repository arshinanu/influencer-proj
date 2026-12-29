import { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import "./Contact.css";

const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";

const ease = [0.22, 1, 0.36, 1];
const vp = { once: true, amount: 0.2 };

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setError("");

    emailjs
      .send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        { from_name: form.name, from_email: form.email, message: form.message },
        EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        setSent(true);
        setSending(false);
      })
      .catch(() => {
        setError("Something went wrong. Please try again.");
        setSending(false);
      });
  };

  return (
    <section className="band band--white contact" id="contact">
      <div className="container">
        <motion.div
          className="contact-panel"
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.8, ease }}
        >
          <div className="contact-text">
            <p className="contact-kicker">Get in touch</p>
            <h2 className="contact-title">Let's Create Together</h2>
            <p className="contact-lead">
              Interested in a collaboration or brand partnership? I'd love to hear from you.
            </p>
            <a className="contact-mail" href="mailto:roshnifuture@gmail.com">roshnifuture@gmail.com</a>
            <div>
              <a href="/media-kit.pdf" className="btn btn--outline-light" download>Download Media Kit</a>
            </div>
          </div>

          <div className="contact-form-wrap">
            {sent ? (
              <motion.div
                className="contact-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease }}
              >
                <p>✦ Thanks! I'll get back to you soon.</p>
              </motion.div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <input name="name" placeholder="Your name" value={form.name} onChange={handleChange} required />
                <input name="email" type="email" placeholder="Email address" value={form.email} onChange={handleChange} required />
                <textarea name="message" placeholder="Tell me about your project..." rows={5} value={form.message} onChange={handleChange} required />
                {error && <p className="contact-error" role="alert">{error}</p>}
                <button type="submit" className="btn btn--light" disabled={sending}>
                  {sending ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
