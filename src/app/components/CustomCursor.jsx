'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const cursorRef = useRef(null); // Titik kecil
  const followerRef = useRef(null); // Cincin besar

  useEffect(() => {
    // 1. Pindahin element ke posisi awal biar gak glitch
    gsap.set(cursorRef.current, { xPercent: -50, yPercent: -50 });
    gsap.set(followerRef.current, { xPercent: -50, yPercent: -50 });

    // 2. Logic Pergerakan Mouse
    const moveCursor = (e) => {
      // Titik kecil: Instan (Realtime)
      gsap.to(cursorRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1, // Sangat cepat
        ease: "power2.out"
      });

      // Cincin besar: Delay (Lagging effect)
      gsap.to(followerRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.8, // Lebih lambat = lebih smooth
        ease: "power3.out"
      });
    };

    // 3. Logic Hover (Membesar pas kena tombol/link)
    const onHover = () => {
      gsap.to(cursorRef.current, { scale: 0, duration: 0.2 }); // Titik ilang
      gsap.to(followerRef.current, { 
        scale: 2.5, // Cincin membesar
        backgroundColor: "rgba(0, 243, 255, 0.2)", // Isi warna dikit
        borderColor: "transparent",
        duration: 0.3 
      });
    };

    const onLeave = () => {
      gsap.to(cursorRef.current, { scale: 1, duration: 0.2 });
      gsap.to(followerRef.current, { 
        scale: 1, 
        backgroundColor: "transparent",
        borderColor: "#00f3ff",
        duration: 0.3 
      });
    };

    // Pasang Event Listener
    window.addEventListener('mousemove', moveCursor);
    
    // Deteksi elemen clickable otomatis
    const clickables = document.querySelectorAll('a, button, .interactive');
    clickables.forEach((el) => {
      el.addEventListener('mouseenter', onHover);
      el.addEventListener('mouseleave', onLeave);
    });

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      clickables.forEach((el) => {
        el.removeEventListener('mouseenter', onHover);
        el.removeEventListener('mouseleave', onLeave);
      });
    };
  }, []);

  return (
    <>
      {/* Cincin Pengejar (Follower) */}
      <div 
        ref={followerRef} 
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '40px',
          height: '40px',
          border: '1.5px solid #00f3ff', // Warna Cyan
          borderRadius: '50%',
          pointerEvents: 'none', // Biar klik tembus
          zIndex: 9998,
          mixBlendMode: 'difference' // Biar keliatan di background putih/hitam
        }}
      />
      
      {/* Titik Utama (Dot) */}
      <div 
        ref={cursorRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '8px',
          height: '8px',
          backgroundColor: '#bd00ff', // Warna Ungu
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 9999,
          mixBlendMode: 'normal'
        }}
      />
    </>
  );
}