import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import avatar from '../assets/avatar.png';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-grid">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="hero-badge"
            >
              متاح للعمل الحر والمشاريع الجديدة
            </motion.span>
            
            <h1 className="hero-title">
              أصنع <span className="text-gradient text-glow">المستقبل</span> <br />
              بلمسات رقمية
            </h1>
            
            <p className="hero-desc">
              أنا علي الصيادي، مهندس واجهات وتجارب رقمية. أحول الأفكار المعقدة إلى تطبيقات ويب بسيطة، جميلة، وفعالة.
            </p>

            <div className="hero-actions">
              <Link to="/projects" className="btn-premium">
                استكشف أعمالي
              </Link>
              <Link to="/contact" className="btn-outline">
                تواصل معي
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="hero-image-wrapper"
          >
            <div className="hero-glow"></div>
            <div className="hero-image">
              <img 
                src={avatar} 
                alt="Ali Al-Siyadi" 
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
