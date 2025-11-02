"use client";
import { motion } from "framer-motion";
import { useState } from "react";

export default function FormSection() {
  const [message, setMessage] = useState("");

  return (
    <motion.form
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1.2rem",
        maxWidth: "400px",
        width: "100%",
      }}
    >
      <label style={{ textAlign: "left", fontWeight: "bold" }}>
        Nome:
        <input
          type="text"
          name="name"
          required
          placeholder="Seu nome"
          style={{
            width: "100%",
            padding: "0.75rem",
            marginTop: "0.5rem",
            borderRadius: "0.5rem",
            border: "1px solid #ccc",
            backgroundColor: "#111",
            color: "#fff",
          }}
        />
      </label>

      <label style={{ textAlign: "left", fontWeight: "bold" }}>
        Email:
        <input
          type="email"
          name="email"
          required
          placeholder="seu@email.com"
          style={{
            width: "100%",
            padding: "0.75rem",
            marginTop: "0.5rem",
            borderRadius: "0.5rem",
            border: "1px solid #ccc",
            backgroundColor: "#111",
            color: "#fff",
          }}
        />
      </label>

      <label style={{ textAlign: "left", fontWeight: "bold" }}>
        Mensagem:
        <textarea
          name="message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Digite sua mensagem..."
          style={{
            width: "100%",
            padding: "0.75rem",
            marginTop: "0.5rem",
            borderRadius: "0.5rem",
            border: "1px solid #ccc",
            backgroundColor: "#111",
            color: "#fff",
            resize: "none",
          }}
        />
      </label>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.98 }}
        type="submit"
        style={{
          background: "#0070f3",
          color: "white",
          padding: "0.9em 1em",
          borderRadius: "0.5rem",
          border: "none",
          fontWeight: "bold",
          cursor: "pointer",
          fontSize: "1rem",
          marginTop: "0.5rem",
        }}
      >
        Enviar
      </motion.button>
    </motion.form>
  );
}