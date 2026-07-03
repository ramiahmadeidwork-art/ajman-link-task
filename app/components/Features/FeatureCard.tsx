import Image from "next/image";

// Define the shape of props using an interface
interface FeatureCardProps {
  title: string;
  description: string;
  icon: string;
}

// Use the interface to type the props
export default function FeatureCard({ title, description, icon }: FeatureCardProps) {
  return (
    <div className="feature-card">
      <Image src={icon} alt={title} width={60} height={60} className="feature-icon" />
      <h3 className="feature-title">{title}</h3>
      <p className="feature-description">{description}</p>
    </div>
  );
}
