import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Float, Lightformer, Line, RoundedBox, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { FloorId } from '../../data/portfolioData';

interface ObsidianWorldCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
  activeFloor: FloorId;
  activeClusterIndex: number;
}

/**
 * Procedural soft radial glow texture for volumetric core lighting without post-processing bloat.
 */
function createGlowTexture(innerColor: string, midColor: string): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const gradient = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, innerColor);
    gradient.addColorStop(0.35, midColor);
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Smooth Elevator Camera Flight Rig
 */
const ElevatorCameraRig: React.FC<{
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  activeFloor: FloorId;
}> = ({ scrollProgressRef, pointerRef, activeFloor }) => {
  const { camera } = useThree();
  const targetLook = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((_, delta) => {
    const p = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);
    const targetY = THREE.MathUtils.lerp(0.25, -19.2, p);
    const floorZOffset = activeFloor === 'works' ? 8.35 : activeFloor === 'foundry' ? 7.95 : 7.65;
    const targetZ = floorZOffset - Math.sin(p * Math.PI) * 0.45;
    const mouseOffsetX = pointerRef.current.x * 0.42;
    const mouseOffsetY = pointerRef.current.y * 0.25;

    camera.position.x = THREE.MathUtils.damp(camera.position.x, mouseOffsetX, 4, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY + mouseOffsetY, 5, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 4, delta);

    targetLook.current.x = THREE.MathUtils.damp(targetLook.current.x, pointerRef.current.x * 0.16, 4, delta);
    targetLook.current.y = THREE.MathUtils.damp(targetLook.current.y, targetY - 0.12, 5, delta);
    camera.lookAt(targetLook.current);
  });

  return null;
};

