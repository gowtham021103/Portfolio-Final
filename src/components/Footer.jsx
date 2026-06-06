import React from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer section glass">
      <div className="container">
        <div className="footer-content">
          <div className="footer-logo">
            <span className="text-gradient font-bold text-xl">&lt;Gowtham /&gt;</span>
          </div>
          
          <p className="footer-text text-secondary mt-4 mb-4">
            Building digital experiences with passion and precision.
          </p>
          
          <div className="footer-socials flex gap-4 justify-center">
            <a href="https://github.com/gowtham021103" target="_blank" rel="noreferrer" className="social-icon">
              <FaGithub size={20} />
            </a>
            <a href="https://linkedin.com/in/gowtham-kannan" target="_blank" rel="noreferrer" className="social-icon">
              <FaLinkedin size={20} />
            </a>
          </div>
          
          <div className="footer-bottom mt-8 text-secondary text-sm">
            <p>&copy; {new Date().getFullYear()} Gowtham Kannan. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
