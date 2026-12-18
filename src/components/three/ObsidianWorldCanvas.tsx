import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { FloorId } from '../../data/portfolioData';

interface ObsidianWorldCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
  activeFloor: FloorId;
  activeClusterIndex: number;
}

/**
 * Animation 1: Smooth Elevator Camera Flight Rig
 * Interpolates camera vertical elevator shaft position & focal tilt from Lenis scroll progress.
 */
const ElevatorCameraRig: React.FC<{
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}> = ({ scrollProgressRef, pointerRef }) => {
  const { camera } = useThree();
  const targetLook = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((_, delta) => {
    const p = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);
    const targetY = THREE.MathUtils.lerp(0.4, -18.5, p);
    const targetZ = 7.4 - Math.sin(p * Math.PI) * 0.9;
    const mouseOffsetX = pointerRef.current.x * 0.55;
    const mouseOffsetY = pointerRef.current.y * 0.35;

    camera.position.x = THREE.MathUtils.damp(camera.position.x, mouseOffsetX, 4, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY + mouseOffsetY, 5, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 4, delta);

    targetLook.current.x = THREE.MathUtils.damp(targetLook.current.x, pointerRef.current.x * 0.2, 4, delta);
    targetLook.current.y = THREE.MathUtils.damp(targetLook.current.y, targetY - 0.15, 5, delta);
    camera.lookAt(targetLook.current);
  });

  return null;
};

/**
 * Animation 2: Sculptural Obsidian & Glass Core Prism + Orbital Rings (Floor 01-02)
 * Responds to cursor gravity and gently morphs rotation/scale across elevator descent.
 */
const CoreMonolith: React.FC<{
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}> = ({ scrollProgressRef, pointerRef }) => {
  const groupRef = useRef<THREE.Group>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const { viewport } = useThree();

  const isCompact = viewport.width < 6.5;

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const p = scrollProgressRef.current;

    const baseX = isCompact ? 0 : 1.95;
    const baseY = isCompact ? 1.85 : 0.15;

    groupRef.current.position.x = THREE.MathUtils.damp(
      groupRef.current.position.x,
      baseX + pointerRef.current.x * 0.22,
      4,
      delta
    );
    groupRef.current.position.y = THREE.MathUtils.damp(
      groupRef.current.position.y,
      baseY - p * 3.5 + pointerRef.current.y * 0.18,
      4,
      delta
    );

    groupRef.current.rotation.y += delta * 0.22;
    groupRef.current.rotation.x = THREE.MathUtils.damp(
      groupRef.current.rotation.x,
      0.35 + pointerRef.current.y * 0.25,
      4,
      delta
    );

    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y -= delta * 0.45;
      innerCoreRef.current.rotation.z = Math.sin(t * 0.6) * 0.25;
    }

    if (ringARef.current) {
      ringARef.current.rotation.z += delta * 0.3;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z -= delta * 0.24;
    }
  });

  const scale = isCompact ? 0.48 : 1;

  return (
    <group ref={groupRef} scale={scale} position={[1.95, 0.15, 0]}>
      <Float speed={1.5} rotationIntensity={0.18} floatIntensity={0.4}>
        {/* Outer Refracting Glass Cube */}
        <mesh>
          <boxGeometry args={[1.95, 1.95, 1.95]} />
          <meshPhysicalMaterial
            color="#bae6fd"
            transmission={0.86}
            opacity={1}
            transparent
            roughness={0.08}
            metalness={0.12}
            ior={1.52}
            thickness={1.4}
            clearcoat={1}
            clearcoatRoughness={0.06}
          />
        </mesh>

        {/* Precision Wireframe Chamfer Cage */}
        <mesh scale={1.03}>
          <boxGeometry args={[1.95, 1.95, 1.95]} />
          <meshBasicMaterial color="#38BDF8" wireframe transparent opacity={0.22} />
        </mesh>

        {/* Inner Obsidian / Amber Core */}
        <mesh ref={innerCoreRef}>
          <octahedronGeometry args={[0.88, 0]} />
          <meshStandardMaterial
            color="#0f172a"
            metalness={0.92}
            roughness={0.18}
            emissive="#F59E0B"
            emissiveIntensity={0.35}
          />
        </mesh>

        {/* Orbital Glass Ring A */}
        <mesh ref={ringARef} rotation={[Math.PI / 3, 0.35, 0]}>
          <torusGeometry args={[1.95, 0.025, 24, 96]} />
          <meshStandardMaterial
            color="#38BDF8"
            metalness={0.85}
            roughness={0.15}
            emissive="#38BDF8"
            emissiveIntensity={0.55}
          />
        </mesh>

        {/* Orbital Amber Ring B */}
        <mesh ref={ringBRef} rotation={[-Math.PI / 3.2, -0.4, 0.3]}>
          <torusGeometry args={[2.22, 0.018, 24, 96]} />
          <meshStandardMaterial
            color="#F59E0B"
            metalness={0.8}
            roughness={0.2}
            emissive="#F59E0B"
            emissiveIntensity={0.4}
          />
        </mesh>

        {/* Floating Satellite Micro-Prisms */}
        {[
          [1.8, 1.4, -0.6],
          [-1.6, -1.35, 0.7],
          [0.9, -1.75, 1.0],
        ].map((pos, idx) => (
          <mesh key={idx} position={pos as [number, number, number]} rotation={[idx, idx * 0.7, 0]}>
            <octahedronGeometry args={[0.13, 0]} />
            <meshStandardMaterial
              color="#e0f2fe"
              metalness={0.9}
              roughness={0.1}
              emissive={idx === 1 ? '#F59E0B' : '#38BDF8'}
              emissiveIntensity={0.5}
            />
          </mesh>
        ))}
      </Float>
    </group>
  );
};

