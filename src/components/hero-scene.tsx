'use client'

import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, MeshDistortMaterial, Sparkles } from '@react-three/drei'
import type { Group } from 'three'

function FemaleAvatarModel() {
  const groupRef = useRef<Group>(null)

  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.elapsedTime
    groupRef.current.rotation.y = Math.sin(t * 0.35) * 0.25
    groupRef.current.position.y = Math.sin(t * 0.8) * 0.06
  })

  const skin = '#f0c4b8'
  const hair = '#2a1810'
  const blazer = '#1a1030'
  const accent = '#a78bfa'

  return (
    <group ref={groupRef} position={[0, -0.55, 0]} scale={1.15}>
      <mesh position={[0, 1.55, -0.12]} castShadow>
        <capsuleGeometry args={[0.42, 0.9, 8, 16]} />
        <meshStandardMaterial color={hair} roughness={0.85} />
      </mesh>
      <mesh position={[-0.28, 1.35, -0.05]} rotation={[0, 0, 0.25]} castShadow>
        <capsuleGeometry args={[0.12, 0.75, 8, 16]} />
        <meshStandardMaterial color={hair} roughness={0.85} />
      </mesh>
      <mesh position={[0.28, 1.35, -0.05]} rotation={[0, 0, -0.25]} castShadow>
        <capsuleGeometry args={[0.12, 0.75, 8, 16]} />
        <meshStandardMaterial color={hair} roughness={0.85} />
      </mesh>
      <mesh position={[0, 1.62, 0]} castShadow>
        <sphereGeometry args={[0.38, 32, 32]} />
        <meshStandardMaterial color={skin} roughness={0.55} />
      </mesh>
      <mesh position={[0, 1.78, 0.18]} rotation={[0.2, 0, 0]} castShadow>
        <sphereGeometry args={[0.36, 24, 24, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color={hair} roughness={0.8} />
      </mesh>
      <mesh position={[0, 1.18, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.12, 0.18, 16]} />
        <meshStandardMaterial color={skin} roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.72, 0]} castShadow>
        <capsuleGeometry args={[0.42, 0.65, 8, 16]} />
        <meshStandardMaterial color={blazer} roughness={0.7} metalness={0.1} />
      </mesh>
      <mesh position={[-0.12, 0.88, 0.28]} rotation={[0.2, -0.3, 0]} castShadow>
        <boxGeometry args={[0.08, 0.35, 0.02]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.15} />
      </mesh>
      <mesh position={[0.12, 0.88, 0.28]} rotation={[0.2, 0.3, 0]} castShadow>
        <boxGeometry args={[0.08, 0.35, 0.02]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.15} />
      </mesh>
      <mesh position={[-0.52, 0.72, 0]} rotation={[0, 0, 0.35]} castShadow>
        <capsuleGeometry args={[0.1, 0.45, 8, 16]} />
        <meshStandardMaterial color={blazer} roughness={0.7} />
      </mesh>
      <mesh position={[0.52, 0.72, 0]} rotation={[0, 0, -0.35]} castShadow>
        <capsuleGeometry args={[0.1, 0.45, 8, 16]} />
        <meshStandardMaterial color={blazer} roughness={0.7} />
      </mesh>
      <mesh position={[-0.68, 0.48, 0.05]} castShadow>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial color={skin} roughness={0.55} />
      </mesh>
      <mesh position={[0.68, 0.48, 0.05]} castShadow>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial color={skin} roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.05, 0]} castShadow>
        <cylinderGeometry args={[0.38, 0.5, 0.55, 24]} />
        <meshStandardMaterial color="#2d1f45" roughness={0.75} />
      </mesh>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
        <mesh position={[0.55, 0.55, 0.35]} rotation={[0.1, -0.4, 0.1]} castShadow>
          <boxGeometry args={[0.35, 0.48, 0.03]} />
          <meshStandardMaterial color="#111" metalness={0.6} roughness={0.3} />
        </mesh>
      </Float>
      <mesh position={[-0.55, 1.1, 0.4]}>
        <sphereGeometry args={[0.12, 24, 24]} />
        <MeshDistortMaterial
          color={accent}
          emissive={accent}
          emissiveIntensity={0.6}
          distort={0.35}
          speed={2}
          roughness={0.2}
        />
      </mesh>
    </group>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 6, 4]} intensity={1.2} castShadow />
      <pointLight position={[-3, 2, 2]} intensity={0.8} color="#c4b5fd" />
      <pointLight position={[3, 0, -2]} intensity={0.5} color="#f0abfc" />
      <Sparkles count={40} scale={4} size={2} speed={0.3} opacity={0.35} color="#c4b5fd" />
      <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.4}>
        <FemaleAvatarModel />
      </Float>
      <Environment preset="city" />
    </>
  )
}

export function HeroScene() {
  return (
    <div className="hero-scene">
      <Canvas
        camera={{ position: [0, 0.8, 3.2], fov: 42 }}
        shadows
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <Scene />
      </Canvas>
    </div>
  )
}
