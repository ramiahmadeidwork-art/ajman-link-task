"use client";

import { useState } from "react";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>AjmanLink</div>

      <div
        className={styles.menuIcon}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </div>

      <ul
        className={`${styles.navLinks} ${menuOpen ? styles.active : ""}`}
      >
        <li><a href="#hero">Home</a></li>
        <li><a href="#features">Explore</a></li>
        <li><a href="#signup">Join Us</a></li>
        <li><a href="#contact">Contact Us</a></li>
      </ul>
    </nav>
  );
}