/**
 * Floor 03: Interactive 3D Modular Tech Cluster
 * Six orbital capability nodes synced with the active Foundry cluster index.
 */
const TechClusterMesh: React.FC<{ activeClusterIndex: number }> = ({ activeClusterIndex }) => {
  const clusterRef = useRef<THREE.Group>(null);
  const { viewport } = useThree();
  const isCompact = viewport.width < 6.5;

  const nodePositions = useMemo(() => {
    return Array.from({ length: 6 }).map((_, i) => {
      const angle = (i / 6) * Math.PI * 2;
      return [Math.cos(angle) * 1.9, Math.sin(angle * 2) * 0.55, Math.sin(angle) * 1.9] as [
        number,
        number,
        number,
      ];
    });
  }, []);

  useFrame((_, delta) => {
    if (!clusterRef.current) return;
    clusterRef.current.rotation.y += delta * 0.18;
  });

  return (
    <group
      ref={clusterRef}
      position={[isCompact ? 0 : -2.25, -8.8, -0.8]}
      scale={isCompact ? 0.65 : 0.9}
    >
      <Float speed={1.2} floatIntensity={0.3}>
        {/* Central Foundry Lattice */}
        <mesh>
          <icosahedronGeometry args={[0.92, 1]} />
          <meshStandardMaterial
            color="#0b1220"
            wireframe
            emissive="#38BDF8"
            emissiveIntensity={0.45}
          />
        </mesh>

        {/* Orbital Capability Satellites */}
        {nodePositions.map((pos, idx) => {
          const isSelected = idx === activeClusterIndex;
          return (
            <mesh key={idx} position={pos} scale={isSelected ? 1.55 : 0.9}>
              <dodecahedronGeometry args={[0.2, 0]} />
              <meshStandardMaterial
                color={isSelected ? '#F59E0B' : '#38BDF8'}
                metalness={0.75}
                roughness={0.2}
                emissive={isSelected ? '#F59E0B' : '#38BDF8'}
                emissiveIntensity={isSelected ? 1.1 : 0.35}
              />
            </mesh>
          );
        })}
      </Float>
    </group>
  );
};

/**
 * Floor 04-05: Spatial Horizon Grid & Pulsing Signal Beacon
 */
