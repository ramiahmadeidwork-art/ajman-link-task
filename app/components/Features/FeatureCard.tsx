import Image from "next/image";
import styles from "./Features.module.css";

interface FeatureCardProps {
  title: string;
  description: string;
  icon: string;
}

export default function FeatureCard({ title, description, icon }: FeatureCardProps) {
  return (
    <div className={styles.featureCard}>
      <Image
        src={icon}
        alt={title}
        width={400}
        height={250}
        className={styles.featureImage}
      />
      <h3 className={styles.featureTitle}>{title}</h3>
      <p className={styles.featureText}>{description}</p>
    </div>
  );
}
