import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer id="footer" className={styles.footer}>
      <div className={styles.footerColumns}>
        <div className={styles.footerColumn}>
          <h3>AjmanLink</h3>
          <p>Connecting Ajman with the world.</p>
        </div>

        <div className={styles.footerColumn}>
          <h4>Navigation</h4>
          <ul>
            <li><a href="#hero">Home</a></li>
            <li><a href="#features">Features</a></li>
            <li><a href="#signup">Signup</a></li>
            <li><a href="#contact">Contact Us</a></li>
          </ul>
        </div>

        <div className={styles.footerColumn}>
          <h4>Legal</h4>
          <ul>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
          </ul>
        </div>

        <div className={styles.footerColumn}>
          <h4>Follow Us</h4>
          <ul>
            <li><a href="https://www.instagram.com/ajmanlink/
" target="_blank">Instagram</a></li>
            <li><a href="https://twitter.com/ajmanlink" target="_blank">Twitter</a></li>
            <li><a href="https://www.facebook.com/ajmanlink/" target="_blank">Facebook</a></li>
          </ul>
        </div>
      </div>

      <p className={styles.footerCopyright}>
        © 2026 AjmanLink. All rights reserved.
      </p>
    </footer>
  );
}
