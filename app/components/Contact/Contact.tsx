"use client";

import { useState } from "react";
import styles from "./Contact.module.css";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const validateEmail = (email: string) => {
    const trimmed = email.trim().toLowerCase();
    if (!trimmed || trimmed.length > 254) return false;
    const regex =
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return regex.test(trimmed);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: string[] = [];

    if (name.trim().length < 3) {
      newErrors.push("Name must be at least 3 characters.");
    }

    if (!validateEmail(email)) {
      newErrors.push("Please enter a valid email address.");
    }

    if (message.trim().length < 10) {
      newErrors.push("Message must be at least 10 characters long.");
    }

    setErrors(newErrors);

    if (newErrors.length === 0) {
      setSubmitted(true);
    }
  };

  return (
    <section className={styles.contactSection} id="contact">
      <h2 className={styles.contactHeading}>Contact Us</h2>

      {submitted ? (
        <p className={styles.contactSuccess}>
          Thank you for reaching out! We’ll get back to you soon.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className={styles.contactForm}>
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={styles.contactInput}
          />

          <input
            type="email"
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={styles.contactInput}
          />

          <textarea
            placeholder="Your message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className={styles.contactTextarea}
          />

          {errors.length > 0 && (
            <ul className={styles.contactErrors}>
              {errors.map((err, index) => (
                <li key={index}>{err}</li>
              ))}
            </ul>
          )}

          <button type="submit" className={styles.contactButton}>
            Send Message
          </button>
        </form>
      )}
    </section>
  );
}