/**
 * Hollow Beveled Glass & Chrome Architectural Monolith (Floor 01-02)
 * Zero ring clipping + obsidian mirror core + additive volumetric amber/ice light sprites + glass micro-cubes.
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

  const amberGlowTex = useMemo(
    () => createGlowTexture('rgba(251, 191, 36, 0.92)', 'rgba(245, 158, 11, 0.28)'),
    []
  );
  const iceGlowTex = useMemo(
    () => createGlowTexture('rgba(125, 211, 252, 0.65)', 'rgba(56, 189, 248, 0.16)'),
    []
  );

  const beams = useMemo(() => {
    const s = 0.84;
    const len = s * 2 + 0.26;
    const thick = 0.28;
    const list: { pos: [number, number, number]; args: [number, number, number] }[] = [];

    for (const x of [-s, s]) {
      for (const z of [-s, s]) {
        list.push({ pos: [x, 0, z], args: [thick, len, thick] });
      }
    }
    for (const y of [-s, s]) {
      for (const z of [-s, s]) {
        list.push({ pos: [0, y, z], args: [len, thick, thick] });
      }
    }
    for (const x of [-s, s]) {
      for (const y of [-s, s]) {
        list.push({ pos: [x, y, 0], args: [thick, thick, len] });
      }
    }
    return list;
  }, []);

  const ribs = useMemo(() => [-0.45, -0.25, -0.05, 0.15, 0.35, 0.55], []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const p = scrollProgressRef.current;

    const baseX = isCompact ? 0 : 1.55;
    const baseY = isCompact ? 1.82 : 0.12;

    groupRef.current.position.x = THREE.MathUtils.damp(
      groupRef.current.position.x,
      baseX + pointerRef.current.x * 0.2,
      6,
      delta
    );
    groupRef.current.position.y = THREE.MathUtils.damp(
      groupRef.current.position.y,
      baseY - p * 3.2 + pointerRef.current.y * 0.16,
      5,
      delta
    );

    groupRef.current.rotation.y += delta * 0.16;
    groupRef.current.rotation.x = THREE.MathUtils.damp(
      groupRef.current.rotation.x,
      0.42 + pointerRef.current.y * 0.22,
      4,
      delta
    );
    groupRef.current.rotation.z = THREE.MathUtils.damp(
      groupRef.current.rotation.z,
      -0.2 + pointerRef.current.x * 0.12,
      4,
      delta
    );

    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y -= delta * 0.35;
      innerCoreRef.current.rotation.x = Math.sin(t * 0.5) * 0.25;
    }
    if (ringARef.current) ringARef.current.rotation.z += delta * 0.2;
    if (ringBRef.current) ringBRef.current.rotation.z -= delta * 0.16;
  });

  const scale = isCompact ? 0.44 : 0.88;

  return (
    <group ref={groupRef} scale={scale} position={[1.55, 0.12, 0]}>
      <Float speed={1.3} rotationIntensity={0.12} floatIntensity={0.28}>
        {/* Volumetric Ice & Amber Light Halos */}
        <sprite scale={[5.6, 5.6, 1]} position={[0, 0, -0.4]}>
          <spriteMaterial
            map={iceGlowTex}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            opacity={0.75}
          />
        </sprite>
        <sprite scale={[2.45, 2.45, 1]} position={[0.1, -0.1, 0]}>
          <spriteMaterial
            map={amberGlowTex}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            opacity={0.85}
          />
        </sprite>

        {/* Hollow Architectural Glass & Brushed Chrome Frame */}
        {beams.map((beam, i) => (
          <RoundedBox
            key={i}
            args={beam.args}
            radius={0.045}
            smoothness={4}
            position={beam.pos}
          >
            <meshPhysicalMaterial
              color={i % 3 === 0 ? '#cbd5e1' : '#e0f2fe'}
              metalness={i % 3 === 0 ? 0.88 : 0.15}
              roughness={i % 3 === 0 ? 0.12 : 0.05}
              transmission={i % 3 === 0 ? 0 : 0.78}
              ior={1.55}
              thickness={0.9}
              clearcoat={1}
              clearcoatRoughness={0.04}
              envMapIntensity={2.1}
            />
          </RoundedBox>
        ))}

        {/* Ribbed Crystal Side Fins */}
        {ribs.map((offset, idx) => (
          <mesh key={idx} position={[0.88, offset, 0.72]}>
            <boxGeometry args={[0.055, 0.045, 0.34]} />
            <meshPhysicalMaterial
              color="#bae6fd"
              transmission={0.88}
              roughness={0.04}
              ior={1.62}
              thickness={0.5}
              envMapIntensity={2.2}
            />
          </mesh>
        ))}

        {/* Inner Tinted Glass Window Cube */}
        <mesh>
          <boxGeometry args={[1.34, 1.34, 1.34]} />
          <meshPhysicalMaterial
            color="#93c5fd"
            transmission={0.92}
            transparent
            opacity={0.35}
            roughness={0.04}
            ior={1.48}
            thickness={0.35}
            envMapIntensity={1.6}
          />
        </mesh>

        {/* Dark Polished Obsidian Mirror Core (replaces flat yellow block) */}
        <mesh ref={innerCoreRef}>
          <octahedronGeometry args={[0.52, 0]} />
          <meshPhysicalMaterial
            color="#090d16"
            metalness={0.96}
            roughness={0.08}
            clearcoat={1}
            clearcoatRoughness={0.05}
            emissive="#f59e0b"
            emissiveIntensity={0.28}
            envMapIntensity={2.4}
          />
        </mesh>

        <pointLight position={[0.25, -0.25, 0.25]} intensity={3.8} distance={3.5} color="#f59e0b" />
        <pointLight position={[-0.35, 0.45, 0.35]} intensity={2.8} distance={4.2} color="#38bdf8" />

        {/* Orbital Glass Ring A — Clear of all cube corners (radius 2.02 > corner 1.66) */}
        <mesh ref={ringARef} rotation={[Math.PI / 3.1, 0.44, 0.12]}>
          <torusGeometry args={[2.02, 0.022, 24, 128]} />
          <meshPhysicalMaterial
            color="#bae6fd"
            metalness={0.45}
            roughness={0.06}
            transmission={0.45}
            clearcoat={1}
            emissive="#38bdf8"
            emissiveIntensity={0.35}
            envMapIntensity={2.2}
          />
        </mesh>

        {/* Orbital Glass Ring B — Outer counter-tilted ring (radius 2.18) */}
        <mesh ref={ringBRef} rotation={[-Math.PI / 3.3, -0.46, 0.38]}>
          <torusGeometry args={[2.18, 0.015, 24, 128]} />
          <meshPhysicalMaterial
            color="#e2e8f0"
            metalness={0.65}
            roughness={0.08}
            transmission={0.35}
            clearcoat={1}
            emissive="#7dd3fc"
            emissiveIntensity={0.22}
            envMapIntensity={2.1}
          />
        </mesh>

        {/* Translucent Beveled Glass Micro-Cubes orbiting outside rings */}
        {[
          [1.68, 1.48, -0.25],
          [-1.58, -1.42, 0.35],
        ].map((pos, idx) => (
          <RoundedBox
            key={idx}
            args={[0.22, 0.22, 0.22]}
            radius={0.03}
            smoothness={3}
            position={pos as [number, number, number]}
            rotation={[0.6, 0.8, idx]}
          >
            <meshPhysicalMaterial
              color="#e0f2fe"
              transmission={0.85}
              roughness={0.04}
              metalness={0.12}
              ior={1.6}
              thickness={0.45}
              clearcoat={1}
              envMapIntensity={2.4}
            />
          </RoundedBox>
        ))}
      </Float>
    </group>
  );
};

