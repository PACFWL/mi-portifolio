import FormSection from "../components/FormSection";

export default function ContactPage() {
  return (
    <section
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "90vh",
        padding: "2rem",
        textAlign: "center",
      }}
    >
      <h1 style={{ fontSize: "2rem", marginBottom: "1rem" }}>
        Entre em Contato 💬
      </h1>
      <p
        style={{
          marginBottom: "2rem",
          maxWidth: "600px",
          color: "#ccc",
          lineHeight: 1.5,
        }}
      >
        Fico feliz em ouvir você! Envie uma mensagem pelo formulário abaixo.
      </p>

      <FormSection />
    </section>
  );
}