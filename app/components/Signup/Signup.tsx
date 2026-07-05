"use client";

import { useState } from "react";
import styles from "./Signup.module.css";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  // ✅ Real-world email validation
  const validateEmail = (email: string) => {
    const trimmed = email.trim().toLowerCase();
    if (!trimmed) return false;
    if (trimmed.length > 254) return false;
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return regex.test(trimmed);
  };

  const validateName = (name: string) => /^[A-Za-z ]{6,}$/.test(name);

  const validatePassword = (password: string) => {
    // Minimum 12 chars, at least one uppercase, lowercase, number, and special char
    const regex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{12,}$/;
    return regex.test(password);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: string[] = [];

    if (!validateName(name)) {
      newErrors.push("Name must be at least 6 letters and contain only letters.");
    }

    if (!validateEmail(email)) {
      newErrors.push("Please enter a valid email address (e.g., john@example.com).");
    }

    if (!validatePassword(password)) {
      newErrors.push(
        "Password must be at least 12 characters, include uppercase, lowercase, numbers, and special characters."
      );
    }

    if (password !== confirmPassword) {
      newErrors.push("Passwords do not match.");
    }

    setErrors(newErrors);

    if (newErrors.length === 0) {
      setSubmitted(true);
    }
  };

  return (
    <section className={styles.signupSection} id="signup">
      <h2 className={styles.signupHeading}>Join AjmanLink</h2>

      {submitted ? (
        <p className={styles.signupSuccess}>
          Thank you! You’re now part of AjmanLink.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className={styles.signupForm}>
          <input
            type="text"
            placeholder="Your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={styles.signupInput}
          />

          <input
            type="email"
            placeholder="Your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={styles.signupInput}
          />

          <div className={styles.passwordField}>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={styles.signupInput}
            />
            <span
              className={styles.toggleEye}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "🙈" : "👁️"}
            </span>
          </div>

          <div className={styles.passwordField}>
            <input
              type={showConfirm ? "text" : "password"}
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={styles.signupInput}
            />
            <span
              className={styles.toggleEye}
              onClick={() => setShowConfirm(!showConfirm)}
            >
              {showConfirm ? "🙈" : "👁️"}
            </span>
          </div>

          {errors.length > 0 && (
            <ul className={styles.signupErrors}>
              {errors.map((err, index) => (
                <li key={index}>{err}</li>
              ))}
            </ul>
          )}

          <button type="submit" className={styles.signupButton}>
            Sign Up
          </button>
        </form>
      )}
    </section>
  );
}
