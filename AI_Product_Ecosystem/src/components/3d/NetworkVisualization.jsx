import React, { useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sphere, Line, Html } from '@react-three/drei';
import * as THREE from 'three';

const Nodes = () => {
  const nodes = [
    { id: 1, position: [-2, 1, 0], label: 'AI Modeling', color: '#B45309' },
    { id: 2, position: [2, 1, 0], label: 'MLOps',       color: '#D97706' },
    { id: 3, position: [0, -1, 2], label: 'Deployment', color: '#F59E0B' },
    { id: 4, position: [0, 1.5, -1], label: 'Collaboration', color: '#FBBF24' },
    { id: 5, position: [-1.5, -0.5, -1.5], label: 'Monitoring', color: '#FDE047' },
    { id: 6, position: [1.5, -0.5, -1.5], label: 'DevOps', color: '#FEF08A' },
  ];

  const connections = [
    [0, 1], [0, 2], [0, 3], [1, 2], [1, 5], [2, 4], [3, 4], [3, 5], [4, 5]
  ];

  const points = nodes.map(n => new THREE.Vector3(n.position[0], n.position[1], n.position[2]));

  return (
    <>
      {connections.map(([i, j], idx) => (
        <Line
          key={idx}
          points={[points[i], points[j]]}
          color="#9CA3AF"
          lineWidth={1.5}
          transparent
          opacity={0.5}
        />
      ))}
      {nodes.map((node) => (
        <group key={node.id} position={node.position}>
          <Sphere args={[0.28, 32, 32]}>
            <meshStandardMaterial
              color={node.color}
              emissive={node.color}
              emissiveIntensity={0.4}
            />
          </Sphere>
          <Html distanceFactor={8}>
            <div className="bg-amber-900/70 text-white text-[10px] rounded px-2 py-0.5 whitespace-nowrap backdrop-blur-sm shadow-sm">
              {node.label}
            </div>
          </Html>
        </group>
      ))}
    </>
  );
};

const FloatingParticles = () => {
  const particleCount = 200;
  const positions = useMemo(() => {
    const arr = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 12;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 8;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    return arr;
  }, []);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#F59E0B"
        size={0.05}
        transparent
        opacity={0.5}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

export default function NetworkVisualization({ staticMode = false }) {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [5, 3, 5], fov: 45 }}
        style={{ background: 'transparent' }}   // blends with hero card
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[3, 4, 2]} intensity={1.2} />
        <pointLight position={[0, 2, 0]} intensity={0.6} color="#FFFBEB" />

        <Nodes />
        <FloatingParticles />

        {staticMode ? (
          // No controls at all – completely frozen
          <></>
        ) : (
          // Gentle auto-rotate, but zoom & pan disabled
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.5}
          />
        )}
      </Canvas>
    </div>
  );
}