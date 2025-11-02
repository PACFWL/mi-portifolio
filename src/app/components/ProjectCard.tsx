import Link from "next/link";
import styles from "../styles/projectCard.module.css";

interface ProjectCardProps {
  title: string;
  subtitle: string;
  description: string;
  link: string;
}

export default function ProjectCard({ title, subtitle, description, link }: ProjectCardProps) {
  return (
    <article className={styles.card}>
      <h3 className={styles.title}>{title}</h3>
      <h4 className={styles.subtitle}>{subtitle}</h4>
      <p className={styles.description}>{description}</p>
      <Link href={link} target="_blank" className={styles.link}>
        🔗 Ver no GitHub
      </Link>
    </article>
  );
}