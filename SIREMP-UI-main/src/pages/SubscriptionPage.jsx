import React from "react";
import {
  User,
  Mail,
  Building2,
  BookOpen,
  Shield,
  CheckCircle2,
  Star,
  ChevronDown,
} from "lucide-react";

export default function SubscriptionPage() {
  return (
    <main className="subscription-page">
      <div className="subscription-container">
        <section className="subscription-shell">
          <section className="subscription-hero">
            <span className="subscription-badge">CONTENIDO EXCLUSIVO</span>
            <h1>Únete a nuestra comunidad</h1>
            <p>
              Acceda a investigaciones profundas, podcasts premium y análisis de
              mercado exclusivos para nuestra red de académicos y empresarios.
            </p>
          </section>

          <section className="subscription-main two-columns-only">
            <div className="subscription-grid">
              <article className="benefits-card integrated-card">
                <div className="benefits-header">
                  <Star size={22} strokeWidth={2.2} />
                  <h2>Beneficios de suscriptor</h2>
                </div>

                <div className="benefit-item">
                  <CheckCircle2 size={26} />
                  <div>
                    <h3>Hemeroteca Completa</h3>
                    <p>
                      Acceso ilimitado a todos los números anteriores desde
                      1995.
                    </p>
                  </div>
                </div>

                <div className="benefit-item">
                  <CheckCircle2 size={26} />
                  <div>
                    <h3>Webinars Exclusivos</h3>
                    <p>
                      Sesiones en vivo con autores y expertos de la FCA-UNAM.
                    </p>
                  </div>
                </div>

                <div className="benefit-item">
                  <CheckCircle2 size={26} />
                  <div>
                    <h3>Reportes de Tendencia</h3>
                    <p>
                      Boletín mensual con análisis de datos económicos de
                      México.
                    </p>
                  </div>
                </div>

                <div className="benefit-item">
                  <CheckCircle2 size={26} />
                  <div>
                    <h3>Networking Premium</h3>
                    <p>
                      Invitaciones a foros presenciales y digitales de
                      emprendimiento.
                    </p>
                  </div>
                </div>
              </article>

              <article className="register-card integrated-card">
                <div className="register-card-deco"></div>

                <form className="register-form">
                  <div className="form-group">
                    <label>
                      <User size={16} />
                      <span>NOMBRE COMPLETO</span>
                    </label>
                    <input type="text" placeholder="Ej. Juan Pérez García" />
                  </div>

                  <div className="form-group">
                    <label>
                      <Mail size={16} />
                      <span>CORREO ELECTRÓNICO</span>
                    </label>
                    <input type="email" placeholder="usuario@dominio.com" />
                  </div>

                  <div className="form-group">
                    <label>
                      <Building2 size={16} />
                      <span>INSTITUCIÓN O EMPRESA</span>
                    </label>
                    <input type="text" placeholder="UNAM, FCA, Empresa S.A." />
                  </div>

                  <div className="form-group">
                    <label>
                      <BookOpen size={16} />
                      <span>ÁREA DE INTERÉS PRINCIPAL</span>
                    </label>

                    <div className="custom-select">
                      <select defaultValue="">
                        <option value="" disabled>
                          Selecciona una opción
                        </option>
                        <option>Emprendimiento</option>
                        <option>Finanzas y contabilidad</option>
                        <option>Marketing</option>
                        <option>Tecnología y competitividad</option>
                        <option>Talento humano</option>
                        <option>Negocios internacionales</option>
                      </select>
                      <ChevronDown size={18} />
                    </div>
                  </div>

                  <label className="checkbox-row">
                    <input type="checkbox" />
                    <span className="checkbox-custom"></span>
                    <span className="checkbox-text">
                      DESEO RECIBIR EL BOLETÍN INFORMATIVO MENSUAL CON LAS
                      NOTICIAS MÁS RELEVANTES DEL SECTOR.
                    </span>
                  </label>

                  <button type="submit" className="register-btn">
                    COMPLETAR REGISTRO
                    <span className="register-btn-arrow">→</span>
                  </button>
                </form>
              </article>
            </div>
          </section>
        </section>
      </div>
    </main>
  );
}