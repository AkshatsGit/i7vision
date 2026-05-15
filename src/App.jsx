import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { 
  ArrowRight, 
  Camera, 
  Megaphone, 
  TrendingUp, 
  Users, 
  Star, 
  Trophy,
  PhoneCall,
  MessageCircle,
  Mail,
  Watch
} from 'lucide-react';

// Re-importing local assets
import olympiaImg from './assets/olympiagym.webp';
import goldsImg from './assets/goldsgym.jpg';
import dlfImg from './assets/dlf.webp';
import zomatoImg from './assets/zomato.webp';
import fastrackImg from './assets/fastrack.webp';
import heroMarketingImg from './assets/hero_marketing_bg.png';

const fadeInUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

function App() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="app">
      <div id="gradient-bg" />
      <div className="sparkle-container">
        {Array.from({ length: 35 }).map((_, i) => {
          const size = Math.random() * 5 + 2; // 2px to 7px
          return (
            <div
              key={i}
              className="sparkle"
              style={{
                left: `${Math.random() * 100}%`,
                width: size,
                height: size,
                animationDuration: `${Math.random() * 12 + 8}s`,
                animationDelay: `${Math.random() * -20}s`,
              }}
            />
          );
        })}
      </div>

      {/* Floating Action Buttons */}
      <div style={{
        position: 'fixed',
        right: '1.5rem',
        bottom: '6rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem',
        zIndex: 1000
      }}>
        {/* WhatsApp */}
        <a
          href="https://wa.me/916307500611"
          target="_blank"
          rel="noopener noreferrer"
          title="Chat on WhatsApp"
          style={{
            width: '52px', height: '52px',
            borderRadius: '50%',
            background: '#25D366',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 20px rgba(37, 211, 102, 0.5)',
            transition: 'transform 0.25s ease, box-shadow 0.25s ease',
            cursor: 'pointer'
          }}
          onMouseEnter={e => {
            e.currentTarget.style.transform = 'scale(1.15)';
            e.currentTarget.style.boxShadow = '0 6px 28px rgba(37, 211, 102, 0.8)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = '0 4px 20px rgba(37, 211, 102, 0.5)';
          }}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="white">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
        </a>

        {/* Email */}
        <a
          href="mailto:hello@i7vision.in"
          title="Send us an Email"
          style={{
            width: '52px', height: '52px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #D4AF37, #a07820)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 20px rgba(212, 175, 55, 0.45)',
            transition: 'transform 0.25s ease, box-shadow 0.25s ease',
            cursor: 'pointer'
          }}
          onMouseEnter={e => {
            e.currentTarget.style.transform = 'scale(1.15)';
            e.currentTarget.style.boxShadow = '0 6px 28px rgba(212, 175, 55, 0.8)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = '0 4px 20px rgba(212, 175, 55, 0.45)';
          }}
        >
          <Mail size={22} color="white" />
        </a>
      </div>
      
      {/* Navigation */}
      <nav>
        <div className="container nav-container">
          <a href="#" className="nav-logo">I7 VISION</a>
          <div className="nav-links">
            <a onClick={() => scrollToSection('about')}>Who We Are</a>
            <a onClick={() => scrollToSection('services')}>Services</a>
            <a onClick={() => scrollToSection('clients')}>Clients</a>
            <a onClick={() => scrollToSection('contact')}>Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        {/* Marketing BG Image - right side */}
        <div style={{
          position: 'absolute',
          right: 0,
          top: 0,
          width: '55%',
          height: '100%',
          zIndex: 1,
          pointerEvents: 'none'
        }}>
          <img
            src={heroMarketingImg}
            alt="Product marketing shoot"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
              maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.6) 30%, rgba(0,0,0,0.9) 70%, rgba(0,0,0,0.7) 100%)',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.6) 30%, rgba(0,0,0,0.9) 70%, rgba(0,0,0,0.7) 100%)',
              opacity: 0.55,
              mixBlendMode: 'luminosity'
            }}
          />
        </div>
        <div className="container">
          <motion.div 
            className="hero-content"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="hero-subtitle">India's Elite Digital Marketing Agency</motion.div>
            <motion.div variants={fadeInUp} className="hero-title">
              Elevate Your <br/>
              <span className="text-gold">Digital</span> Presence.
            </motion.div>
            <motion.div variants={fadeInUp} className="hero-tagline">
              Dominate. Grow. Lead. We engineer premium digital experiences and performance marketing for brands that demand excellence.
            </motion.div>
            <motion.div variants={fadeInUp} className="hero-btn-container">
              <a 
                className="btn" 
                onClick={() => scrollToSection('contact')}
              >
                Partner With Us <ArrowRight className="btn-icon" size={20} />
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="section" id="about">
        <div className="container">
          <motion.div 
            className="who-we-are"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
          >
            <motion.div className="who-we-are-left" variants={fadeInUp}>
              <h2 className="who-we-are-title">We craft <span className="text-gold">icons.</span></h2>
              <p className="who-we-are-desc">
                I7 Vision is India's premier full-service digital marketing powerhouse — built for brands that dare to be different. We blend aesthetics with data-driven performance.
              </p>
              <div className="who-we-are-stats">
                <div className="stat-item">
                  <h3>5+</h3>
                  <p>Elite Clients</p>
                </div>
                <div className="stat-item">
                  <h3>360°</h3>
                  <p>Solutions</p>
                </div>
                <div className="stat-item">
                  <h3>100%</h3>
                  <p>In-House</p>
                </div>
              </div>
            </motion.div>
            <motion.div className="who-we-are-right glass-panel" variants={fadeInUp}>
              <div className="feature-card">
                <div className="feature-icon-wrapper"><Camera className="feature-icon" size={28} /></div>
                <div className="feature-content">
                  <h4>In-House Studio</h4>
                  <p>Professional production with state-of-the-art equipment for photo, video & content creation.</p>
                </div>
              </div>
              <div className="feature-card">
                <div className="feature-icon-wrapper"><Megaphone className="feature-icon" size={28} /></div>
                <div className="feature-content">
                  <h4>Branding Architecture</h4>
                  <p>Craft powerful brand identities that resonate, inspire trust and stand out in crowded markets.</p>
                </div>
              </div>
              <div className="feature-card">
                <div className="feature-icon-wrapper"><TrendingUp className="feature-icon" size={28} /></div>
                <div className="feature-content">
                  <h4>Performance Marketing</h4>
                  <p>Data-driven campaigns that maximize ROI, reach the right audience and drive measurable growth.</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section" id="services">
        <div className="container">
          <motion.h2 
            className="section-title"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            Our <span className="text-gold">Expertise</span>
          </motion.h2>
          
          <motion.div 
            className="services-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
          >
            {[
              { icon: <Camera size={32} />, title: "Studio Production", desc: "Photo shoots, video production, reels, and branded content — all under one roof with cinematic quality." },
              { icon: <Megaphone size={32} />, title: "Brand Strategy", desc: "From naming to visual identity, we build premium brands that speak authority and sell effortlessly." },
              { icon: <TrendingUp size={32} />, title: "Paid Advertising", desc: "Google, Meta & YouTube campaigns engineered using advanced algorithms for maximum ROAS." },
              { icon: <Users size={32} />, title: "Social Media Mgmt", desc: "Curated aesthetic content calendars, elite community management and viral-worthy strategic posts." },
              { icon: <Star size={32} />, title: "Influencer Marketing", desc: "Exclusive influencer partnerships that authentically amplify your brand's reach to high-value audiences." },
              { icon: <Trophy size={32} />, title: "SEO & Content", desc: "Dominate search rankings, attract high-intent traffic, and convert affluent visitors to loyal customers." }
            ].map((service, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10} scale={1.02} transitionSpeed={2500} className="h-full">
                  <div className="service-box glass-panel">
                    <div className="service-box-icon">{service.icon}</div>
                    <h4>{service.title}</h4>
                    <p>{service.desc}</p>
                  </div>
                </Tilt>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Clients Section */}
      <section className="section" id="clients" style={{paddingBottom: '2rem'}}>
        <div className="container">
          <motion.h2 
            className="section-title"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            style={{marginBottom: '2rem'}}
          >
            Elite <span className="text-gold">Portfolio</span>
          </motion.h2>
          <motion.p 
            style={{textAlign: 'center', marginBottom: '4rem', color: 'var(--color-text-muted)', fontSize: '1.2rem', fontWeight: 300}}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            Trusted by industry leaders across luxury, fitness, fashion, real estate & food-tech
          </motion.p>
          
          <motion.div 
            className="clients-wrapper"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
          >
            {[
              { num: "01", name: "OLYMPIA GYM", cat: "Fitness & Wellness", img: olympiaImg },
              { num: "02", name: "GOLD'S GYM", cat: "Premium Fitness", img: goldsImg },
              { num: "03", name: "FAST TRACK", cat: "Lifestyle & Fashion", img: fastrackImg, isFastrack: true },
              { num: "04", name: "DLF", cat: "Real Estate", img: dlfImg },
              { num: "05", name: "ZOMATO", cat: "Food & Delivery", img: zomatoImg }
            ].map((client, index) => (
              <motion.div 
                key={index} 
                className="client-card" 
                style={{ 
                  backgroundImage: `url(${client.img})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
                variants={fadeInUp}
              >
                <div className="client-content">
                  <div className="client-number">{client.num}</div>
                  <div className="client-name">{client.name}</div>
                  <div className="client-desc">{client.cat}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="container">
        <motion.div 
          className="why-section glass-panel"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.div className="why-left" variants={fadeInUp}>
            Why <span className="text-gold">I7?</span>
          </motion.div>
          <motion.div className="why-grid" variants={fadeInUp}>
            <div className="why-item">
              <div className="why-item-num">01 // In-House Studio</div>
              <h4>Zero Outsourcing</h4>
              <p>Your content is crafted by our expert team on professional cinematic equipment — ensuring absolute quality control.</p>
            </div>
            <div className="why-item">
              <div className="why-item-num">02 // Elite Portfolio</div>
              <h4>Proven Authority</h4>
              <p>We've shaped the digital presence for premium brands like Olympia Gym, Gold's Gym, Fasttrack, DLF & Zomato.</p>
            </div>
            <div className="why-item">
              <div className="why-item-num">03 // Data-Driven</div>
              <h4>Performance First</h4>
              <p>Every aesthetic decision is backed by analytics. Campaigns driven by real revenue metrics — not vanity likes.</p>
            </div>
            <div className="why-item">
              <div className="why-item-num">04 // End-to-End</div>
              <h4>Holistic Solutions</h4>
              <p>From strategic ideation to production, distribution, and optimization, we handle the entire digital ecosystem.</p>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Footer / Contact */}
      <footer className="footer" id="contact">
        <div className="footer-left">
          <motion.h2 
            className="footer-title"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            Let's build<br/>something<br/>
            <span className="text-gold">iconic.</span>
          </motion.h2>
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.div className="contact-item" variants={fadeInUp}>
              <div className="contact-icon-wrapper"><Users size={24} /></div>
              <div className="contact-info">
                <h5 style={{color: 'var(--color-text)'}}>Animesh Srivastava</h5>
                <p>Business Development</p>
              </div>
            </motion.div>
            <motion.a href="tel:+916307500611" className="contact-item" style={{textDecoration: 'none'}} variants={fadeInUp}>
              <div className="contact-icon-wrapper"><PhoneCall size={24} /></div>
              <div className="contact-info">
                <h5 style={{color: 'var(--color-text)'}}>+91 6307500611</h5>
                <p>Call us</p>
              </div>
            </motion.a>
            <motion.a href="https://wa.me/916307500611" target="_blank" rel="noopener noreferrer" className="contact-item" style={{textDecoration: 'none'}} variants={fadeInUp}>
              <div className="contact-icon-wrapper"><MessageCircle size={24} /></div>
              <div className="contact-info">
                <h5 style={{color: 'var(--color-text)'}}>+91 6307500611</h5>
                <p>WhatsApp</p>
              </div>
            </motion.a>
            <motion.a href="mailto:hello@i7vision.in" className="contact-item" style={{textDecoration: 'none'}} variants={fadeInUp}>
              <div className="contact-icon-wrapper"><Mail size={24} /></div>
              <div className="contact-info">
                <h5 style={{color: 'var(--color-text)'}}>hello@i7vision.in</h5>
                <p>Email us</p>
              </div>
            </motion.a>
          </motion.div>
        </div>
        <div className="footer-right">
          <motion.h2
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            I7 VISION
          </motion.h2>
          <motion.h3
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            viewport={{ once: true }}
          >
            India's Top Digital Marketing Agency
          </motion.h3>
          <motion.a 
            href="#" 
            onClick={(e) => { e.preventDefault(); document.getElementById('contact').scrollIntoView({ behavior: 'smooth' }); }}
            className="footer-website-btn"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            viewport={{ once: true }}
          >
            Start Your Campaign
          </motion.a>
          <motion.p 
            className="footer-tagline"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            viewport={{ once: true }}
          >
            Ready to dominate? Let's make it happen.
          </motion.p>
        </div>
      </footer>

      <div style={{ textAlign: 'center', padding: '1.5rem', borderTop: '1px solid var(--color-border)', color: 'var(--color-text-muted)', fontSize: '0.9rem', background: '#030303', position: 'relative', zIndex: 10 }}>
        &copy; {new Date().getFullYear()} I7 Vision. All rights reserved.
      </div>
    </div>
  );
}

export default App;
