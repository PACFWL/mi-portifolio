export default function Footer() {
  return (
    <footer role="contentinfo" style={{ textAlign: "center", padding: "1rem 0", borderTop: "1px solid #333" }}>
      <p>© {new Date().getFullYear()} Pablo-Portifólio — Todos os direitos reservados.</p>
    </footer>
  );
}