'use client';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, TorusKnot } from '@react-three/drei';

export function HeroScene() {
  return (
    <div className="h-[400px] w-full">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
        <TorusKnot args={[1, 0.4, 128, 32]}>
          <meshStandardMaterial color="#10b981" roughness={0.3} metalness={0.8} />
        </TorusKnot>
        <OrbitControls enableZoom={false} autoRotate />
      </Canvas>
    </div>
  );
}