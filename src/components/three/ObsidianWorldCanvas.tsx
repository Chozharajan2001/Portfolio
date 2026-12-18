import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Float, Lightformer, Line, RoundedBox, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { FloorId } from '../../data/portfolioData';

interface ObsidianWorldCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
  activeFloor: FloorId;
  activeClusterIndex: number;
  onSceneReady?: () => void;
}

function createGlowTexture(innerColor: string, midColor: string): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const gradient = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, innerColor);
    gradient.addColorStop(0.38, midColor);
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Fires once after the first WebGL frame actually paints.
 */
const FirstFrameSignal: React.FC<{ onReady?: () => void }> = ({ onReady }) => {
  const firedRef = useRef(false);
  useFrame(() => {
    if (!firedRef.current) {
      firedRef.current = true;
      onReady?.();
    }
  });
  return null;
};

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
    const targetY = THREE.MathUtils.lerp(0.2, -19.0, p);
    const floorZOffset = activeFloor === 'works' ? 8.4 : activeFloor === 'foundry' ? 8.0 : 7.65;
    const targetZ = floorZOffset - Math.sin(p * Math.PI) * 0.4;
    const mouseOffsetX = pointerRef.current.x * 0.4;
    const mouseOffsetY = pointerRef.current.y * 0.24;

    camera.position.x = THREE.MathUtils.damp(camera.position.x, mouseOffsetX, 4, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY + mouseOffsetY, 5, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 4, delta);

    targetLook.current.x = THREE.MathUtils.damp(targetLook.current.x, pointerRef.current.x * 0.14, 4, delta);
    targetLook.current.y = THREE.MathUtils.damp(targetLook.current.y, targetY - 0.1, 5, delta);
    camera.lookAt(targetLook.current);
  });

  return null;
};

/**
 * Floor 01 Core Prism: Smoothly scales away once user enters Floor 02+
 * so it never hangs down behind Floor 02's header.
 */
