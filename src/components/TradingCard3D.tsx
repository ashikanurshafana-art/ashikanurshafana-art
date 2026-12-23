import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, extend, useThree, useFrame } from '@react-three/fiber';
import { useGLTF, Environment, Lightformer } from '@react-three/drei';
import {
  BallCollider,
  CuboidCollider,
  Physics,
  RigidBody,
  useRopeJoint,
  useSphericalJoint,
} from '@react-three/rapier';
import { MeshLineGeometry, MeshLineMaterial } from 'meshline';

extend({ MeshLineGeometry, MeshLineMaterial });

const GLTF_PATH = '/assets/kartu.glb';
useGLTF.preload(GLTF_PATH);

function useLanyardTexture() {
  return useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 128;
    const ctx = canvas.getContext('2d')!;

    // Soft Blue Lanyard Strap
    ctx.fillStyle = '#3B82F6';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle top & bottom white border lines
    ctx.fillStyle = '#DBEAFE';
    ctx.fillRect(0, 6, canvas.width, 3);
    ctx.fillRect(0, canvas.height - 9, canvas.width, 3);

    // Repeating "SOFTWARE ENGINEER" text
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 28px "IBM Plex Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SOFTWARE ENGINEER  ·  ', canvas.width / 2, canvas.height / 2);

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.anisotropy = 16;
    return tex;
  }, []);
}

function useCardFrontTexture() {
  return useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 640;
    canvas.height = 900;
    const ctx = canvas.getContext('2d')!;

    const drawCard = (img?: HTMLImageElement) => {
      // White background
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Subtle border
      ctx.strokeStyle = '#DCE6F5';
      ctx.lineWidth = 6;
      ctx.strokeRect(12, 12, canvas.width - 24, canvas.height - 24);

      // Top header
      ctx.fillStyle = '#3B82F6';
      ctx.font = 'bold 22px "IBM Plex Mono", monospace';
      ctx.fillText('ID CARD · 001', 44, 68);

      ctx.fillStyle = '#64748B';
      ctx.font = '20px "IBM Plex Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText('2026', canvas.width - 44, 68);
      ctx.textAlign = 'left';

      // Divider
      ctx.fillStyle = '#E5ECF6';
      ctx.fillRect(44, 90, canvas.width - 88, 2);

      // Portrait container
      const px = 44;
      const py = 114;
      const pw = canvas.width - 88;
      const ph = 560;
      ctx.fillStyle = '#F4F7FB';
      ctx.fillRect(px, py, pw, ph);

      if (img) {
        const scale = Math.max(pw / img.width, ph / img.height);
        const sw = pw / scale;
        const sh = ph / scale;
        const sx = (img.width - sw) / 2;
        const sy = 0;
        ctx.drawImage(img, sx, sy, sw, sh, px, py, pw, ph);
      }

      // Bottom identity
      ctx.fillStyle = '#E5ECF6';
      ctx.fillRect(44, 700, canvas.width - 88, 2);

      ctx.fillStyle = '#10203A';
      ctx.font = 'bold 38px "Space Grotesk", sans-serif';
      ctx.fillText('Ashika Nur Shafana', 44, 756);

      ctx.fillStyle = '#3B82F6';
      ctx.font = '600 22px "Inter", sans-serif';
      ctx.fillText('Software Engineer · Information Systems', 44, 798);

      ctx.fillStyle = '#64748B';
      ctx.font = '18px "IBM Plex Mono", monospace';
      ctx.fillText('UNIVERSITAS PAMULANG', 44, 842);
    };

    drawCard();
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 16;

    const img = new Image();
    img.src = '/images/portrait-card.jpg';
    img.onload = () => {
      drawCard(img);
      tex.needsUpdate = true;
    };

    return tex;
  }, []);
}

