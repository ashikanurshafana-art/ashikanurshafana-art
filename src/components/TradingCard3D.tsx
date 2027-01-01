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
      // Crisp White background
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Top Soft Blue Accent Strip
      ctx.fillStyle = '#3B82F6';
      ctx.fillRect(0, 0, canvas.width, 14);

      // Clean outer border
      ctx.strokeStyle = '#DCE6F5';
      ctx.lineWidth = 4;
      ctx.strokeRect(2, 2, canvas.width - 4, canvas.height - 4);

      // Top header with </> mark (no ID CARD · 001 / 2026)
      ctx.fillStyle = '#3B82F6';
      ctx.font = 'bold 22px "IBM Plex Mono", monospace';
      ctx.fillText('</>', 44, 68);

      ctx.fillStyle = '#64748B';
      ctx.font = '600 16px "IBM Plex Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText('PORTFOLIO', canvas.width - 44, 68);
      ctx.textAlign = 'left';

      // Divider
      ctx.fillStyle = '#E5ECF6';
      ctx.fillRect(44, 90, canvas.width - 88, 2);

      // Portrait container
      const px = 44;
      const py = 114;
      const pw = canvas.width - 88;
      const ph = 556;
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

      // Portrait frame border
      ctx.strokeStyle = '#DCE6F5';
      ctx.lineWidth = 2;
      ctx.strokeRect(px, py, pw, ph);

      // Bottom identity
      ctx.fillStyle = '#10203A';
      ctx.font = 'bold 38px "Space Grotesk", sans-serif';
      ctx.fillText('Ashika Nur Shafana', 44, 738);

      ctx.fillStyle = '#3B82F6';
      ctx.font = '600 22px "Inter", sans-serif';
      ctx.fillText('Software Engineer · Information Systems', 44, 780);

      ctx.fillStyle = '#475569';
      ctx.font = '500 18px "IBM Plex Mono", monospace';
      ctx.fillText('UNIVERSITAS PAMULANG', 44, 834);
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

    const drawBack = (qrImg?: HTMLImageElement) => {
      // Clean White & Soft Blue background
      ctx.fillStyle = '#F4F7FB';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Subtle architectural grid lines
      ctx.strokeStyle = 'rgba(59, 130, 246, 0.08)';
      ctx.lineWidth = 1;
      for (let x = 40; x < canvas.width; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 40; y < canvas.height; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Top Soft Blue Accent Strip
      ctx.fillStyle = '#3B82F6';
      ctx.fillRect(0, 0, canvas.width, 14);

      ctx.strokeStyle = '#DCE6F5';
      ctx.lineWidth = 4;
      ctx.strokeRect(2, 2, canvas.width - 4, canvas.height - 4);

      // Top </> Engineering Header
      ctx.fillStyle = '#3B82F6';
      ctx.font = 'bold 28px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('</>', canvas.width / 2, 118);

      ctx.fillStyle = '#10203A';
      ctx.font = '600 18px "IBM Plex Mono", monospace';
      ctx.fillText('SCAN TO CONNECT', canvas.width / 2, 160);

      // Centered White QR Frame with corner accents
      const boxSize = 360;
      const bx = (canvas.width - boxSize) / 2;
      const by = 215;

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(bx, by, boxSize, boxSize);
      ctx.strokeStyle = '#DCE6F5';
      ctx.lineWidth = 3;
      ctx.strokeRect(bx, by, boxSize, boxSize);

      // Blue corner brackets around QR
      ctx.strokeStyle = '#3B82F6';
      ctx.lineWidth = 5;
      const cLen = 26;
      // Top-left
      ctx.beginPath();
      ctx.moveTo(bx, by + cLen);
      ctx.lineTo(bx, by);
      ctx.lineTo(bx + cLen, by);
      ctx.stroke();
      // Top-right
      ctx.beginPath();
      ctx.moveTo(bx + boxSize - cLen, by);
      ctx.lineTo(bx + boxSize, by);
      ctx.lineTo(bx + boxSize, by + cLen);
      ctx.stroke();
      // Bottom-left
      ctx.beginPath();
      ctx.moveTo(bx, by + boxSize - cLen);
      ctx.lineTo(bx, by + boxSize);
      ctx.lineTo(bx + cLen, by + boxSize);
      ctx.stroke();
      // Bottom-right
      ctx.beginPath();
      ctx.moveTo(bx + boxSize - cLen, by + boxSize);
      ctx.lineTo(bx + boxSize, by + boxSize);
      ctx.lineTo(bx + boxSize, by + boxSize - cLen);
      ctx.stroke();

      if (qrImg) {
        const pad = 26;
        ctx.drawImage(qrImg, bx + pad, by + pad, boxSize - pad * 2, boxSize - pad * 2);
      }

      // LinkedIn label & </> footer
      ctx.fillStyle = '#3B82F6';
      ctx.font = 'bold 22px "IBM Plex Mono", monospace';
      ctx.fillText('LINKEDIN', canvas.width / 2, by + boxSize + 58);

      ctx.fillStyle = '#64748B';
      ctx.font = '500 16px "IBM Plex Mono", monospace';
      ctx.fillText('ASHIKA NUR SHAFANA', canvas.width / 2, by + boxSize + 94);
      ctx.textAlign = 'left';
    };

    drawBack();
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 16;

    const qrImg = new Image();
    qrImg.src = '/images/linkedin-qr.png';
    qrImg.onload = () => {
      drawBack(qrImg);
      tex.needsUpdate = true;
    };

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
      const j3Pos = j3.current.translation();
      curve.points[0].set(j3Pos.x, j3Pos.y + 0.16, j3Pos.z);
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
            <mesh position={[0, 0.47, 0.015]}>
              <planeGeometry args={[0.72, 1.01]} />
              <meshPhysicalMaterial
                map={frontTexture}
                clearcoat={1}
                clearcoatRoughness={0.15}
                roughness={0.25}
                metalness={0.1}
              />
            </mesh>
            <mesh position={[0, 0.47, -0.015]} rotation={[0, Math.PI, 0]}>
              <planeGeometry args={[0.72, 1.01]} />
              <meshPhysicalMaterial
                map={backTexture}
                clearcoat={1}
                clearcoatRoughness={0.15}
                roughness={0.25}
                metalness={0.1}
              />
            </mesh>

            {/* Metal Clip & Clamp aligned cleanly at top edge */}
            <group scale={0.88} position={[0, 0.06, 0]}>
              <mesh geometry={nodes.clip.geometry}>
                <meshStandardMaterial color="#475569" metalness={0.85} roughness={0.25} />
              </mesh>
              <mesh geometry={nodes.clamp.geometry}>
                <meshStandardMaterial color="#475569" metalness={0.85} roughness={0.25} />
              </mesh>
            </group>
          </group>
        </RigidBody>
      </group>
      <mesh ref={band}>
        {/* @ts-ignore */}
        <meshLineGeometry />
        {/* @ts-ignore */}
        <meshLineMaterial
          color="white"
          depthTest={true}
          resolution={[width, height]}
          useMap
          map={strapTexture}
          repeat={[-4, 1]}
          lineWidth={0.85}
        />
      </mesh>
    </>
  );
}
