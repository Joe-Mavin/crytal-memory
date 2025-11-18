import React, { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import MemoryCrystalsScene from './components/MemoryCrystalsScene'
import './styles.css'

export default function App() {
  return (
    <div className="app-root">
      <header className="hud">
        <div className="brand">Memory Crystals</div>
        <div className="tag">Reflection • Memory • Inner Wisdom</div>
      </header>
      <div className="canvas-wrap">
        <Canvas
          shadows
          camera={{ position: [0, 8, 14], fov: 60 }}
          gl={{ antialias: true, alpha: true }}
        >
          <Suspense fallback={null}>
            <MemoryCrystalsScene />
          </Suspense>
        </Canvas>
      </div>
      <footer className="footer">Enter the vault of personal memories, stored as crystals.</footer>
    </div>
  )
}
