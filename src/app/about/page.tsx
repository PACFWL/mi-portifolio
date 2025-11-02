import styles from "./AboutPage.module.css";
import Image from "next/image";


export default function AboutPage() {
  return (
    <main className={styles.aboutContainer}>
      <article className={styles.page}>
      
        <section className={styles.hero}>
          <figure>
            <Image
              className={styles.profile}
              src="/foto3.jpeg"
              alt="Foto de perfil de Pablo"
              width={150}
              height={150}
              priority
            />
            <figcaption>Foto de perfil de A</figcaption>
          </figure>

          <h1>👨‍💻 Sobre Mim</h1>
          <p>
            Sou <strong>Pablo</strong>, desenvolvedor{" "}
            <strong>Full Stack</strong> apaixonado por tecnologia, design e
            inovação. Meu foco é criar aplicações modernas, intuitivas e de alta
            performance, sempre com atenção aos detalhes.
          </p>
        </section>

      
        <section className={styles.skillsSection}>
          <div className={styles.skillsBox}>
            <h2>🧠 Habilidades Técnicas</h2>
            <dl>
              <dt>Frontend:</dt>
              <dd>React, Next.js, React Native, HTML5, CSS3, TypeScript</dd>

              <dt>Backend:</dt>
              <dd>Java (Spring Boot), Node.js, REST APIs, JWT Authentication</dd>

              <dt>Banco de Dados:</dt>
              <dd>MongoDB, PostgreSQL, MySQL</dd>

              <dt>Ferramentas e Outros:</dt>
              <dd>Git, Docker, Figma, Postman, VS Code</dd>
            </dl>
          </div>

          <div className={styles.goalsBox}>
            <h2>🎯 Objetivos</h2>
            <p>
              Busco constantemente aprimorar minhas habilidades e contribuir em
              projetos que impactem positivamente pessoas e empresas. Acredito
              que a tecnologia é uma ferramenta poderosa para transformar ideias
              em soluções reais.
            </p>
          </div>
        </section>

      </article>
    </main>
  );
}