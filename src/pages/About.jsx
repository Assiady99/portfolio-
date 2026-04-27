import React from 'react';
import AboutSection from '../components/About';

const About = () => {
  const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'PHP', 'MySQL', 'WordPress', 'Git', 'UI/UX'];
  
  return (
    <div style={{ paddingTop: '100px' }}>
      <AboutSection />
      
      <section className="section">
        <div className="container">
          <h2 className="section-title" style={{ textAlign: 'center' }}>مهاراتي <span className="text-gradient">التقنية</span></h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '20px', marginTop: '40px' }}>
            {skills.map((skill) => (
              <div 
                key={skill} 
                className="project-card" 
                style={{ padding: '20px', textAlign: 'center', fontWeight: 'bold', fontSize: '18px' }}
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
