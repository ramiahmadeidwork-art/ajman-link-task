import styles from "./Features.module.css";

export default function Features() {
  return (
    <section className={styles.features} id="features">
      <h2 className={styles.featuresHeading}>Explore Ajman</h2>

      <div className={styles.featuresGrid}>
        {/* Beaches */}
        <div className={styles.featureCard}>
          <img
            src="/Ajman_al_zorah_Beach1.jpg"
            alt="Ajman Beach"
            className={styles.featureImage}
          />
          <h3 className={styles.featureTitle}>Beaches</h3>
          <p className={styles.featureText}>
            Ajman’s coastline offers calm beaches, soft sand, and beautiful seaside views.
            Popular spots include Ajman Corniche Beach and Al Zorah Beach, perfect for families
            and evening walks.
          </p>
        </div>

        {/* Restaurants */}
        <div className={styles.featureCard}>
          <img
            src="/theGrove1.jpg"
            alt="Ajman Restaurants"
            className={styles.featureImage}
          />
          <h3 className={styles.featureTitle}>Restaurants</h3>
          <p className={styles.featureText}>
            From fresh seafood at Safi Restaurant to modern cafés at The Grove, Ajman offers
            a mix of traditional flavors and international dining experiences for every taste.
          </p>
        </div>

        {/* Culture */}
        <div className={styles.featureCard}>
          <img
            src="/museum1.jpg"
            alt="Ajman Museum"
            className={styles.featureImage}
          />
          <h3 className={styles.featureTitle}>Culture</h3>
          <p className={styles.featureText}>
            Discover Ajman’s heritage through its museum, historical fort, Al Murabba Watchtower,
            and traditional markets like Souq Saleh — a window into the emirate’s past.
          </p>
        </div>
      </div>
    </section>
  );
}
