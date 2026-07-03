import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section
      className={styles.hero}
      style={{
        backgroundImage: "url('/Ajman-Corniche1.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className={styles.heroContent}>
        <h1 className={styles.heroTitle}>Welcome to AjmanLink</h1>
        <p className={styles.heroSubtitle}>
          Discover the beauty, culture, and experiences of Ajman.
        </p>

        <a href="#features" className={styles.heroButton}>
          Get Started
        </a>
      </div>
    </section>
  );
}
