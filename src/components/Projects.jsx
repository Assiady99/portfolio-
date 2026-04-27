import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Code2, ArrowRight } from 'lucide-react';
import project1 from '../assets/project1.png';
import project2 from '../assets/project2.png';

const Projects = () => {
  const projects = [
    {
      title: "نظام الرحيق الذكي",
      desc: "منصة لإدارة المحتوى الرقمي تعتمد على الذكاء الاصطناعي لتحليل سلوك المستخدمين.",
      image: project1,
      tags: ["React", "Node.js", "AI"],
    },
    {
      title: "متجر النخبة برو",
      desc: "تجربة تسوق فاخرة تعتمد على الواقع المعزز لعرض المنتجات بطريقة تفاعلية.",
      image: project2,
      tags: ["Next.js", "Three.js", "Stripe"],
    }
  ];

  return (
    <section className="section">
      <div className="container">
        <div className="projects-header">
          <div>
            <h2 className="section-title">أعمال <span className="text-gradient">مختارة</span></h2>
            <p>نظرة على المشاريع التي غيرت قواعد اللعبة.</p>
          </div>
          <motion.button whileHover={{ scale: 1.05 }} className="projects-link btn-outline" style={{border: 'none', padding: 0}}>
            عرض الكل <ArrowRight size={20} />
          </motion.button>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="project-card"
            >
              <div className="project-image">
                <img 
                  src={project.image} 
                  alt={project.title} 
                />
              </div>
              <div className="project-info">
                <div className="project-tags">
                  {project.tags.map(tag => (
                    <span key={tag} className="project-tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.desc}</p>
                <div className="project-actions">
                  <button className="project-btn">
                    <ExternalLink size={18} /> معاينة المشروع
                  </button>
                  <button className="project-btn" style={{color: 'var(--text-dim)'}}>
                    <Code2 size={18} /> الكود المصدري
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
