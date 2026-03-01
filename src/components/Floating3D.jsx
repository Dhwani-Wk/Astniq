import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Edges } from '@react-three/drei';

function PrimitiveShape({ shapeType, color, strokeColor, rotateSpeed }) {
  const meshRef = useRef();

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * rotateSpeed[0];
      meshRef.current.rotation.y += delta * rotateSpeed[1];
    }
  });

  return (
    <mesh ref={meshRef}>
      {shapeType === 'icosahedron' && <icosahedronGeometry args={[2, 0]} />}
      {shapeType === 'torus' && <torusKnotGeometry args={[1.2, 0.4, 64, 8]} />}
      {shapeType === 'box' && <boxGeometry args={[2.5, 2.5, 2.5]} />}
      
      {/* Flat base color mimicking flat 2D style */}
      <meshBasicMaterial color={color} />
      
      {/* Harsh black borders mimicking brutalist strokes */}
      <Edges scale={1} color={strokeColor} threshold={15} />
    </mesh>
  );
}

const Floating3D = ({ 
    shapeType = 'icosahedron', 
    color = '#2D5BFF', 
    strokeColor = '#000000',
    rotateSpeed = [0.2, 0.3],
    className = "" 
}) => {
  return (
    <div className={`pointer-events-none transform-gpu ${className}`}>
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }} dpr={[1, 2]}>
        <PrimitiveShape 
          shapeType={shapeType} 
          color={color} 
          strokeColor={strokeColor} 
          rotateSpeed={rotateSpeed} 
        />
      </Canvas>
    </div>
  );
};

export default Floating3D;
