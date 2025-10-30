import React from "react";
import { Link } from "react-router-dom";

const Headerinicioregistro = () => {
  return (
    <header className="header-container">
      {/* Logo y nombre de la empresa */}
      <div className="logo">
        <img
          src="/LOGO.png" // logo
          alt="Double P Logo"
          className="logo-img"
        />
        <span className="site-name">Double_P</span>
      </div>

      {/* Botones de navegación */}
      <div className="icons">
        <Link to="/Home">
          <button className="icon-btn">
            <svg 
              width="16" 
              height="16" 
              viewBox="0 0 24 24" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path 
                d="M15 18L9 12L15 6" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
            Volver
          </button>
        </Link>
      </div>
    </header>
  );
};

export default Headerinicioregistro;
