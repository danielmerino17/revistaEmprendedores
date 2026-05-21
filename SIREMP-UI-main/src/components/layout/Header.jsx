import React from "react";
import escudos from "../../assets/escudos.png";

export default function Header() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <div className="site-header__left">
          <div className="site-header__escudos" aria-hidden="true">
            <img src={escudos} alt="" />
          </div>

          <div className="site-header__divider" aria-hidden="true" />

          <div className="site-header__titles">
            <h1>Revista Emprendedores UNAM</h1>
            <p>Facultad de Contaduría y Administración</p>
          </div>
        </div>

        <div className="site-header__right">
          <span>Portal editorial</span>
          <span>Difusión académica y profesional</span>
        </div>
      </div>
    </header>
  );
}