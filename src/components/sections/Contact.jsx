import { useState } from "react";
import emailjs from "@emailjs/browser";
import "./Contact.css";

const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";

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
    <section className="contact" id="contact" data-silk="#5a1426">
      <div className="container contact-inner">
        <div className="contact-text">
          <span className="section-label" data-s3d="rise">Get in touch</span>
          <h2 className="section-title" data-s3d="rise" data-s3d-delay="0.08">Let's create together</h2>
          <p data-s3d="rise" data-s3d-delay="0.16">Interested in a collaboration or brand partnership? I'd love to hear from you.</p>
          <a className="contact-mail" href="mailto:roshnifuture@gmail.com" data-s3d="rise" data-s3d-delay="0.22">roshnifuture@gmail.com</a>
          <a href="/media-kit.pdf" className="btn-ghost media-kit-btn" download data-s3d="rise" data-s3d-delay="0.28">Download media kit ↓</a>
        </div>

        <div className="contact-form-wrap gold-frame" data-s3d="right">
          <div className="contact-form-inner">
            {sent ? (
              <div className="contact-success" role="status">
                <p>Thanks! I'll get back to you soon.</p>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <label>
                  <span>Your name</span>
                  <input name="name" autoComplete="name" value={form.name} onChange={handleChange} required />
                </label>
                <label>
                  <span>Email address</span>
                  <input name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} required />
                </label>
                <label>
                  <span>Tell me about your project</span>
                  <textarea name="message" rows={5} value={form.message} onChange={handleChange} required />
                </label>
                {error && <p className="contact-error" role="alert">{error}</p>}
                <button type="submit" className="btn-gold" disabled={sending}>
                  {sending ? "Sending..." : "Send message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
