"use client";

import { useState } from "react";
import { Inter } from "next/font/google";
import {
  Briefcase,
  ChartColumn,
  ChevronRight,
  Eye,
  EyeOff,
  SquareCheck,
  Users,
} from "lucide-react";
import styles from "./login.module.css";

const inter = Inter({ subsets: ["latin"] });

const beneficios = [
  { Icono: Briefcase, titulo: "Gestión de procesos de selección", texto: "Organiza cada etapa de tu operación." },
  { Icono: Users, titulo: "Control de candidatos y campañas", texto: "Toda la información en un solo lugar." },
  { Icono: SquareCheck, titulo: "Seguimiento de ingresos y permanencia", texto: "Acompaña cada incorporación." },
  { Icono: ChartColumn, titulo: "Resultados y facturación", texto: "Consulta indicadores y avances del equipo." },
];

export default function LoginPage() {
  const [verClave, setVerClave] = useState(false);

  return (
    <main
      className={`${styles.pagina} ${inter.className}`}
            style={{ backgroundImage: "url('/login-fondo.jpg')" }}
    >
      <section className={styles.info}>
        <div className={styles.marca}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
           <img src="/talentum-logo.webp" alt="Talentum" />
        </div>
        <p className={styles.etiqueta}>CRM de reclutamiento y selección</p>
        <h1>
          Conectamos talento
          <br />
          con grandes oportunidades.
        </h1>
        <ul>
          {beneficios.map(({ Icono, titulo, texto }) => (
            <li key={titulo}>
              <span className={styles.icono}>
                <Icono size={22} strokeWidth={1.5} aria-hidden />
              </span>
              <div>
                <strong>{titulo}</strong>
                <p>{texto}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* TODO: conectar con la API */}
      <form className={styles.tarjeta} onSubmit={(e) => e.preventDefault()}>
        <h2>Bienvenido</h2>
        <p className={styles.sub}>Inicia sesión para continuar</p>

        <label htmlFor="usuario">Usuario</label>
        <input
          id="usuario"
          name="usuario"
          placeholder="Ingresa tu usuario"
          autoComplete="username"
          required
        />

        <label htmlFor="clave">Contraseña</label>
        <div className={styles.clave}>
          <input
            id="clave"
            name="clave"
            type={verClave ? "text" : "password"}
            placeholder="Ingresa tu contraseña"
            autoComplete="current-password"
            required
          />
          <button
            type="button"
            onClick={() => setVerClave(!verClave)}
            aria-label={verClave ? "Ocultar contraseña" : "Mostrar contraseña"}
          >
            {verClave ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        <button type="button" className={styles.olvido}>
          ¿Olvidaste tu contraseña?
        </button>
        <button type="submit" className={styles.ingresar}>
          Ingresar
          <ChevronRight size={20} aria-hidden />
        </button>
        <label className={styles.recordar}>
          <input type="checkbox" name="recordar" /> Recordarme
        </label>

        <div className={styles.ayuda}>
          <span>¿Necesitas ayuda para acceder?</span>
          <button type="button">Contacta al administrador</button>
        </div>
      </form>
    </main>
  );
}