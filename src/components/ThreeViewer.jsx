import React, { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera, Environment, ContactShadows, Float, MeshDistortMaterial, PresentationControls, Stage, useGLTF } from '@react-three/drei'
import * as THREE from 'three'

function RotatingObject() {
  const meshRef = useRef()
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    meshRef.current.rotation.x = Math.cos(t / 4) / 4
    meshRef.current.rotation.y = Math.sin(t / 4) / 4
    meshRef.current.rotation.z = Math.sin(t / 1.5) / 10
    meshRef.current.position.y = Math.sin(t / 1.5) / 5
  })

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
      <mesh ref={meshRef}>
        <octahedronGeometry args={[2, 0]} />
        <MeshDistortMaterial
          color="#00e5ff"
          speed={4}
          distort={0.4}
          radius={1}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
    </Float>
  )
}

function Model({ url }) {
  const { scene } = useGLTF(url)
  return <primitive object={scene} scale={2} />
}

export default function ThreeViewer({ modelUrl }) {
  return (
    <Canvas shadows>
      <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={50} />
      <Suspense fallback={null}>
        <Stage environment="city" intensity={0.5} contactShadow={false}>
          {modelUrl ? (
            <Model url={modelUrl} />
          ) : (
            <RotatingObject />
          )}
        </Stage>
        <ContactShadows
          position={[0, -2.5, 0]}
          opacity={0.4}
          scale={10}
          blur={2.5}
          far={4}
        />
        <OrbitControls 
          enablePan={false} 
          enableZoom={true} 
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 1.5}
        />
        <Environment preset="night" />
      </Suspense>
    </Canvas>
  )
}
