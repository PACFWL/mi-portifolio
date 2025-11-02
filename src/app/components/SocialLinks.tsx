import styles from "../styles/socialLinks.module.css";

export default function SocialLinks() {
  return (
    <div className={styles.social}>
      <a
        href="https://github.com/pablo-dev"
        target="_blank"
        rel="noopener noreferrer"
      >
        GitHub
      </a>
      <a
        href="https://www.linkedin.com/in/pablo-dev/"
        target="_blank"
        rel="noopener noreferrer"
      >
        LinkedIn
      </a>
      <a
        href="mailto:seuemail@exemplo.com"
        target="_blank"
        rel="noopener noreferrer"
      >
        E-mail
      </a>
    </div>
  );
}