/**
 * Floor 03: Interactive 3D Modular Tech Cluster with glowing node spokes
 */
const TechClusterMesh: React.FC<{
  activeClusterIndex: number;
  activeFloor: FloorId;
}> = ({ activeClusterIndex, activeFloor }) => {
  const clusterRef = useRef<THREE.Group>(null);
  const { viewport } = useThree();
  const isCompact = viewport.width < 6.5;

  const nodePositions = useMemo(() => {
    return Array.from({ length: 6 }).map((_, i) => {
      const angle = (i / 6) * Math.PI * 2;
      return [Math.cos(angle) * 1.65, Math.sin(angle * 2) * 0.4, Math.sin(angle) * 1.65] as [
        number,
        number,
        number,
      ];
    });
  }, []);

  useFrame((_, delta) => {
    if (!clusterRef.current) return;
    clusterRef.current.rotation.y += delta * 0.16;

    const baseScale = isCompact ? 0.52 : 0.82;
    const hideForLowerFloors = activeFloor === 'works' || activeFloor === 'signal' ? 0.001 : baseScale;
    const nextScale = THREE.MathUtils.damp(clusterRef.current.scale.x, hideForLowerFloors, 6, delta);
    clusterRef.current.scale.setScalar(nextScale);

    const targetX = isCompact ? 0 : -2.45;
    clusterRef.current.position.x = THREE.MathUtils.damp(clusterRef.current.position.x, targetX, 6, delta);
  });

  return (
    <group
      ref={clusterRef}
      position={[isCompact ? 0 : -2.45, -7.85, -1.0]}
      scale={isCompact ? 0.52 : 0.82}
    >
      <Float speed={1.2} floatIntensity={0.22}>
        <mesh>
          <icosahedronGeometry args={[0.78, 1]} />
          <meshStandardMaterial
            color="#0f172a"
            metalness={0.85}
            roughness={0.18}
            wireframe
            emissive="#38BDF8"
            emissiveIntensity={0.55}
          />
        </mesh>

        <mesh rotation={[Math.PI / 2.2, 0.2, 0]}>
          <torusGeometry args={[1.65, 0.012, 16, 96]} />
          <meshStandardMaterial
            color="#38BDF8"
            transparent
            opacity={0.35}
            emissive="#38BDF8"
            emissiveIntensity={0.35}
          />
        </mesh>

        {nodePositions.map((pos, idx) => {
          const isSelected = idx === activeClusterIndex;
          return (
            <React.Fragment key={idx}>
              <Line
                points={[[0, 0, 0], pos]}
                color={isSelected ? '#F59E0B' : '#38BDF8'}
                transparent
                opacity={isSelected ? 0.85 : 0.22}
                lineWidth={isSelected ? 2 : 1}
              />
              <mesh position={pos} scale={isSelected ? 1.55 : 0.88}>
                <dodecahedronGeometry args={[0.2, 0]} />
                <meshPhysicalMaterial
                  color={isSelected ? '#F59E0B' : '#bae6fd'}
                  metalness={0.75}
                  roughness={0.1}
                  clearcoat={1}
                  emissive={isSelected ? '#F59E0B' : '#38BDF8'}
                  emissiveIntensity={isSelected ? 1.15 : 0.35}
                  envMapIntensity={2}
                />
              </mesh>
            </React.Fragment>
          );
        })}
      </Float>
    </group>
  );
};

/**
 * Floor 04-05: Perspective Grid Floor & Centered/Responsive Signal Beacon
 */