function useCardBackTexture() {
  return useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 640;
    canvas.height = 900;
    const ctx = canvas.getContext('2d')!;

    // Soft Ice Blue background
    ctx.fillStyle = '#F4F7FB';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = '#DCE6F5';
    ctx.lineWidth = 6;
    ctx.strokeRect(12, 12, canvas.width - 24, canvas.height - 24);

    // Header
    ctx.fillStyle = '#3B82F6';
    ctx.font = 'bold 22px "IBM Plex Mono", monospace';
    ctx.fillText('PROFILE SUMMARY', 44, 68);

    ctx.fillStyle = '#64748B';
    ctx.font = '20px "IBM Plex Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText('ANS-001', canvas.width - 44, 68);
    ctx.textAlign = 'left';

    ctx.fillStyle = '#DCE6F5';
    ctx.fillRect(44, 90, canvas.width - 88, 2);

    // Bio
    ctx.fillStyle = '#10203A';
    ctx.font = 'bold 30px "Space Grotesk", sans-serif';
    ctx.fillText('Ashika Nur Shafana', 44, 155);

    ctx.fillStyle = '#475569';
    ctx.font = '22px "Inter", sans-serif';
    const lines = [
      'Mahasiswa aktif S1 Sistem Informasi',
      'di Universitas Pamulang. Fokus pada',
      'pengelolaan data, administrasi digital,',
      'jaringan komputer, & pengembangan web.',
    ];
    lines.forEach((line, i) => {
      ctx.fillText(line, 44, 210 + i * 34);
    });

    // Core Skills
    ctx.fillStyle = '#3B82F6';
    ctx.font = 'bold 20px "IBM Plex Mono", monospace';
    ctx.fillText('CORE CAPABILITIES', 44, 400);

    const tags = ['PHP & Laravel', 'Python & Java', 'Data Management', 'Cisco Networking'];
    tags.forEach((tag, i) => {
      const y = 435 + i * 56;
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(44, y, canvas.width - 88, 44);
      ctx.strokeStyle = '#DCE6F5';
      ctx.lineWidth = 2;
      ctx.strokeRect(44, y, canvas.width - 88, 44);

      ctx.fillStyle = '#10203A';
      ctx.font = '600 20px "Inter", sans-serif';
      ctx.fillText(`•  ${tag}`, 64, y + 29);
    });

    // Footer
    ctx.fillStyle = '#DCE6F5';
    ctx.fillRect(44, 790, canvas.width - 88, 2);

    ctx.fillStyle = '#3B82F6';
    ctx.font = 'bold 22px "IBM Plex Mono", monospace';
    ctx.fillText('SOFTWARE ENGINEER', 44, 840);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 16;
    return tex;
  }, []);
}

