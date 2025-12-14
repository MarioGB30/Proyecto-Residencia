import React from 'react';
import { Link } from 'react-router-dom';
import { 
  GraduationCap, 
  MapPin, 
  Phone, 
  Mail, 
  ExternalLink,
  Facebook,
  Twitter,
  Instagram
} from 'lucide-react';
import './FooterComponent.css';

const FooterComponent = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Main Footer Content */}
        <div className="footer-content">
          {/* Institution Info */}
          <div className="footer-section">
            <div className="footer-logo">
              <GraduationCap size={32} className="footer-logo-icon" />
              <div className="footer-logo-text">
                <h3>Desarrollo Académico</h3>
                <p>Programa Institucional de Tutorías (PIT)</p>
              </div>
            </div>
            <p className="footer-description">
              Sistema de gestión integral para el Programa Institucional de Tutorías (PIT) del Desarrollo Académico, que centraliza solicitudes y procesos académicos institucionales.
            </p>
            <div className="contact-info">
              <div className="contact-item">
                <MapPin size={16} />
                <span>Av. Universidad #123, Ciudad Universitaria</span>
              </div>
              <div className="contact-item">
                <Phone size={16} />
                <span>+52 (XXX) XXX-XXXX</span>
              </div>
              <div className="contact-item">
                <Mail size={16} />
                <span>comite.academico@institucion.edu</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h4>Enlaces Rápidos</h4>
            <div className="footer-links">
              <Link to="/alumnos" className="footer-link">
                <span>Gestión de Alumnos</span>
                <ExternalLink size={14} />
              </Link>
              <Link to="/solicitudes" className="footer-link">
                <span>Programa de Tutorías (PIT)</span>
                <ExternalLink size={14} />
              </Link>
              <Link to="/reuniones" className="footer-link">
                <span>Reuniones</span>
                <ExternalLink size={14} />
              </Link>
              <Link to="/lineamientos" className="footer-link">
                <span>Lineamientos</span>
                <ExternalLink size={14} />
              </Link>
            </div>
          </div>

          {/* Resources */}
          <div className="footer-section">
            <h4>Recursos</h4>
            <div className="footer-links">
              <a href="#" className="footer-link">
                <span>Manual de Usuario</span>
                <ExternalLink size={14} />
              </a>
              <a href="#" className="footer-link">
                <span>Reglamento Académico</span>
                <ExternalLink size={14} />
              </a>
              <a href="#" className="footer-link">
                <span>Formatos Oficiales</span>
                <ExternalLink size={14} />
              </a>
              <a href="#" className="footer-link">
                <span>Preguntas Frecuentes</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>

          {/* Social Media */}
          <div className="footer-section">
            <h4>Síguenos</h4>
            <p className="social-description">
              Mantente informado sobre las últimas actualizaciones y comunicados.
            </p>
            <div className="social-links">
              <a href="#" className="social-link" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="social-link" aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href="#" className="social-link" aria-label="Instagram">
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p className="copyright">
              © {currentYear} Desarrollo Académico - Comité Académico. Todos los derechos reservados.
            </p>
            <div className="footer-bottom-links">
              <a href="#" className="bottom-link">Política de Privacidad</a>
              <a href="#" className="bottom-link">Términos de Servicio</a>
              <a href="#" className="bottom-link">Aviso Legal</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterComponent;