import React from 'react';
import Projects from '../components/Projects';
import { Link } from 'react-router-dom';

const ProjectsPage = () => {
  return (
    <div style={{ paddingTop: '100px' }}>
      <div className="container section" style={{ textAlign: 'center', paddingBottom: '0' }}>
        <h1 className="hero-title" style={{ fontSize: '60px', marginBottom: '20px' }}>معرض <span className="text-gradient">الأعمال</span></h1>
        <p className="hero-desc" style={{ margin: '0 auto' }}>هنا تجد مجموعة من المشاريع التي قمت بتطويرها، كل مشروع يمثل تحدياً جديداً وحلاً مبتكراً.</p>
      </div>
      
      <Projects />
      
      <section className="section">
        <div className="container project-card" style={{ padding: '60px', textAlign: 'center' }}>
          <h2 className="section-title" style={{ marginBottom: '20px' }}>هل لديك فكرة لمشروع؟</h2>
          <p className="hero-desc" style={{ margin: '0 auto 40px auto' }}>أنا دائماً مستعد للعمل على مشاريع جديدة وإبداعية. دعنا نحول فكرتك إلى حقيقة.</p>
          <Link to="/contact" className="btn-premium">ابدأ مشروعك الآن</Link>
        </div>
      </section>
    </div>
  );
};

export default ProjectsPage;
