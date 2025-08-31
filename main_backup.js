/* ===== Phase 8: Curriculum Block (Luxury Edition) ===== */
.curriculum {
  background: linear-gradient(135deg, #0C1F1A 0%, #1A2F28 50%, #0C1F1A 100%);
  color: #FFFFFF;
  padding: 120px 0;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  position: relative;
  overflow: hidden;
}

.curriculum::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: 
    radial-gradient(circle at 20% 80%, rgba(189, 168, 115, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 80% 20%, rgba(189, 168, 115, 0.08) 0%, transparent 50%),
    radial-gradient(circle at 40% 40%, rgba(255, 255, 255, 0.03) 0%, transparent 50%);
  pointer-events: none;
}

.curriculum::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent 0%, rgba(189, 168, 115, 0.3) 50%, transparent 100%);
}

.curriculum-inner {
  max-width: 900px;
  margin: 0 auto;
  padding: 0 32px;
  position: relative;
  z-index: 2;
}

.curriculum-title {
  font-family: 'Playfair Display', 'Times New Roman', serif;
  font-size: clamp(32px, 5vw, 48px);
  font-weight: 700;
  text-align: center;
  margin: 0 0 20px 0;
  letter-spacing: -0.02em;
  line-height: 1.1;
  background: linear-gradient(135deg, #FFFFFF 0%, #F8F5EE 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  position: relative;
}

.curriculum-title::after {
  content: '';
  position: absolute;
  bottom: -12px;
  left: 50%;
  transform: translateX(-50%);
  width: 80px;
  height: 2px;
  background: linear-gradient(90deg, transparent 0%, #BDA873 50%, transparent 100%);
}

.curriculum-subtitle {
  font-size: 18px;
  text-align: center;
  margin: 0 0 80px 0;
  opacity: 0.85;
  font-weight: 400;
  line-height: 1.6;
  font-style: italic;
  color: #E8E4D8;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.curriculum-modules {
  display: flex;
  flex-direction: column;
  gap: 0;
  position: relative;
}

.curriculum-modules::before {
  content: '';
  position: absolute;
  left: 60px;
  top: 0;
  bottom: 0;
  width: 1px;
  background: linear-gradient(180deg, transparent 0%, rgba(189, 168, 115, 0.2) 20%, rgba(189, 168, 115, 0.2) 80%, transparent 100%);
}

.module-row {
  display: grid;
  grid-template-columns: 80px 1fr 100px;
  align-items: center;
  padding: 24px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  position: relative;
  margin: 0 -32px;
  padding-left: 32px;
  padding-right: 32px;
}

.module-row::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 4px;
  background: linear-gradient(180deg, #BDA873 0%, transparent 100%);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.module-row:hover {
  background: linear-gradient(135deg, rgba(248, 245, 238, 0.95) 0%, rgba(248, 245, 238, 0.98) 100%);
  color: #0C1F1A;
  margin: 0 -32px;
  padding: 24px 32px;
  border-bottom-color: rgba(12, 31, 26, 0.1);
  transform: translateX(8px);
  box-shadow: 
    0 8px 32px rgba(0, 0, 0, 0.1),
    0 2px 8px rgba(0, 0, 0, 0.05);
}

.module-row:hover::before {
  opacity: 1;
}

.module-row:last-child {
  border-bottom: none;
}

.module-number {
  font-family: 'Playfair Display', serif;
  font-size: 16px;
  font-weight: 600;
  color: inherit;
  opacity: 0.7;
  letter-spacing: 0.1em;
  position: relative;
  z-index: 2;
}

.module-row:hover .module-number {
  opacity: 1;
  color: #BDA873;
}

.module-title {
  font-size: 17px;
  font-weight: 500;
  color: inherit;
  line-height: 1.5;
  padding-right: 24px;
  font-family: 'Inter', sans-serif;
  letter-spacing: -0.01em;
}

.module-duration {
  font-size: 15px;
  font-weight: 500;
  color: inherit;
  opacity: 0.7;
  text-align: right;
  letter-spacing: 0.05em;
  font-family: 'SF Mono', 'Monaco', 'Cascadia Code', monospace;
  position: relative;
}

.module-row:hover .module-duration {
  opacity: 1;
  color: #666;
}

/* Sophisticated hover effects */
.module-row:hover .module-title {
  transform: translateX(4px);
  transition: transform 0.3s ease;
}

/* Responsive adjustments for curriculum */
@media (max-width: 768px) {
  .curriculum {
    padding: 80px 0;
  }
  
  .curriculum-inner {
    padding: 0 24px;
  }
  
  .curriculum-title {
    font-size: 28px;
  }
  
  .curriculum-subtitle {
    font-size: 16px;
    margin-bottom: 60px;
  }
  
  .module-row {
    grid-template-columns: 60px 1fr 80px;
    padding: 20px 0;
    margin: 0 -24px;
    padding-left: 24px;
    padding-right: 24px;
  }
  
  .module-row:hover {
    margin: 0 -24px;
    padding: 20px 24px;
    transform: translateX(4px);
  }
  
  .curriculum-modules::before {
    left: 50px;
  }
  
  .module-number {
    font-size: 14px;
  }
  
  .module-title {
    font-size: 16px;
    padding-right: 16px;
  }
  
  .module-duration {
    font-size: 13px;
  }
}

@media (max-width: 480px) {
  .curriculum {
    padding: 60px 0;
  }
  
  .curriculum-inner {
    padding: 0 20px;
  }
  
  .curriculum-title {
    font-size: 24px;
  }
  
  .curriculum-subtitle {
    font-size: 15px;
    margin-bottom: 50px;
  }
  
  .module-row {
    grid-template-columns: 50px 1fr 70px;
    padding: 16px 0;
    margin: 0 -20px;
    padding-left: 20px;
    padding-right: 20px;
  }
  
  .module-row:hover {
    margin: 0 -20px;
    padding: 16px 20px;
    transform: translateX(2px);
  }
  
  .curriculum-modules::before {
    left: 40px;
  }
  
  .module-number {
    font-size: 13px;
  }
  
  .module-title {
    font-size: 15px;
    padding-right: 12px;
  }
  
  .module-duration {
    font-size: 12px;
  }
}

/* ===== Phase 9: Luxury Testimonials Section ===== */
.bfc-testimonials {
  background: linear-gradient(135deg, #F8F5EE 0%, #FFFFFF 50%, #F8F5EE 100%);
  padding: 120px 0;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  position: relative;
  overflow: hidden;
}

.bfc-testimonials::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: 
    radial-gradient(circle at 30% 70%, rgba(189, 168, 115, 0.05) 0%, transparent 50%),
    radial-gradient(circle at 70% 30%, rgba(15, 58, 46, 0.03) 0%, transparent 50%);
  pointer-events: none;
}

.bfc-testimonials-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 32px;
  position: relative;
  z-index: 2;
}

.bfc-testimonials-title {
  font-family: 'Playfair Display', 'Times New Roman', serif;
  font-size: clamp(32px, 5vw, 48px);
  font-weight: 700;
  text-align: center;
  margin: 0 0 20px 0;
  letter-spacing: -0.02em;
  line-height: 1.1;
  color: #0C1F1A;
  position: relative;
}

.bfc-testimonials-title::after {
  content: '';
  position: absolute;
  bottom: -12px;
  left: 50%;
  transform: translateX(-50%);
  width: 80px;
  height: 2px;
  background: linear-gradient(90deg, transparent 0%, #BDA873 50%, transparent 100%);
}

.bfc-testimonials-subtitle {
  font-size: 18px;
  text-align: center;
  margin: 0 0 60px 0;
  opacity: 0.7;
  font-weight: 400;
  line-height: 1.6;
  color: #0C1F1A;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

/* Filter Section */
.bfc-testimonials-filters {
  display: flex;
  justify-content: center;
  gap: 32px;
  margin-bottom: 60px;
  flex-wrap: wrap;
}

.bfc-filter-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 200px;
}

.bfc-filter-label {
  font-size: 14px;
  font-weight: 600;
  color: #0C1F1A;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: 4px;
}

.bfc-filter-select {
  padding: 16px 20px;
  border: 2px solid rgba(15, 58, 46, 0.15);
  border-radius: 12px;
  background: #FFFFFF;
  font-size: 15px;
  color: #0C1F1A;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  font-weight: 500;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.bfc-filter-select:focus {
  outline: none;
  border-color: #BDA873;
  box-shadow: 0 0 0 4px rgba(189, 168, 115, 0.1);
  transform: translateY(-1px);
}

.bfc-filter-select:hover {
  border-color: #BDA873;
  transform: translateY(-1px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
}

/* Testimonials Grid */
.bfc-testimonials-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;
  margin-bottom: 60px;
}

@media (min-width: 768px) {
  .bfc-testimonials-grid {
    grid-template-columns: 1fr 1fr;
    gap: 40px;
  }
}

@media (min-width: 1200px) {
  .bfc-testimonials-grid {
    grid-template-columns: 1fr 1fr 1fr;
    gap: 40px;
  }
}

/* Testimonial Cards */
.bfc-testimonial-card {
  background: #FFFFFF;
  border: 1px solid rgba(15, 58, 46, 0.08);
  border-radius: 20px;
  padding: 32px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.06);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
  cursor: pointer;
}

.bfc-testimonial-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #0F3A2E, #BDA873);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.bfc-testimonial-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.12);
  border-color: rgba(15, 58, 46, 0.2);
}

