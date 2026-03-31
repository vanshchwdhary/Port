"use client";

import { Canvas } from "@react-three/fiber";
import { Particles } from "./Particles";
import { Suspense } from "react";
import { Float, Sphere, MeshDistortMaterial } from "@react-three/drei";

export function Scene() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        gl={{ antialias: false, alpha: true }} // Optimize performance
        dpr={[1, 1.5]}
      >
        <fog attach="fog" args={["#050505", 2, 10]} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} color="#8b5cf6" />
        <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#0ea5e9" />

        <Suspense fallback={null}>
          <Particles count={1500} />
          
          {/* Hero Tech Sphere */}
          <Float speed={2} rotationIntensity={1} floatIntensity={2} position={[2, 0, -2]}>
            <Sphere args={[1.5, 64, 64]}>
              <MeshDistortMaterial
                color="#111111"
                envMapIntensity={1}
                clearcoat={1}
                clearcoatRoughness={0.1}
                metalness={0.8}
                roughness={0.2}
                distort={0.4}
                speed={2}
                wireframe={true}
              />
            </Sphere>
          </Float>
        </Suspense>
      </Canvas>
    </div>
  );
}