const SignalBeaconAndGrid: React.FC = () => {
  const beaconRef = useRef<THREE.Mesh>(null);
  const { viewport } = useThree();
  const isCompact = viewport.width < 6.5;

  const beaconGlow = useMemo(
    () => createGlowTexture('rgba(16, 185, 129, 0.7)', 'rgba(56, 189, 248, 0.15)'),
    []
  );

  useFrame((state, delta) => {
    if (!beaconRef.current) return;
    beaconRef.current.rotation.y += delta * 0.32;
    const pulse = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.05;
    beaconRef.current.scale.setScalar(pulse);
  });

  return (
    <group position={[0, -14.8, -1.5]}>
      {/* Floor 04 Architectural Perspective Grid */}
      <gridHelper args={[52, 40, '#1e3a5f', '#0d1524']} position={[0, -1.2, 0]} />
      {/* Floor 05 Horizon Grid */}
      <gridHelper args={[48, 38, '#1e293b', '#0b101b']} position={[0, -5.2, 0]} />

      <group
        position={isCompact ? [0, -4.4, -2.2] : [2.2, -4.4, -0.5]}
        scale={isCompact ? 0.55 : 1}
      >
        <sprite scale={[3.4, 3.4, 1]}>
          <spriteMaterial
            map={beaconGlow}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            opacity={0.65}
          />
        </sprite>
        <mesh ref={beaconRef}>
          <icosahedronGeometry args={[0.95, 2]} />
          <meshStandardMaterial
            color="#0f172a"
            wireframe
            emissive="#10B981"
            emissiveIntensity={0.7}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2.3, 0, 0]}>
          <torusGeometry args={[1.45, 0.018, 16, 80]} />
          <meshStandardMaterial color="#F59E0B" emissive="#F59E0B" emissiveIntensity={0.65} />
        </mesh>
      </group>
    </group>
  );
};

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
      <ambientLight intensity={0.35} />
      <directionalLight position={[5, 8, 6]} intensity={1.9} color="#e0f2fe" />
      <directionalLight position={[-6, -4, 4]} intensity={0.9} color="#fde68a" />
      <pointLight ref={keyLightRef} position={[3, 2, 4]} intensity={4.2} distance={24} color="#38BDF8" />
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
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 66% 48%, rgba(56, 189, 248, 0.14), transparent 36%), radial-gradient(circle at 68% 52%, rgba(245, 158, 11, 0.08), transparent 24%), #050508',
          }}
        />
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0.25, 7.65], fov: 44, near: 0.1, far: 60 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener('webglcontextlost', (event) => {
              event.preventDefault();
              setWebglSupported(false);
            });
          }}
        >
          <fog attach="fog" args={['#050508', 10, 30]} />

          <Environment resolution={256}>
            <group rotation={[-Math.PI / 3, 0, 1]}>
              <Lightformer
                form="rect"
                intensity={3.5}
                color="#e0f2fe"
                position={[0, 5, -4]}
                scale={[10, 3, 1]}
              />
              <Lightformer
                form="rect"
                intensity={2.6}
                color="#38bdf8"
                position={[-6, 2, 2]}
                scale={[6, 4, 1]}
                target={[0, 0, 0]}
              />
              <Lightformer
                form="rect"
                intensity={2.4}
                color="#f59e0b"
                position={[6, -3, 2]}
                scale={[5, 3, 1]}
                target={[0, 0, 0]}
              />
              <Lightformer
                form="ring"
                intensity={1.7}
                color="#ffffff"
                position={[0, 0, 6]}
                scale={4}
              />
            </group>
          </Environment>

          <FloorLights activeFloor={activeFloor} />
          <ElevatorCameraRig
            scrollProgressRef={scrollProgressRef}
            pointerRef={pointerRef}
            activeFloor={activeFloor}
          />
          <CoreMonolith scrollProgressRef={scrollProgressRef} pointerRef={pointerRef} />
          <TechClusterMesh activeClusterIndex={activeClusterIndex} activeFloor={activeFloor} />
          <SignalBeaconAndGrid />
          <Sparkles
            count={55}
            scale={[18, 28, 10]}
            position={[0, -9, -2]}
            size={1.4}
            speed={0.22}
            opacity={0.4}
            color="#bae6fd"
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
};
