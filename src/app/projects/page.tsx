import styles from "./ProjectsPage.module.css";
import ProjectCard from "../components/ProjectCard";

export default function ProjectsPage() {
  return (
    <main className={styles.projectsPage}>
    
      <section className={styles.header}>
        <h1>🚀 Meus Projetos</h1>
        <p>
          Aqui estão alguns dos projetos que desenvolvi, demonstrando minhas habilidades
          com diferentes tecnologias e stacks.
        </p>
      </section>


      <ul className={styles.projectsList}>
        <li>
          <ProjectCard
            title="Agendify 📅"
            subtitle="App de agendamento com React Native + Spring Boot e autenticação JWT."
            description="Sistema completo de agendamento de eventos desenvolvido com React Native no frontend e Spring Boot no backend. Possui autenticação JWT, gerenciamento de usuários e resolução de conflitos de eventos."
            link="https://github.com/PACFWL/app_agendify"
          />
        </li>

        <li>
          <ProjectCard
            title="MusicAPI 🎵"
            subtitle="App de agendamento com React Native + Spring Boot e autenticação JWT."
            description="API REST desenvolvida em Spring Boot com MongoDB para o gerenciamento de músicas, artistas e álbuns. Inclui autenticação JWT e CRUD completo."
            link="https://github.com/pablo-dev/agendify"
          />
        </li>

        <li>
          <ProjectCard
            title="Portfólio 💼"
            subtitle="App de agendamento com React Native + Spring Boot e autenticação JWT."
            description="Este site pessoal desenvolvido com Next.js e React, utilizando CSS modular e componentes reutilizáveis. Totalmente responsivo e otimizado."
            link="https://github.com/pablo-dev/agendify"
          />
        </li>
      </ul>
    </main>
  );
}