.bfc-testimonial-card:hover::before {
  opacity: 1;
}

.bfc-testimonial-header {
  display: flex;
  align-items: flex-start;
  gap: 20px;
  margin-bottom: 24px;
}

.bfc-testimonial-profile {
  position: relative;
  flex-shrink: 0;
}

.bfc-testimonial-image {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid rgba(15, 58, 46, 0.1);
  transition: all 0.3s ease;
  background: linear-gradient(135deg, #F8F5EE, #E8E4D8);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Playfair Display', serif;
  font-size: 24px;
  font-weight: 700;
  color: #BDA873;
}

.bfc-testimonial-card:hover .bfc-testimonial-image {
  border-color: #BDA873;
  transform: scale(1.05);
}

.bfc-testimonial-video-btn {
  position: absolute;
  bottom: -6px;
  right: -6px;
  width: 32px;
  height: 32px;
  background: #E53E3E;
  border: 3px solid #FFFFFF;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(229, 62, 62, 0.3);
  color: #FFFFFF;
  font-size: 12px;
}

.bfc-testimonial-video-btn:hover {
  transform: scale(1.2);
  box-shadow: 0 6px 16px rgba(229, 62, 62, 0.4);
}

.bfc-testimonial-info {
  flex: 1;
  min-width: 0;
}

.bfc-testimonial-name {
  font-size: 20px;
  font-weight: 700;
  color: #0C1F1A;
  margin: 0 0 6px 0;
  line-height: 1.3;
  letter-spacing: -0.01em;
  font-family: 'Inter', sans-serif;
}

.bfc-testimonial-title {
  font-size: 15px;
  color: #666;
  margin: 0 0 16px 0;
  line-height: 1.4;
  font-weight: 500;
}

.bfc-testimonial-meta {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}

.bfc-testimonial-segment,
.bfc-testimonial-revenue {
  background: rgba(15, 58, 46, 0.08);
  color: #0F3A2E;
  padding: 6px 12px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  border: 1px solid rgba(15, 58, 46, 0.1);
}

.bfc-testimonial-quote {
  font-size: 16px;
  line-height: 1.6;
  color: #444;
  margin: 0;
  font-style: italic;
  font-weight: 500;
  position: relative;
  padding-left: 20px;
}

.bfc-testimonial-quote::before {
  content: '"';
  position: absolute;
  left: 0;
  top: -8px;
  font-size: 48px;
  color: #BDA873;
  font-family: serif;
  line-height: 1;
}

/* No Results State */
.bfc-no-results {
  text-align: center;
  padding: 60px 20px;
  color: #666;
  font-size: 18px;
}

/* CTA Section */
.bfc-testimonials-cta {
  text-align: center;
  margin-top: 60px;
}

.bfc-cta-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #0F3A2E 0%, #1A2F28 100%);
  color: #FFFFFF;
  border: 2px solid #0F3A2E;
  padding: 16px 32px;
  border-radius: 12px;
  font-weight: 700;
  text-decoration: none;
  font-size: 16px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 4px 16px rgba(15, 58, 46, 0.2);
}

