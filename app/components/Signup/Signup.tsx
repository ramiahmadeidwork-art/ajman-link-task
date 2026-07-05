"use client";

import { useState } from "react";
import styles from "./Signup.module.css";

export default function Signup() {
  // Input states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // UI states
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // Error states (real-time)
  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmError, setConfirmError] = useState("");

  // Password strength
  const [strength, setStrength] = useState("");

  // Validation functions
  const validateEmail = (email: string) => {
    const trimmed = email.trim().toLowerCase();
    if (!trimmed) return false;
    if (trimmed.length > 254) return false;
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return regex.test(trimmed);
  };

  const validateName = (name: string) => /^[A-Za-z ]{6,}$/.test(name);

  const validatePassword = (password: string) => {
    const regex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{12,}$/;
    return regex.test(password);
  };

  // Password strength meter
  const checkStrength = (value: string) => {
    if (value.length < 6) return "Weak";
    if (value.length < 10) return "Medium";
    return "Strong";
  };

  // Submit handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Final validation
    if (
      nameError ||
      emailError ||
      passwordError ||
      confirmError ||
      !name ||
      !email ||
      !password ||
      !confirmPassword
    ) {
      return;
    }

    setLoading(true);

    // Fake API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setLoading(false);
    setSubmitted(true);
  };

  // Form is valid only when all errors are empty
  const isFormValid =
    name &&
    email &&
    password &&
    confirmPassword &&
    !nameError &&
    !emailError &&
    !passwordError &&
    !confirmError;

  return (
    <section className={styles.signupSection} id="signup">
      <h2 className={styles.signupHeading}>Join AjmanLink</h2>

      {submitted ? (
        <p className={styles.signupSuccess}>
          Thank you! You’re now part of AjmanLink.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className={styles.signupForm}>
          {/* NAME */}
          <input
            type="text"
            placeholder="Your full name"
            value={name}
            onChange={(e) => {
              const value = e.target.value;
              setName(value);
              setNameError(
                validateName(value) ? "" : "Name must be at least 6 letters."
              );
            }}
            className={styles.signupInput}
          />
          {nameError && <p className={styles.signupErrors}>{nameError}</p>}

          {/* EMAIL */}
          <input
            type="email"
            placeholder="Your email address"
            value={email}
            onChange={(e) => {
              const value = e.target.value;
              setEmail(value);
              setEmailError(
                validateEmail(value) ? "" : "Invalid email format."
              );
            }}
            className={styles.signupInput}
          />
          {emailError && <p className={styles.signupErrors}>{emailError}</p>}

          {/* PASSWORD */}
          <div className={styles.passwordField}>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Create a password"
              value={password}
              onChange={(e) => {
                const value = e.target.value;
                setPassword(value);

                setPasswordError(
                  validatePassword(value)
                    ? ""
                    : "Password must be 12+ chars with uppercase, lowercase, number, and special character."
                );

                setStrength(checkStrength(value));
              }}
              className={styles.signupInput}
            />
            <span
              className={styles.toggleEye}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "🙈" : "👁️"}
            </span>
          </div>

          {/* Password strength meter */}
          {password && (
            <p
              className={
                strength === "Weak"
                  ? styles.weak
                  : strength === "Medium"
                  ? styles.medium
                  : styles.strong
              }
            >
              Strength: {strength}
            </p>
          )}

          {passwordError && (
            <p className={styles.signupErrors}>{passwordError}</p>
          )}

          {/* CONFIRM PASSWORD */}
          <div className={styles.passwordField}>
            <input
              type={showConfirm ? "text" : "password"}
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => {
                const value = e.target.value;
                setConfirmPassword(value);
                setConfirmError(
                  value === password ? "" : "Passwords do not match."
                );
              }}
              className={styles.signupInput}
            />
            <span
              className={styles.toggleEye}
              onClick={() => setShowConfirm(!showConfirm)}
            >
              {showConfirm ? "🙈" : "👁️"}
            </span>
          </div>
          {confirmError && (
            <p className={styles.signupErrors}>{confirmError}</p>
          )}

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            className={styles.signupButton}
            disabled={!isFormValid || loading}
          >
            {loading ? "Processing..." : "Sign Up"}
          </button>
        </form>
      )}
    </section>
  );
}