const CoreMonolith: React.FC<{
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  activeFloor: FloorId;
}> = ({ scrollProgressRef, pointerRef, activeFloor }) => {
  const groupRef = useRef<THREE.Group>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const { viewport } = useThree();

  const isCompact = viewport.width < 6.5;

  const violetGlowTex = useMemo(
    () => createGlowTexture('rgba(167, 139, 250, 0.72)', 'rgba(34, 211, 238, 0.2)'),
    []
  );
  const amberGlowTex = useMemo(
    () => createGlowTexture('rgba(251, 191, 36, 0.85)', 'rgba(245, 158, 11, 0.22)'),
    []
  );

  const beams = useMemo(() => {
    const s = 0.84;
    const len = s * 2 + 0.26;
    const thick = 0.28;
    const list: { pos: [number, number, number]; args: [number, number, number] }[] = [];

    for (const x of [-s, s]) {
      for (const z of [-s, s]) list.push({ pos: [x, 0, z], args: [thick, len, thick] });
    }
    for (const y of [-s, s]) {
      for (const z of [-s, s]) list.push({ pos: [0, y, z], args: [len, thick, thick] });
    }
    for (const x of [-s, s]) {
      for (const y of [-s, s]) list.push({ pos: [x, y, 0], args: [thick, thick, len] });
    }
    return list;
  }, []);

  const ribs = useMemo(() => [-0.45, -0.25, -0.05, 0.15, 0.35, 0.55], []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const p = scrollProgressRef.current;

    const baseX = isCompact ? 0 : 1.55;
    const baseY = isCompact ? 1.88 : 0.12;

    groupRef.current.position.x = THREE.MathUtils.damp(
      groupRef.current.position.x,
      baseX + pointerRef.current.x * 0.2,
      6,
      delta
    );
    groupRef.current.position.y = THREE.MathUtils.damp(
      groupRef.current.position.y,
      baseY - p * 1.4 + pointerRef.current.y * 0.15,
      5,
      delta
    );

    const targetScale =
      activeFloor === 'arrival' && p < 0.17 ? (isCompact ? 0.43 : 0.88) : 0.001;
    const nextScale = THREE.MathUtils.damp(groupRef.current.scale.x, targetScale, 7, delta);
    groupRef.current.scale.setScalar(nextScale);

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
    if (ringARef.current) ringARef.current.rotation.z += delta * 0.22;
    if (ringBRef.current) ringBRef.current.rotation.z -= delta * 0.18;
  });

  return (
    <group ref={groupRef} scale={isCompact ? 0.43 : 0.88} position={[1.55, 0.12, 0]}>
      <Float speed={1.3} rotationIntensity={0.12} floatIntensity={0.28}>
        <sprite scale={[6.0, 6.0, 1]} position={[0, 0, -0.4]}>
          <spriteMaterial
            map={violetGlowTex}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            opacity={0.78}
          />
        </sprite>
        <sprite scale={[2.45, 2.45, 1]} position={[0.1, -0.1, 0]}>
          <spriteMaterial
            map={amberGlowTex}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            opacity={0.75}
          />
        </sprite>

        {beams.map((beam, i) => (
          <RoundedBox
            key={i}
            args={beam.args}
            radius={0.045}
            smoothness={4}
            position={beam.pos}
          >
            <meshPhysicalMaterial
              color={i % 3 === 0 ? '#ddd6fe' : '#cffafe'}
              metalness={i % 3 === 0 ? 0.88 : 0.15}
              roughness={i % 3 === 0 ? 0.12 : 0.05}
              transmission={i % 3 === 0 ? 0 : 0.78}
              ior={1.55}
              thickness={0.9}
              clearcoat={1}
              clearcoatRoughness={0.04}
              envMapIntensity={2.2}
            />
          </RoundedBox>
        ))}

        {ribs.map((offset, idx) => (
          <mesh key={idx} position={[0.88, offset, 0.72]}>
            <boxGeometry args={[0.055, 0.045, 0.34]} />
            <meshPhysicalMaterial
              color="#a5f3fc"
              transmission={0.88}
              roughness={0.04}
              ior={1.62}
              thickness={0.5}
              envMapIntensity={2.2}
            />
          </mesh>
        ))}

        <mesh>
          <boxGeometry args={[1.34, 1.34, 1.34]} />
          <meshPhysicalMaterial
            color="#a78bfa"
            transmission={0.92}
            transparent
            opacity={0.32}
            roughness={0.04}
            ior={1.48}
            thickness={0.35}
            envMapIntensity={1.6}
          />
        </mesh>

        <mesh ref={innerCoreRef}>
          <octahedronGeometry args={[0.52, 0]} />
          <meshPhysicalMaterial
            color="#0b1020"
            metalness={0.96}
            roughness={0.08}
            clearcoat={1}
            emissive="#f59e0b"
            emissiveIntensity={0.32}
            envMapIntensity={2.4}
          />
        </mesh>

        <pointLight position={[0.25, -0.25, 0.25]} intensity={3.8} distance={3.5} color="#fbbf24" />
        <pointLight position={[-0.35, 0.45, 0.35]} intensity={3.2} distance={4.4} color="#22d3ee" />

        <mesh ref={ringARef} rotation={[Math.PI / 3.1, 0.44, 0.12]}>
          <torusGeometry args={[2.02, 0.022, 24, 128]} />
          <meshPhysicalMaterial
            color="#67e8f9"
            metalness={0.45}
            roughness={0.06}
            transmission={0.45}
            clearcoat={1}
            emissive="#22d3ee"
            emissiveIntensity={0.45}
            envMapIntensity={2.2}
          />
        </mesh>

        <mesh ref={ringBRef} rotation={[-Math.PI / 3.3, -0.46, 0.38]}>
          <torusGeometry args={[2.18, 0.015, 24, 128]} />
          <meshPhysicalMaterial
            color="#ddd6fe"
            metalness={0.65}
            roughness={0.08}
            transmission={0.35}
            clearcoat={1}
            emissive="#a78bfa"
            emissiveIntensity={0.35}
            envMapIntensity={2.1}
          />
        </mesh>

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
 * Floor 03 Foundry Reactor: Dedicated left-column stage window (desktop only),
 * scaling cleanly to 0 when leaving Foundry or on compact viewports so it never overlaps text.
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
      return [Math.cos(angle) * 1.55, Math.sin(angle * 2) * 0.35, Math.sin(angle) * 1.55] as [
        number,
        number,
        number,
      ];
    });
  }, []);

  useFrame((_, delta) => {
    if (!clusterRef.current) return;
    clusterRef.current.rotation.y += delta * 0.22;

    const visibleOnFoundry = !isCompact && activeFloor === 'foundry';
    const targetScale = visibleOnFoundry ? 0.82 : 0.001;
    const nextScale = THREE.MathUtils.damp(clusterRef.current.scale.x, targetScale, 7, delta);
    clusterRef.current.scale.setScalar(nextScale);
  });

  return (
    <group ref={clusterRef} position={[-2.78, -9.25, -0.4]} scale={0.001}>
      <Float speed={1.2} floatIntensity={0.2}>
        <mesh>
          <icosahedronGeometry args={[0.78, 1]} />
          <meshStandardMaterial
            color="#0f172a"
            metalness={0.88}
            roughness={0.16}
            wireframe
            emissive="#A78BFA"
            emissiveIntensity={0.75}
          />
        </mesh>

        <mesh rotation={[Math.PI / 2.2, 0.2, 0]}>
          <torusGeometry args={[1.55, 0.015, 16, 96]} />
          <meshStandardMaterial
            color="#22D3EE"
            transparent
            opacity={0.45}
            emissive="#22D3EE"
            emissiveIntensity={0.45}
          />
        </mesh>

        {nodePositions.map((pos, idx) => {
          const isSelected = idx === activeClusterIndex;
          return (
            <React.Fragment key={idx}>
              <Line
                points={[[0, 0, 0], pos]}
                color={isSelected ? '#FBBF24' : '#22D3EE'}
                transparent
                opacity={isSelected ? 0.95 : 0.28}
                lineWidth={isSelected ? 2.2 : 1}
              />
              <mesh position={pos} scale={isSelected ? 1.55 : 0.9}>
                <dodecahedronGeometry args={[0.2, 0]} />
                <meshPhysicalMaterial
                  color={isSelected ? '#FBBF24' : '#a5f3fc'}
                  metalness={0.75}
                  roughness={0.1}
                  clearcoat={1}
                  emissive={isSelected ? '#FBBF24' : '#22D3EE'}
                  emissiveIntensity={isSelected ? 1.2 : 0.4}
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
 * Floor 04 Grid & Floor 05 Unobstructed Signal Beacon
 * Beacon scales smoothly into the dedicated top-right stage on Floor 05 (desktop)
 * instead of sitting trapped behind foreground contact cards.
 */
const SignalBeaconAndGrid: React.FC<{ activeFloor: FloorId }> = ({ activeFloor }) => {
  const beaconGroupRef = useRef<THREE.Group>(null);
  const beaconRef = useRef<THREE.Mesh>(null);
  const { viewport } = useThree();
  const isCompact = viewport.width < 6.5;

  const beaconGlow = useMemo(
    () => createGlowTexture('rgba(34, 211, 238, 0.72)', 'rgba(167, 139, 250, 0.22)'),
    []
  );

  useFrame((state, delta) => {
    if (beaconRef.current) {
      beaconRef.current.rotation.y += delta * 0.35;
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 2.2) * 0.05;
      beaconRef.current.scale.setScalar(pulse);
    }
    if (beaconGroupRef.current) {
      const showBeacon = !isCompact && activeFloor === 'signal';
      const targetScale = showBeacon ? 0.95 : 0.001;
      const nextScale = THREE.MathUtils.damp(beaconGroupRef.current.scale.x, targetScale, 7, delta);
      beaconGroupRef.current.scale.setScalar(nextScale);
    }
  });

  return (
    <group position={[0, -14.6, -1.5]}>
      {/* Floor 04 Perspective Grid */}
      <gridHelper args={[56, 42, '#1e3a5f', '#0d1428']} position={[0, -1.4, 0]} />
      {/* Floor 05 Horizon Grid */}
      <gridHelper args={[52, 40, '#2e1f5e', '#0b1022']} position={[0, -5.6, 0]} />

      {/* Dedicated upper-right Signal Beacon on Floor 05 */}
      <group ref={beaconGroupRef} position={[2.45, -2.55, -0.2]} scale={0.001}>
        <sprite scale={[3.8, 3.8, 1]}>
          <spriteMaterial
            map={beaconGlow}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            opacity={0.75}
          />
        </sprite>
        <mesh ref={beaconRef}>
          <icosahedronGeometry args={[0.88, 2]} />
          <meshStandardMaterial
            color="#0f172a"
            wireframe
            emissive="#22D3EE"
            emissiveIntensity={0.8}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2.3, 0, 0]}>
          <torusGeometry args={[1.38, 0.02, 16, 80]} />
          <meshStandardMaterial color="#A78BFA" emissive="#A78BFA" emissiveIntensity={0.75} />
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
      activeFloor === 'foundry'
        ? '#A78BFA'
        : activeFloor === 'works'
          ? '#34D399'
          : activeFloor === 'signal'
            ? '#FBBF24'
            : '#22D3EE'
    );
    keyLightRef.current.color.lerp(targetColor, Math.min(1, delta * 3));
  });

  return (
    <>
      <ambientLight intensity={0.42} />
      <directionalLight position={[5, 8, 6]} intensity={2.0} color="#e0f2fe" />
      <directionalLight position={[-6, -4, 4]} intensity={1.0} color="#ddd6fe" />
      <pointLight ref={keyLightRef} position={[3, 2, 4]} intensity={4.5} distance={24} color="#22D3EE" />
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
  onSceneReady,
}) => {
  const pointerRef = useRef({ x: 0, y: 0 });
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('webgl2') || canvas.getContext('webgl');
      if (!ctx) {
        setWebglSupported(false);
        onSceneReady?.();
      }
    } catch {
      setWebglSupported(false);
      onSceneReady?.();
    }

    const handlePointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [onSceneReady]);

  const cssFallback = (
    <div className="fixed inset-0 z-0 pointer-events-none bg-[#060711] architectural-grid">
      <div className="absolute top-[-10%] right-[10%] w-[520px] h-[520px] rounded-full bg-cyan-400/15 blur-[130px]" />
      <div className="absolute bottom-[-10%] left-[5%] w-[480px] h-[480px] rounded-full bg-violet-500/15 blur-[140px]" />
    </div>
  );

  if (!webglSupported) return cssFallback;

  return (
    <WebGLErrorBoundary fallback={cssFallback}>
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Vivid Cyan + Violet Aurora Ambient Backdrop */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 70% 42%, rgba(34, 211, 238, 0.16), transparent 40%), radial-gradient(circle at 26% 72%, rgba(167, 139, 250, 0.14), transparent 42%), radial-gradient(circle at 78% 18%, rgba(251, 191, 36, 0.08), transparent 28%), #060711',
          }}
        />
        <div className="absolute -top-32 right-12 w-[480px] h-[480px] rounded-full bg-cyan-400/10 blur-[140px] animate-aurora-slow" />
        <div className="absolute bottom-10 -left-24 w-[460px] h-[460px] rounded-full bg-violet-500/10 blur-[140px] animate-aurora-slow" />

        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0.2, 7.65], fov: 44, near: 0.1, far: 60 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener('webglcontextlost', (event) => {
              event.preventDefault();
              setWebglSupported(false);
            });
          }}
        >
          <fog attach="fog" args={['#060711', 11, 32]} />
          <FirstFrameSignal onReady={onSceneReady} />

          <Environment resolution={256}>
            <group rotation={[-Math.PI / 3, 0, 1]}>
              <Lightformer
                form="rect"
                intensity={3.6}
                color="#cffafe"
                position={[0, 5, -4]}
                scale={[10, 3, 1]}
              />
              <Lightformer
                form="rect"
                intensity={2.8}
                color="#22d3ee"
                position={[-6, 2, 2]}
                scale={[6, 4, 1]}
                target={[0, 0, 0]}
              />
              <Lightformer
                form="rect"
                intensity={2.6}
                color="#a78bfa"
                position={[6, -3, 2]}
                scale={[6, 4, 1]}
                target={[0, 0, 0]}
              />
              <Lightformer
                form="ring"
                intensity={1.8}
                color="#fbbf24"
                position={[0, 0, 6]}
                scale={3.5}
              />
            </group>
          </Environment>

          <FloorLights activeFloor={activeFloor} />
          <ElevatorCameraRig
            scrollProgressRef={scrollProgressRef}
            pointerRef={pointerRef}
            activeFloor={activeFloor}
          />
          <CoreMonolith
            scrollProgressRef={scrollProgressRef}
            pointerRef={pointerRef}
            activeFloor={activeFloor}
          />
          <TechClusterMesh activeClusterIndex={activeClusterIndex} activeFloor={activeFloor} />
          <SignalBeaconAndGrid activeFloor={activeFloor} />
          <Sparkles
            count={65}
            scale={[18, 28, 10]}
            position={[0, -9, -2]}
            size={1.6}
            speed={0.25}
            opacity={0.48}
            color="#a5f3fc"
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
};
