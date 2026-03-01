import React, { useState, useEffect, useRef } from 'react';
import { 
  Monitor, 
  Smartphone, 
  Code, 
  Palette, 
  TrendingUp, 
  Search, 
  ChevronRight, 
  Menu, 
  X,
  Mail,
  Instagram,
  Twitter,
  Linkedin,
  Zap,
  Layers,
  Globe
} from 'lucide-react';

// --- GHOST CURSOR COMPONENT ---
export const CustomGhostCursor = () => {
  const cursorRef = useRef([]);
  const wrapperRef = useRef(null);
  const pos = useRef({ x: -100, y: -100 });

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    const parent = wrapper.parentElement || document.body;

    if (getComputedStyle(parent).position === 'static') {
      parent.style.position = 'relative';
    }

    const updateMouse = (e) => {
      const rect = parent.getBoundingClientRect();
      pos.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    parent.addEventListener("mousemove", updateMouse);

    let animationFrame;
    const animate = () => {
      let x = pos.current.x;
      let y = pos.current.y;
      
      cursorRef.current.forEach((dot, index) => {
        if (!dot) return;
        
        // Initialize if it's the first frame
        if (dot.dataset.init === 'false') {
          dot.x = x;
          dot.y = y;
          dot.dataset.init = 'true';
        }

        // Apply position and shrinking scale based on index in the trail
        dot.style.transform = `translate(${dot.x - 12}px, ${dot.y - 12}px) scale(${(cursorRef.current.length - index) / cursorRef.current.length})`;

        // Spring physics for trailing effect
        dot.x += (x - dot.x) * 0.4;
        dot.y += (y - dot.y) * 0.4;
        
        // Next dot follows the current dot
        x = dot.x;
        y = dot.y;
      });

      animationFrame = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      parent.removeEventListener("mousemove", updateMouse);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <div ref={wrapperRef} className="pointer-events-none absolute inset-0 z-50 overflow-hidden">
      {Array.from({ length: 15 }).map((_, i) => (
        <div
          key={i}
          ref={(el) => (cursorRef.current[i] = el)}
          data-init="false"
          // Styled to match the Neobrutalist theme
          className="absolute top-0 left-0 w-6 h-6 bg-yellow-400 border-2 border-black rounded-full shadow-[2px_2px_0_0_rgba(0,0,0,1)]"
          style={{ transform: 'translate(-100px, -100px)' }}
        />
      ))}
    </div>
  );
};

// --- COLOR BENDS BACKGROUND COMPONENT ---
export const CustomColorBends = () => {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none bg-[#F4F7FE]">
      {/* Animated gradient orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-[#2D5BFF] rounded-full mix-blend-multiply filter blur-[100px] opacity-60 animate-blob"></div>
      <div className="absolute top-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-[#FFD335] rounded-full mix-blend-multiply filter blur-[100px] opacity-60 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-[-20%] left-[20%] w-[50vw] h-[50vw] bg-[#00D285] rounded-full mix-blend-multiply filter blur-[100px] opacity-60 animate-blob animation-delay-4000"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-[#FF4D4D] rounded-full mix-blend-multiply filter blur-[100px] opacity-60 animate-blob animation-delay-6000"></div>
      
      {/* Frosted glass overlay to soften the bends and improve text readability */}
      <div className="absolute inset-0 backdrop-blur-[40px] bg-white/30"></div>
    </div>
  );
};

// --- THREE.JS 3D COMPONENT ---
export const Scene3D = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    let width = mountRef.current.clientWidth;
    let height = mountRef.current.clientHeight;
    
    // Load Three.js dynamically
    const script = document.createElement('script');
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
    script.onload = () => {
      const THREE = window.THREE;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      
      renderer.setSize(width, height);
      mountRef.current.appendChild(renderer.domElement);

      // Creative 3D Geometry: A cluster of bold flat-shaded boxes
      const group = new THREE.Group();
      const colors = [0x2D5BFF, 0xFFD335, 0x00D285, 0xFF8A3D, 0xFF4D4D];
      
      for (let i = 0; i < 40; i++) {
        const geometry = new THREE.BoxGeometry(
          Math.random() * 0.5 + 0.1,
          Math.random() * 0.5 + 0.1,
          Math.random() * 0.5 + 0.1
        );
        const material = new THREE.MeshToonMaterial({ 
          color: colors[Math.floor(Math.random() * colors.length)],
          transparent: true,
          opacity: 0.9
        });
        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.set(
          (Math.random() - 0.5) * 4,
          (Math.random() - 0.5) * 4,
          (Math.random() - 0.5) * 4
        );
        mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
        group.add(mesh);
      }
      scene.add(group);

      const light = new THREE.DirectionalLight(0xffffff, 1);
      light.position.set(5, 5, 5);
      scene.add(light);
      scene.add(new THREE.AmbientLight(0xffffff, 0.5));

      camera.position.z = 5;

      // Interaction tracking
      let mouseX = 0;
      let mouseY = 0;
      const handleMouseMove = (e) => {
        mouseX = (e.clientX / window.innerWidth) - 0.5;
        mouseY = (e.clientY / window.innerHeight) - 0.5;
      };
      window.addEventListener('mousemove', handleMouseMove);

      const animate = () => {
        requestAnimationFrame(animate);
        group.rotation.y += 0.005;
        group.rotation.x += 0.002;
        
        // Smooth follow mouse
        group.position.x += (mouseX * 2 - group.position.x) * 0.05;
        group.position.y += (-mouseY * 2 - group.position.y) * 0.05;
        
        renderer.render(scene, camera);
      };
      animate();

      const handleResize = () => {
        if (!mountRef.current) return;
        width = mountRef.current.clientWidth;
        height = mountRef.current.clientHeight;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
      };
      window.addEventListener('resize', handleResize);

      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('resize', handleResize);
        if (mountRef.current) mountRef.current.removeChild(renderer.domElement);
      };
    };
    document.head.appendChild(script);
  }, []);

  return <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />;
};
