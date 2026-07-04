import styles from "./Features.module.css";
import FeatureCard from "./FeatureCard";
export default function Features() {
  return (
    <section className={styles.features} id="features">
      <h2 className={styles.featuresHeading}>Explore Ajman</h2>

      <div className={styles.featuresGrid}>
        <FeatureCard
  title="Beaches"
  description="Ajman’s coastline stretches along the Arabian Gulf, offering calm beaches with soft golden sand and clear waters. Visitors can enjoy swimming, sunbathing, and peaceful seaside walks while watching the sunset over the horizon."
  icon="/Ajman_al_zorah_Beach1.jpg"
/>

<FeatureCard
  title="Restaurants"
  description="Ajman’s dining scene blends tradition and modernity — from fresh seafood served at Safi Restaurant to stylish cafés at The Grove. Whether you crave Emirati flavors or international cuisine, Ajman’s restaurants offer a warm and welcoming atmosphere."
  icon="/theGrove1.jpg"
/>

<FeatureCard
  title="Culture"
  description="Ajman’s heritage shines through its museum housed in an 18th‑century fort, traditional souks, and cultural festivals. Visitors can explore the emirate’s history, craftsmanship, and architecture that reflect the authentic spirit of the UAE."
  icon="/museum1.jpg"
/>

      </div>
    </section>
  );
}
