'use client';

import React, { useEffect, useRef } from 'react';
import { Button, Typography, Space, Row, Col } from 'antd';
import { ThunderboltOutlined, GithubOutlined, ArrowRightOutlined, LinkedinOutlined } from '@ant-design/icons';
import gsap from 'gsap';

const { Title, Text } = Typography;

// --- COMPONENT PARTIKEL KOTAK (BIJI) ---
const PixelParticles = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    // Membuat 20 partikel
    const particles = Array.from({ length: 20 }).map((_, i) => {
      const el = document.createElement('div');
      el.classList.add('pixel-particle');
      containerRef.current.appendChild(el);
      return el;
    });

    particles.forEach((el) => {
      // Set posisi random di sekitar tengah
      const startX = Math.random() * 100 - 50; // spread X
      const startY = Math.random() * 60 - 30;  // spread Y
      
      gsap.set(el, {
        x: startX,
        y: startY,
        width: Math.random() * 4 + 2 + 'px', // Ukuran random 2px - 6px
        height: Math.random() * 4 + 2 + 'px',
        backgroundColor: Math.random() > 0.5 ? '#00f3ff' : '#bd00ff', // Random warna cyan/ungu
      });

      // Animasi loop tak beraturan
      gsap.to(el, {
        x: `+=${Math.random() * 100 - 50}`,
        y: `+=${Math.random() * 100 - 50}`,
        rotation: Math.random() * 360,
        opacity: Math.random(),
        scale: 0,
        duration: Math.random() * 2 + 1,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: Math.random() * 2
      });
    });
  }, []);

  return <div ref={containerRef} style={{ position: 'absolute', top: '50%', left: '50%', width: 0, height: 0, overflow: 'visible' }} />;
};

// --- COMPONENT TEXT GLITCH ---
const GlitchTitle = ({ text }) => {
  return (
    <div className="glitch-wrapper" style={{ position: 'relative' }}>
      <PixelParticles /> {/* Efek partikel keluar dari teks */}
      <h1 
        className="glitch-text" 
        data-text={text}
        style={{
          margin: 0,
          fontSize: 'clamp(3rem, 6vw, 6rem)', 
          fontWeight: 900,
          letterSpacing: '-2px',
          lineHeight: 1.1,
          fontFamily: 'sans-serif', // Sesuaikan font
          textTransform: 'uppercase'
        }}
      >
        {text}
      </h1>
    </div>
  );
};

// --- COMPONENT TECH CARD (Sama seperti sebelumnya) ---
const TechCard = ({ title, desc, delay }) => {
  return (
    <div className="tech-card" style={{ opacity: 0, transform: 'translateY(50px)' }}>
      <div style={{
        position: 'relative',
        background: 'rgba(0, 30, 60, 0.4)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(0, 243, 255, 0.2)',
        borderRadius: '4px',
        padding: '24px',
        height: '100%',
        transition: 'all 0.3s ease',
        cursor: 'pointer',
        overflow: 'hidden'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = '#00f3ff';
        e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 243, 255, 0.3)';
        e.currentTarget.style.transform = 'translateY(-5px) scale(1.02)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'rgba(0, 243, 255, 0.2)';
        e.currentTarget.style.boxShadow = 'none';
        e.currentTarget.style.transform = 'translateY(0) scale(1)';
      }}
      >
        <div style={{ position: 'absolute', top: 0, left: 0, width: '20px', height: '20px', borderTop: '2px solid #00f3ff', borderLeft: '2px solid #00f3ff' }} />
        <div style={{ position: 'absolute', bottom: 0, right: 0, width: '20px', height: '20px', borderBottom: '2px solid #00f3ff', borderRight: '2px solid #00f3ff' }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <Text style={{ color: '#00f3ff', fontFamily: 'monospace', fontSize: '10px', letterSpacing: '2px' }}>
                SYSTEM_NODE_0{delay}
            </Text>
            <div style={{ width: '6px', height: '6px', background: '#00f3ff', borderRadius: '50%', boxShadow: '0 0 10px #00f3ff' }} />
        </div>

        <Title level={4} style={{ color: '#fff', margin: '0 0 10px 0', textTransform: 'uppercase', letterSpacing: '1px' }}>
          {title}
        </Title>
        
        <Text style={{ color: 'rgba(255,255,255,0.7)', display: 'block', marginBottom: '20px', fontSize: '14px', lineHeight: '1.6' }}>
          {desc}
        </Text>

        <div style={{ display: 'flex', gap: '15px', marginTop: 'auto' }}>
           <GithubOutlined style={{ fontSize: '20px', color: '#fff', opacity: 0.8 }} />
           <ArrowRightOutlined style={{ fontSize: '20px', color: '#00f3ff', marginLeft: 'auto' }} />
        </div>
      </div>
    </div>
  );
};

