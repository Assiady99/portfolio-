import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Zap } from 'lucide-react';

const Contact = () => {
  return (
    <section className="section">
      <div className="container">
        <div className="contact-grid">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="contact-subtitle">
              <Zap size={18} /> دعنا نصنع شيئاً مذهلاً
            </span>
            <h2 className="section-title">جاهز لبدء <br /> <span className="text-gradient">رحلة جديدة؟</span></h2>
            <p className="contact-desc">
              سواء كان لديك مشروع متكامل أو مجرد فكرة في مهدها، أنا هنا لمساعدتك في تحويلها إلى واقع رقمي مبهر.
            </p>

            <div className="contact-info-list">
              {[
                { icon: <Mail />, label: "البريد الإلكتروني", val: "ali.alssiady@me.com" },
                { icon: <Phone />, label: "الهاتف", val: "+967 77 123 4567" },
                { icon: <MapPin />, label: "الموقع", val: "اليمن" },
              ].map((item, i) => (
                <div key={i} className="contact-item cursor-pointer">
                  <div className="contact-icon">
                    {React.cloneElement(item.icon, { size: 24, color: "var(--accent-primary)" })}
                  </div>
                  <div>
                    <p className="contact-label">{item.label}</p>
                    <p className="contact-value">{item.val}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="contact-form-card"
          >
            <form>
              <div className="form-row">
                <div className="form-group" style={{marginBottom: 0}}>
                  <label className="form-label">الاسم</label>
                  <input type="text" placeholder="اسمك الكريم" className="form-input" />
                </div>
                <div className="form-group" style={{marginBottom: 0}}>
                  <label className="form-label">البريد</label>
                  <input type="email" placeholder="email@example.com" className="form-input" />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">الرسالة</label>
                <textarea rows="4" placeholder="كيف يمكنني مساعدتك؟" className="form-input" style={{resize: 'none'}}></textarea>
              </div>
              <button className="btn-premium form-submit">
                إرسال الرسالة <Send size={20} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
