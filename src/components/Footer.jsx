import React from 'react';
import { Code2, Globe, Briefcase, Camera } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div>
            <div className="footer-logo">علي <span className="text-gradient">الصيادي</span></div>
            <p className="footer-copy">
              &copy; {new Date().getFullYear()} جميع الحقوق محفوظة. صُنع بكل حب وشغف.
            </p>
          </div>

          <div className="footer-social">
            <a href="#" className="social-link"><Code2 size={24} /></a>
            <a href="#" className="social-link"><Briefcase size={24} /></a>
            <a href="#" className="social-link"><Globe size={24} /></a>
            <a href="#" className="social-link"><Camera size={24} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
