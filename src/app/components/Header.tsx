"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import "../styles/layout.css";

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="header">
      <nav>
        <ul>
          <li><Link href="/" className={pathname === "/" ? "active" : ""}>Início</Link></li>
          <li><Link href="/about" className={pathname === "/about" ? "active" : ""}>Sobre</Link></li>
          <li><Link href="/projects" className={pathname === "/projects" ? "active" : ""}>Projetos</Link></li>
          <li><Link href="/contact" className={pathname === "/contact" ? "active" : ""}>Contato</Link></li>
        </ul>
      </nav>
    </header>
  );
}