// --- COMPONENT UTAMA UI OVERLAY ---
export default function UIOverlay() {
  const containerRef = useRef(null);
  const titleWrapperRef = useRef(null); // Ref baru untuk wrapper title
  const subRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      
      // Animasi Title (Fade In + Glitch Intro)
      gsap.from(titleWrapperRef.current, {
        opacity: 0,
        scale: 0.8,
        filter: "blur(10px)",
        duration: 1.5,
        ease: "power2.out"
      });

      // Animasi Subtitle
      gsap.from(subRef.current, {
        x: -50,
        opacity: 0,
        duration: 1,
        delay: 0.5,
        ease: "power2.out"
      });

      // Animasi Cards
      gsap.to(".tech-card", {
        opacity: 1,
        y: 0,
        transform: 'translateY(0)',
        duration: 0.8,
        stagger: 0.2,
        ease: "back.out(1.7)",
        delay: 0.8
      });

      // Animasi Buttons
      gsap.from(".main-btn", {
        scale: 0,
        opacity: 0,
        duration: 0.5,
        delay: 1.2,
        stagger: 0.1,
        ease: "back.out(2)"
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="ui-overlay" ref={containerRef} style={{ 
        position: 'absolute', top: 0, left: 0, width: '100%', zIndex: 10, pointerEvents: 'none' 
    }}>
      <div style={{ 
          minHeight: '100vh', 
          padding: '40px 20px', 
          background: 'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.6) 100%)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center'
      }}>
        
        <Row justify="center" align="middle" style={{ marginBottom: '80px', pointerEvents: 'auto' }}>
          <Col span={24} style={{ textAlign: 'center' }}>
            
            <div style={{ marginBottom: '10px' }}>
                <Text style={{ color: '#00f3ff', letterSpacing: '8px', fontSize: '12px', textTransform: 'uppercase', opacity: 0.8 }}>
                    System Online // Portfolio V.2.0
                </Text>
            </div>
            
            {/* AREA GLITCH TEXT */}
            <div ref={titleWrapperRef} style={{ padding: '20px' }}>
                <GlitchTitle text="LIONEL LIAUW" />
            </div>

            <div ref={subRef} style={{ 
                display: 'inline-block', 
                background: 'rgba(189, 0, 255, 0.1)', 
                border: '1px solid rgba(189, 0, 255, 0.5)',
                padding: '5px 20px',
                borderRadius: '50px',
                marginTop: '20px'
            }}>
                <Text style={{ color: '#bd00ff', fontSize: '16px', letterSpacing: '4px', fontWeight: 'bold' }}>
                    CYBER ARCHITECT &lt;/&gt; FRONTEND
                </Text>
            </div>

            <Space size="large" style={{ marginTop: '40px', display: 'flex', justifyContent: 'center' }}>
              <Button 
                className="main-btn"
                type="primary" 
                size="large" 
                shape="round" 
                icon={<ThunderboltOutlined spin />} 
                style={{ 
                    background: '#00f3ff', 
                    borderColor: '#00f3ff', 
                    color: '#000', 
                    fontWeight: 'bold', 
                    height: '56px', 
                    padding: '0 50px',
                    fontSize: '16px',
                    boxShadow: '0 0 30px rgba(0, 243, 255, 0.4)'
                }}
              >
                INITIALIZE
              </Button>
              <Button 
                className="main-btn"
                ghost 
                size="large" 
                shape="round" 
                icon={<LinkedinOutlined />}
                style={{ 
                    color: 'white', 
                    borderColor: 'rgba(255,255,255,0.3)', 
                    height: '56px', 
                    padding: '0 50px',
                    fontSize: '16px',
                    backdropFilter: 'blur(10px)'
                }}
              >
                CONTACT
              </Button>
            </Space>
          </Col>
        </Row>

        <Row gutter={[24, 24]} justify="center" style={{ pointerEvents: 'auto', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
          <Col xs={24} md={8}>
             <TechCard 
                title="E-Commerce Core" 
                desc="Platform belanja futuristik dengan integrasi database realtime dan visualisasi produk 3D."
                delay="1"
             />
          </Col>
          <Col xs={24} md={8}>
             <TechCard 
                title="Game Dashboard" 
                desc="Dashboard analitik untuk game developer dengan grafik performa tinggi menggunakan Next.js."
                delay="2"
             />
          </Col>
          <Col xs={24} md={8}>
             <TechCard 
                title="Neural Portfolio" 
                desc="Web portfolio eksperimental menggabungkan Three.js particles dan React Fiber."
                delay="3"
             />
          </Col>
        </Row>
      </div>
      
      <div style={{ position: 'fixed', bottom: 20, left: 20, color: 'rgba(255,255,255,0.3)', fontFamily: 'monospace', fontSize: '10px' }}>
          COORD: 104.22.99 // LAT: -0.224 <br/> STATUS: STABLE
      </div>
    </div>
  );
}