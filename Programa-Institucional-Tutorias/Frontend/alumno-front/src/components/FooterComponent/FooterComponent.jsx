import React from 'react';
import './FooterComponent.css';
import {
  FaGraduationCap,
  FaUserGraduate,
  FaChalkboardTeacher,
  FaBookReader,
  FaHandsHelping,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaArrowUp,
  FaUniversity,
  FaCalendarAlt,
  FaClipboardList,
} from 'react-icons/fa';

const FooterComponent = () => {
  // Function to scroll to top
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <>
      <footer className="footer">
        <div className="container">
          {/* Top section with columns */}
          <div className="footer-columns">
            {/* About Section */}
            <div className="footer-col footer-about">
              <div className="logo">
                <h2>P I T<span>.</span></h2>
              </div>
              <p>
                Sistema de Gestión del Programa Institucional de Tutorías. Plataforma integral para la administración, 
                seguimiento y evaluación de actividades tutoriales, fortaleciendo el acompañamiento académico y 
                desarrollo integral de nuestros estudiantes.
              </p>

              <div className="pit-features">
                <div className="feature-badge">
                  <FaGraduationCap />
                  <span>Excelencia Académica</span>
                </div>
                <div className="feature-badge">
                  <FaHandsHelping />
                  <span>Acompañamiento Integral</span>
                </div>
              </div>
            </div>

            {/* Quick Links Section */}
            <div className="footer-col footer-links">
              <h3 className="footer-title">Accesos Rápidos</h3>
              <ul className="footer-list">
                <li><a href="/"><i className="bx bx-home-alt"></i> Inicio</a></li>
                <li><a href="/Alumnos"><i className="bx bx-user"></i> Gestión de Alumnos</a></li>
                <li><a href="/Maestros/tutores"><i className="bx bx-group"></i> Tutores</a></li>
                <li><a href="/Actividades"><i className="bx bx-calendar-event"></i> Actividades</a></li>
                <li><a href="/Materias"><i className="bx bx-book"></i> Materias</a></li>
              </ul>
            </div>

            {/* Program Features */}
            <div className="footer-col footer-categories">
              <h3 className="footer-title">Servicios del Programa</h3>
              <ul className="footer-list">
                <li>
                  <FaUserGraduate className="service-icon" />
                  <span>Tutoría Individual</span>
                </li>
                <li>
                  <FaChalkboardTeacher className="service-icon" />
                  <span>Tutoría Grupal</span>
                </li>
                <li>
                  <FaBookReader className="service-icon" />
                  <span>Asesoría Académica</span>
                </li>
                <li>
                  <FaCalendarAlt className="service-icon" />
                  <span>Seguimiento Continuo</span>
                </li>
                <li>
                  <FaClipboardList className="service-icon" />
                  <span>Reportes y Evaluación</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Info Section */}
          <div className="footer-contact-section">
             <h3 className="footer-title">
               <FaUniversity style={{ marginRight: '8px', verticalAlign: 'middle' }} />
               Información de Contacto
             </h3>
             <ul className="contact-list">
               <li className="contact-item">
                 <FaMapMarkerAlt className="contact-icon" />
                 <span>Universidad Tecnológica - Chilpancingo, Guerrero</span>
               </li>
               <li className="contact-item">
                 <FaPhoneAlt className="contact-icon" />
                 <span>Coordinación de Tutorías: +52 745 100 0475</span>
               </li>
               <li className="contact-item">
                 <FaEnvelope className="contact-icon" />
                 <span>tutorias@ut.edu.mx | bibianom61@gmail.com</span>
               </li>
             </ul>
          </div>

          {/* Bottom Section */}
          <div className="footer-bottom">
            <div className="copyright">
              © 2025 Programa Institucional de Tutorías. Desarrollado por Mario Manuel Gutierrez Bibiano.
            </div>
            <div className="footer-bottom-links">
              <a href="#">Reglamento de Tutorías</a>
              <a href="#">Manual de Usuario</a>
              <a href="#">Soporte Técnico</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      <a href="#" onClick={scrollToTop} className="back-to-top" aria-label="Back to top">
        <FaArrowUp />
      </a>
    </>
  );
};
 export default FooterComponent;


{/* 
import React from 'react';
import '../FooterComponent.css'; // Asegúrate de crear y usar un archivo CSS para el pie de página
import { FaFacebook, FaTwitter, FaInstagram, FaSnapchat } from "react-icons/fa";

const FooterComponent = () => {
    return (
        <div className="footer-basic">
            <footer>
                <div className="social">
                    <a href="#"><FaInstagram size={24} /></a>
                    <a href="#"><FaSnapchat size={24} /></a>
                    <a href="#"><FaTwitter size={24} /></a>
                    <a href="#"><FaFacebook size={24} /></a>
                </div>
                <ul className="list-inline">
                    <li className="list-inline-item"><a href="#">Home</a></li>
                    <li className="list-inline-item"><a href="#">Services</a></li>
                    <li className="list-inline-item"><a href="#">About</a></li>
                    <li className="list-inline-item"><a href="#">Privacy Policy</a></li>
                </ul>
                <p className="copyright">Company Name © 2018</p>
            </footer>
        </div>
    );
};

export default FooterComponent;

*/}