const SignalBeaconAndGrid: React.FC = () => {
  const beaconRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!beaconRef.current) return;
    beaconRef.current.rotation.y += delta * 0.35;
    const pulse = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.06;
    beaconRef.current.scale.setScalar(pulse);
  });

  return (
    <group position={[0, -14.5, -1.5]}>
      {/* Perspective Floor Grid */}
      <gridHelper args={[44, 44, '#1e293b', '#0f172a']} position={[0, -4.8, 0]} />

      {/* Floor 05 Signal Beacon Core */}
      <group position={[2.4, -4.2, -0.5]}>
        <mesh ref={beaconRef}>
          <icosahedronGeometry args={[1.05, 2]} />
          <meshStandardMaterial
            color="#0f172a"
            wireframe
            emissive="#10B981"
            emissiveIntensity={0.65}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2.3, 0, 0]}>
          <torusGeometry args={[1.65, 0.02, 16, 80]} />
          <meshStandardMaterial color="#F59E0B" emissive="#F59E0B" emissiveIntensity={0.6} />
        </mesh>
      </group>
    </group>
  );
};

/**
 * Dynamic Ambient Lighting tuned to active Elevator Floor
 */
const FloorLights: React.FC<{ activeFloor: FloorId }> = ({ activeFloor }) => {
  const keyLightRef = useRef<THREE.PointLight>(null);

  useFrame((_, delta) => {
    if (!keyLightRef.current) return;
    const targetColor = new THREE.Color(
      activeFloor === 'foundry' || activeFloor === 'signal'
        ? '#F59E0B'
        : activeFloor === 'works'
          ? '#10B981'
          : '#38BDF8'
    );
    keyLightRef.current.color.lerp(targetColor, Math.min(1, delta * 3));
  });

  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[5, 8, 6]} intensity={1.4} color="#e0f2fe" />
      <pointLight ref={keyLightRef} position={[3, 2, 4]} intensity={4.5} distance={22} color="#38BDF8" />
      <pointLight position={[-4, -6, 3]} intensity={2.4} distance={20} color="#F59E0B" />
    </>
  );
};

class WebGLErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export const ObsidianWorldCanvas: React.FC<ObsidianWorldCanvasProps> = ({
  scrollProgressRef,
  activeFloor,
  activeClusterIndex,
}) => {
  const pointerRef = useRef({ x: 0, y: 0 });
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('webgl2') || canvas.getContext('webgl');
      if (!ctx) setWebglSupported(false);
    } catch {
      setWebglSupported(false);
    }

    const handlePointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  const cssFallback = (
    <div className="fixed inset-0 z-0 pointer-events-none bg-[#050508] architectural-grid">
      <div className="absolute top-[-10%] right-[10%] w-[520px] h-[520px] rounded-full bg-sky-500/10 blur-[130px]" />
      <div className="absolute bottom-[-10%] left-[5%] w-[460px] h-[460px] rounded-full bg-amber-500/10 blur-[140px]" />
    </div>
  );

  if (!webglSupported) return cssFallback;

  return (
    <WebGLErrorBoundary fallback={cssFallback}>
      <div className="fixed inset-0 z-0 pointer-events-none">
        {/* Atmospheric backdrop glow */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 72% 35%, rgba(56, 189, 248, 0.09), transparent 45%), radial-gradient(circle at 22% 75%, rgba(245, 158, 11, 0.06), transparent 45%), #050508',
          }}
        />
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0.4, 7.4], fov: 46, near: 0.1, far: 60 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener('webglcontextlost', (event) => {
              event.preventDefault();
              setWebglSupported(false);
            });
          }}
        >
          <fog attach="fog" args={['#050508', 9, 28]} />
          <FloorLights activeFloor={activeFloor} />
          <ElevatorCameraRig scrollProgressRef={scrollProgressRef} pointerRef={pointerRef} />
          <CoreMonolith scrollProgressRef={scrollProgressRef} pointerRef={pointerRef} />
          <TechClusterMesh activeClusterIndex={activeClusterIndex} />
          <SignalBeaconAndGrid />
          <Sparkles
            count={65}
            scale={[18, 28, 10]}
            position={[0, -9, -2]}
            size={1.6}
            speed={0.25}
            opacity={0.45}
            color="#bae6fd"
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
};
