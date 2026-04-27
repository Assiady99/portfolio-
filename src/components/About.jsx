import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Globe, Rocket, Shield } from 'lucide-react';

const About = () => {
  const highlights = [
    { title: "أداء عالي", icon: <Rocket size={24} color="var(--accent-primary)" />, desc: "تطبيقات سريعة جداً ومحسنة لمحركات البحث." },
    { title: "أمان متكامل", icon: <Shield size={24} color="var(--accent-secondary)" />, desc: "حماية البيانات وضمان خصوصية المستخدمين." },
    { title: "تقنيات حديثة", icon: <Cpu size={24} color="var(--accent-primary)" />, desc: "استخدام أحدث الأدوات مثل React و Node.js." },
    { title: "عالمية", icon: <Globe size={24} color="var(--accent-secondary)" />, desc: "مواقع متوافقة مع جميع اللغات والثقافات." },
  ];

  return (
    <section className="section">
      <div className="container">
        <div className="about-grid">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">شغف <span className="text-gradient">بالإتقان</span></h2>
            <p className="about-desc">
              بدأت رحلتي في البرمجة من رغبة عميقة في فهم كيف يعمل العالم الرقمي. اليوم، أكرس وقتي لبناء منصات لا تكتفي فقط بأداء وظيفتها، بل تبهر مستخدميها بتفاصيلها البصرية وسهولة استخدامها.
            </p>
            <div className="features-grid">
              {highlights.map((item, i) => (
                <div key={i} className="feature-item">
                  <div className="feature-icon">{item.icon}</div>
                  <div>
                    <h4 className="feature-title">{item.title}</h4>
                    <p className="feature-desc">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="stats-grid">
            <div className="stat-col">
              <div className="stat-card" style={{marginBottom: '20px'}}>
                <span className="stat-value text-gradient">+3</span>
                <span className="stat-label">سنوات خبرة</span>
              </div>
              <div className="stat-card tall">
                <span className="stat-value text-gradient">+50</span>
                <span className="stat-label">مشروع مكتمل</span>
              </div>
            </div>
            <div className="stat-col">
              <div className="stat-card tall offset" style={{marginBottom: '20px'}}>
                <span className="stat-value text-gradient">100%</span>
                <span className="stat-label">رضا العملاء</span>
              </div>
              <div className="stat-card">
                <span className="stat-value text-gradient">24/7</span>
                <span className="stat-label">دعم فني</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
