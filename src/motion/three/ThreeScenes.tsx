/**
 * 3D via @remotion/three (React Three Fiber). Frame-driven: every transform reads useCurrentFrame().
 * Renders with WebGL (SwiftShader/ANGLE on CPU in the cloud — slower but reliable).
 */
import React, { useMemo } from 'react';
import { ThreeCanvas } from '@remotion/three';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import * as THREE from 'three';
import { rng } from '../../core/random';
import { springStep } from '../../core/springs';
import { progress } from '../../core/timing';

export const ThreeStage: React.FC<{ children: React.ReactNode; camera?: { position?: [number, number, number]; fov?: number }; background?: string }> = ({ children, camera, background }) => {
  const { width, height } = useVideoConfig();
  return (
    <ThreeCanvas width={width} height={height} camera={{ position: camera?.position ?? [0, 0, 8], fov: camera?.fov ?? 40 }} gl={{ antialias: true, preserveDrawingBuffer: true }} style={{ background }}>
      {children}
    </ThreeCanvas>
  );
};

/** Fibonacci-sphere particle globe that assembles from scatter, slowly rotating. */
export const ParticleSphere: React.FC<{ count?: number; radius?: number; color?: string; assembleAt?: number; assembleFrames?: number; size?: number }> = ({ count = 2500, radius = 2.4, color = '#E8B84B', assembleAt = 0, assembleFrames = 60, size = 0.035 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { target, scatter } = useMemo(() => {
    const r = rng(9);
    const tgt = new Float32Array(count * 3), sc = new Float32Array(count * 3);
    const g = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2, rr = Math.sqrt(1 - y * y), th = g * i;
      tgt.set([Math.cos(th) * rr * radius, y * radius, Math.sin(th) * rr * radius], i * 3);
      sc.set([(r() - 0.5) * 30, (r() - 0.5) * 18, (r() - 0.5) * 20], i * 3);
    }
    return { target: tgt, scatter: sc };
  }, [count, radius]);
  const p = progress(frame, assembleAt, assembleFrames, 'expoOut');
  const positions = useMemo(() => new Float32Array(count * 3), [count]);
  for (let i = 0; i < count * 3; i++) positions[i] = scatter[i] + (target[i] - scatter[i]) * p;
  const rot = (frame / fps) * 0.25;
  return (
    <points rotation={[0.3, rot, 0]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} count={count} array={positions} itemSize={3} key={frame} />
      </bufferGeometry>
      <pointsMaterial color={color} size={size} sizeAttenuation transparent opacity={0.9} />
    </points>
  );
};

/** Floating extruded geometric solids with key light + rim light (abstract hero shots). */
export const FloatingSolids: React.FC<{ colors?: string[]; count?: number; seed?: number }> = ({ colors = ['#E8B84B', '#5B8CFF', '#F3F1EA'], count = 7, seed = 4 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const items = useMemo(() => { const r = rng(seed); return Array.from({ length: count }, (_, i) => ({ pos: [(r() - 0.5) * 8, (r() - 0.5) * 4.5, (r() - 0.5) * 4] as [number, number, number], kind: i % 3, c: colors[i % colors.length], s: 0.4 + r() * 0.6, sp: 0.2 + r() * 0.5, ph: r() * 6 })); }, [count, seed, colors.join()]);
  const time = frame / fps;
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[5, 6, 5]} intensity={1.6} />
      <directionalLight position={[-6, -2, -4]} intensity={0.8} color="#88aaff" />
      {items.map((it, i) => {
        const appear = springStep((frame - i * 4) / fps, { stiffness: 120, damping: 14 });
        return (
          <mesh key={i} position={[it.pos[0], it.pos[1] + Math.sin(time * it.sp + it.ph) * 0.25, it.pos[2]]} rotation={[time * it.sp, time * it.sp * 0.7, 0]} scale={it.s * appear}>
            {it.kind === 0 ? <icosahedronGeometry args={[1, 0]} /> : it.kind === 1 ? <torusGeometry args={[0.8, 0.3, 24, 64]} /> : <boxGeometry args={[1.2, 1.2, 1.2]} />}
            <meshStandardMaterial color={it.c} roughness={0.35} metalness={0.4} flatShading={it.kind === 0} />
          </mesh>
        );
      })}
    </>
  );
};

/** Extruded 3D text from glyph outlines (opentype.js path → THREE.Shape). Turkish-safe via latin-ext font. */
export const ExtrudedText: React.FC<{ shapes: THREE.Shape[]; depth?: number; color?: string; position?: [number, number, number]; rotation?: [number, number, number]; scale?: number }> = ({ shapes, depth = 0.25, color = '#F3F1EA', position = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) => {
  const geom = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(shapes, { depth, bevelEnabled: true, bevelThickness: depth * 0.15, bevelSize: depth * 0.08, bevelSegments: 3, curveSegments: 8 });
    g.center();
    return g;
  }, [shapes, depth]);
  return (
    <mesh geometry={geom} position={position} rotation={rotation} scale={scale}>
      <meshStandardMaterial color={color} roughness={0.3} metalness={0.25} />
    </mesh>
  );
};
