import Image from "next/image";
import Link from "next/link";
import styles from "./HomePage.module.css";

export default function Home() {
  return (
    <main className={styles.homePage}>
     
      <section className={styles.hero}>
        <figure>
          <Image
            className={styles.profile}
            src="/foto3.jpeg"
            alt="Foto de perfil de B"
            width={160}
            height={160}
            priority
          />
          <figcaption>Foto de perfil de B</figcaption>
        </figure>

        <h1>
          Olá, eu sou <span className={styles.highlight}>B</span> 👋
        </h1>
        <p>
          Desenvolvedor Full Stack apaixonado por criar experiências digitais
          incríveis.
        </p>
      </section>

  
      <section className={styles.section} aria-labelledby="projects-title">
        <h2 id="projects-title">🚀 Projetos em Destaque</h2>
        <ul className={styles.projects}>
          <li>
            <article>
              <strong>Agendify</strong> — App de agendamento com React Native + Spring Boot
            </article>
          </li>
          <li>
            <article>
              <strong>MusicAPI</strong> — API para gerenciamento de músicas com MongoDB
            </article>
          </li>
          <li>
            <article>
              <strong>Portfólio</strong> — Este site 😉
            </article>
          </li>
        </ul>
      </section>

     
      <section className={styles.contactSection}>
        <h2>📬 Vamos conversar?</h2>
        <p>Você pode entrar em contato comigo diretamente pela página abaixo:</p>
        <Link href="/contact" className={styles.contactButton}>
          Ir para Contato
        </Link>
      </section>
    </main>
  );
}