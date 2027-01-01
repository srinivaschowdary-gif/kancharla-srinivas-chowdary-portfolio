
import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

function GlassOrb() {
  const orbRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (orbRef.current) {
      orbRef.current.rotation.y += delta * 0.18;
      orbRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.12;

      orbRef.current.position.x =
        THREE.MathUtils.lerp(
          orbRef.current.position.x,
          state.pointer.x * 0.18,
          0.04
        );

      orbRef.current.position.y =
        THREE.MathUtils.lerp(
          orbRef.current.position.y,
          state.pointer.y * 0.12,
          0.04
        );
    }

    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.12;
    }
  });

  return (
    <group>
      {/* Main glass sphere */}
      <mesh ref={orbRef}>
        <sphereGeometry args={[1.35, 96, 96]} />
        <meshPhysicalMaterial
          color="#B78AFF"
          metalness={0.15}
          roughness={0.08}
          transmission={0.92}
          thickness={1.8}
          ior={1.35}
          transparent
          opacity={0.95}
          clearcoat={1}
          clearcoatRoughness={0.05}
          envMapIntensity={1.5}
        />
      </mesh>

      {/* Inner glowing core */}
      <mesh scale={0.62}>
        <sphereGeometry args={[1.35, 64, 64]} />
        <meshBasicMaterial
          color="#8B5CF6"
          transparent
          opacity={0.2}
        />
      </mesh>

      {/* Orbital ring */}
      <mesh ref={ringRef} rotation={[1.1, 0.3, 0]}>
        <torusGeometry args={[1.85, 0.012, 16, 160]} />
        <meshBasicMaterial
          color="#C084FC"
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* Second orbital ring */}
      <mesh rotation={[0.5, 1.1, 0.8]}>
        <torusGeometry args={[2.0, 0.008, 12, 160]} />
        <meshBasicMaterial
          color="#8B5CF6"
          transparent
          opacity={0.5}
        />
      </mesh>
    </group>
  );
}

function OrbContents() {
  return (
    <>
      <ambientLight intensity={1.5} />

      <pointLight
        position={[4, 4, 5]}
        intensity={35}
        color="#C084FC"
      />

      <pointLight
        position={[-4, -2, 3]}
        intensity={25}
        color="#7C3AED"
      />

      <pointLight
        position={[0, 3, -4]}
        intensity={20}
        color="#FFFFFF"
      />

      <Float
        speed={1.5}
        rotationIntensity={0.15}
        floatIntensity={0.35}
      >
        <GlassOrb />
      </Float>

      <Sparkles
        count={100}
        scale={5}
        size={2}
        speed={0.4}
        color="#C084FC"
        opacity={0.8}
      />
    </>
  );
}

export default function OrbScene() {
  return (
    <div className="h-full w-full">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 40 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <Suspense fallback={null}>
          <OrbContents />
        </Suspense>
      </Canvas>
    </div>
  );
}