.bfc-cta-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(15, 58, 46, 0.3);
  background: linear-gradient(135deg, #1A2F28 0%, #0F3A2E 100%);
}

/* Video Modal */
.bfc-video-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  opacity: 0;
  visibility: hidden;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  backdrop-filter: blur(8px);
}

.bfc-video-modal.show {
  opacity: 1;
  visibility: visible;
}

.bfc-modal-content {
  position: relative;
  background: white;
  padding: 0;
  border-radius: 16px;
  max-width: 800px;
  width: 95%;
  max-height: 85vh;
  overflow: hidden;
  transform: scale(0.7) translateY(20px);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.bfc-video-modal.show .bfc-modal-content {
  transform: scale(1) translateY(0);
}

.bfc-modal-content video {
  width: 100%;
  height: auto;
  border-radius: 16px;
  display: block;
}

.bfc-modal-close {
  position: absolute;
  top: -40px;
  right: 0;
  font-size: 32px;
  cursor: pointer;
  color: white;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  z-index: 10;
  border: none;
}

.bfc-modal-close:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: scale(1.1);
}

/* Responsive adjustments for testimonials */
@media (max-width: 768px) {
  .bfc-testimonials {
    padding: 80px 0;
  }
  
  .bfc-testimonials-inner {
    padding: 0 24px;
  }
  
  .bfc-testimonials-title {
    font-size: 28px;
  }
  
  .bfc-testimonials-subtitle {
    font-size: 16px;
    margin-bottom: 40px;
  }
  
  .bfc-testimonials-filters {
    flex-direction: column;
    gap: 20px;
    margin-bottom: 40px;
  }
  
  .bfc-filter-group {
    min-width: auto;
  }
  
  .bfc-testimonials-grid {
    gap: 24px;
    margin-bottom: 40px;
  }
  
  .bfc-testimonial-card {
    padding: 24px;
  }
  
  .bfc-testimonial-header {
    gap: 16px;
    margin-bottom: 20px;
  }
  
  .bfc-testimonial-image {
    width: 60px;
    height: 60px;
    font-size: 20px;
  }
  
  .bfc-testimonial-name {
    font-size: 18px;
  }
  
  .bfc-testimonial-quote {
    font-size: 15px;
    padding-left: 16px;
  }
  
  .bfc-testimonial-quote::before {
    font-size: 40px;
    top: -6px;
  }
  
  .bfc-modal-content {
    width: 98%;
    max-height: 80vh;
    border-radius: 12px;
  }
  
  .bfc-modal-close {
    top: -35px;
    width: 40px;
    height: 40px;
    font-size: 24px;
  }
}

@media (max-width: 480px) {
  .bfc-testimonials {
    padding: 60px 0;
  }
  
  .bfc-testimonials-inner {
    padding: 0 20px;
  }
  
  .bfc-testimonials-title {
    font-size: 24px;
  }
  
  .bfc-testimonials-subtitle {
    font-size: 15px;
    margin-bottom: 32px;
  }
  
  .bfc-testimonials-filters {
    margin-bottom: 32px;
  }
  
  .bfc-testimonials-grid {
    gap: 20px;
    margin-bottom: 32px;
  }
  
  .bfc-testimonial-card {
    padding: 20px;
  }
  
  .bfc-testimonial-image {
    width: 50px;
    height: 50px;
    font-size: 18px;
  }
  
  .bfc-testimonial-name {
    font-size: 16px;
  }
  
  .bfc-testimonial-title {
    font-size: 14px;
  }
  
  .bfc-testimonial-quote {
    font-size: 14px;
    padding-left: 14px;
  }
  
  .bfc-testimonial-quote::before {
    font-size: 36px;
    top: -4px;
  }
}