export const TradingCard3D: React.FC = () => {
  return (
    <div className="relative w-full h-[520px] sm:h-[580px] select-none touch-none">
      <Canvas
        camera={{ position: [0, 0, 10.2], fov: 22 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={Math.PI} />
        <Physics interpolate gravity={[0, -40, 0]} timeStep={1 / 60}>
          <Band />
        </Physics>
        <Environment blur={0.75}>
          <Lightformer
            intensity={2}
            color="white"
            position={[0, -1, 5]}
            rotation={[0, 0, Math.PI / 3]}
            scale={[100, 0.1, 1]}
          />
          <Lightformer
            intensity={3}
            color="white"
            position={[-1, -1, 1]}
            rotation={[0, 0, Math.PI / 3]}
            scale={[100, 0.1, 1]}
          />
          <Lightformer
            intensity={3}
            color="white"
            position={[1, 1, 1]}
            rotation={[0, 0, Math.PI / 3]}
            scale={[100, 0.1, 1]}
          />
          <Lightformer
            intensity={10}
            color="white"
            position={[-10, 0, 14]}
            rotation={[0, Math.PI / 2, Math.PI / 3]}
            scale={[100, 10, 1]}
          />
        </Environment>
      </Canvas>
    </div>
  );
};

function Band({ maxSpeed = 50, minSpeed = 10 }) {
  const band = useRef<any>(null);
  const fixed = useRef<any>(null);
  const j1 = useRef<any>(null);
  const j2 = useRef<any>(null);
  const j3 = useRef<any>(null);
  const card = useRef<any>(null);

  const vec = new THREE.Vector3();
  const ang = new THREE.Vector3();
  const rot = new THREE.Vector3();
  const dir = new THREE.Vector3();

  const segmentProps = {
    type: 'dynamic' as const,
    canSleep: true,
    colliders: false as const,
    angularDamping: 4,
    linearDamping: 4,
  };

  const { nodes, materials } = useGLTF(GLTF_PATH) as any;
  const strapTexture = useLanyardTexture();
  const frontTexture = useCardFrontTexture();
  const backTexture = useCardBackTexture();

  const { width, height } = useThree((state) => state.size);
  const [curve] = useState(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(),
        new THREE.Vector3(),
        new THREE.Vector3(),
        new THREE.Vector3(),
      ])
  );
  const [dragged, drag] = useState<THREE.Vector3 | false>(false);
  const [hovered, hover] = useState(false);

  useRopeJoint(fixed, j1, [
    [0, 0, 0],
    [0, 0, 0],
    1,
  ]);
  useRopeJoint(j1, j2, [
    [0, 0, 0],
    [0, 0, 0],
    1,
  ]);
  useRopeJoint(j2, j3, [
    [0, 0, 0],
    [0, 0, 0],
    1,
  ]);
  useSphericalJoint(j3, card, [
    [0, 0, 0],
    [0, 1.45, 0],
  ]);

  useEffect(() => {
    if (hovered) {
      document.body.style.cursor = dragged ? 'grabbing' : 'grab';
      return () => {
        document.body.style.cursor = 'auto';
      };
    }
  }, [hovered, dragged]);

  useFrame((state, delta) => {
    if (dragged) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      vec.add(dir.multiplyScalar(state.camera.position.length()));
      [card, j1, j2, j3, fixed].forEach((ref) => ref.current?.wakeUp());
      card.current?.setNextKinematicTranslation({
        x: vec.x - dragged.x,
        y: vec.y - dragged.y,
        z: vec.z - dragged.z,
      });
    }
    if (fixed.current) {
      [j1, j2].forEach((ref) => {
        if (!ref.current.lerped) {
          ref.current.lerped = new THREE.Vector3().copy(ref.current.translation());
        }
        const clampedDistance = Math.max(
          0.1,
          Math.min(1, ref.current.lerped.distanceTo(ref.current.translation()))
        );
        ref.current.lerped.lerp(
          ref.current.translation(),
          delta * (minSpeed + clampedDistance * (maxSpeed - minSpeed))
        );
      });
      curve.points[0].copy(j3.current.translation());
      curve.points[1].copy(j2.current.lerped);
      curve.points[2].copy(j1.current.lerped);
      curve.points[3].copy(fixed.current.translation());
      band.current.geometry.setPoints(curve.getPoints(32));
      ang.copy(card.current.angvel());
      rot.copy(card.current.rotation());
      // Smooth continuous 360-degree spin
      card.current.setAngvel({
        x: ang.x,
        y: 1.15,
        z: ang.z,
      });
    }
  });

  curve.curveType = 'chordal';

  return (
    <>
      <group position={[0, 4, 0]}>
        <RigidBody ref={fixed} {...segmentProps} type="fixed" />
        <RigidBody position={[0.5, 0, 0]} ref={j1} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1, 0, 0]} ref={j2} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1.5, 0, 0]} ref={j3} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody
          position={[2, 0, 0]}
          ref={card}
          {...segmentProps}
          type={dragged ? 'kinematicPosition' : 'dynamic'}
        >
          <CuboidCollider args={[0.8, 1.125, 0.01]} />
          <group
            scale={2.55}
            position={[0, -1.35, -0.05]}
            onPointerOver={() => hover(true)}
            onPointerOut={() => hover(false)}
            onPointerUp={(e: any) => {
              e.target.releasePointerCapture(e.pointerId);
              drag(false);
            }}
            onPointerDown={(e: any) => {
              e.target.setPointerCapture(e.pointerId);
              drag(
                new THREE.Vector3()
                  .copy(e.point)
                  .sub(vec.copy(card.current.translation()))
              );
            }}
          >
            {/* Front & Back Custom Card Planes */}
            <mesh position={[0, 0.52, 0.015]}>
              <planeGeometry args={[0.72, 1.01]} />
              <meshPhysicalMaterial
                map={frontTexture}
                clearcoat={1}
                clearcoatRoughness={0.15}
                roughness={0.25}
                metalness={0.1}
              />
            </mesh>
            <mesh position={[0, 0.52, -0.015]} rotation={[0, Math.PI, 0]}>
              <planeGeometry args={[0.72, 1.01]} />
              <meshPhysicalMaterial
                map={backTexture}
                clearcoat={1}
                clearcoatRoughness={0.15}
                roughness={0.25}
                metalness={0.1}
              />
            </mesh>

            {/* Metal Clip & Clamp from 3D_CARD */}
            <mesh
              geometry={nodes.clip.geometry}
              material={materials.metal}
              material-roughness={0.3}
            />
            <mesh geometry={nodes.clamp.geometry} material={materials.metal} />
          </group>
        </RigidBody>
      </group>
      <mesh ref={band}>
        {/* @ts-ignore */}
        <meshLineGeometry />
        {/* @ts-ignore */}
        <meshLineMaterial
          color="white"
          depthTest={false}
          resolution={[width, height]}
          useMap
          map={strapTexture}
          repeat={[-4, 1]}
          lineWidth={1}
        />
      </mesh>
    </>
  );
}
