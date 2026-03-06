// App.jsx
// npm install @react-three/fiber @react-three/drei three

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import FluffyCluster from "./FluffyCluster";

export default function App() {
  return (
    <div style={{ width: "100vw", height: "100vh", background: "#fff" }}>
      <Canvas
  shadows
  gl={{ antialias: true, toneMapping: 3 }}
  camera={{ position: [0, 0, 2], fov: 45 }}
>
        <FluffyCluster />
        <OrbitControls enablePan={false} enableZoom={true} />
      </Canvas>
    </div>
  );
}