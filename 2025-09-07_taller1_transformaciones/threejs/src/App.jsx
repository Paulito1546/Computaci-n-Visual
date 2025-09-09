import React, { useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'

function HalfColoredSphere() {
  return (
    <>
      {/* Mitad roja (desde 0 a PI en el ángulo horizontal) */}
      <mesh>
        <sphereGeometry args={[0.8, 32, 32, 0, Math.PI]} />
        <meshStandardMaterial color="red" />
      </mesh>
      {/* Mitad marrón (desde PI a 2*PI en el ángulo horizontal) */}
      <mesh>
        <sphereGeometry args={[0.8, 32, 32, Math.PI, Math.PI]} />
        <meshStandardMaterial color="yellow " />
      </mesh>
    </>
  )
}

function AnimatedSphere() {
  const groupRef = useRef()
  const clock = useThree((state) => state.clock)

  useFrame(() => {
    const t = clock.getElapsedTime()
    groupRef.current.position.x = Math.cos(t) * 2
    groupRef.current.position.z = Math.sin(t) * 2
    groupRef.current.rotation.y += 0.01
    const scale = 1 + 0.3 * Math.sin(t)
    groupRef.current.scale.set(scale, scale, scale)
  })

  return (
    <group ref={groupRef}>
      <HalfColoredSphere />
    </group>
  )
}

export default function App() {
  return (
    <>
      <div style={{ padding: 10, background: '#222', color: 'white', fontFamily: 'sans-serif' }}>
        <h2>Instrucciones para navegar la escena</h2>
        <ul>
          <li><b>Rotar:</b> clic izquierdo y arrastrar el mouse</li>
          <li><b>Zoom:</b> usar la rueda del mouse</li>
          <li><b>Mover lateralmente:</b> clic derecho y arrastrar o Shift + clic izquierdo y arrastrar</li>
          <li><b>Touchpad:</b> usar gestos equivalentes de arrastre y zoom</li>
        </ul>
      </div>
      <Canvas style={{ height: 400 }} camera={{ position: [0, 2, 5], fov: 60 }}>
        <color attach="background" args={['black']} />
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} />
        <AnimatedSphere />
        <OrbitControls />
      </Canvas>
    </>
  )
}
