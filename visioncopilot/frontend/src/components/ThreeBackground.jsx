import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import { Points, PointMaterial, Line } from "@react-three/drei";
import * as THREE from "three";

// 🧠 Glowing connected neural nodes
function NeuralNetwork() {
  const group = useRef();

  // Generate neural nodes (points)
  const nodes = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 200; i++) {
      arr.push({
        position: new THREE.Vector3(
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 10
        ),
      });
    }
    return arr;
  }, []);

  // Generate random "connections" between nearby nodes
  const connections = useMemo(() => {
    const lines = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dist = nodes[i].position.distanceTo(nodes[j].position);
        if (dist < 2.2 && Math.random() > 0.7) {
          lines.push([nodes[i].position, nodes[j].position]);
        }
      }
    }
    return lines;
  }, [nodes]);

  // Rotation animation (slow, intelligent drift)
  useFrame((_, delta) => {
    group.current.rotation.y += delta * 0.05;
    group.current.rotation.x += delta * 0.02;
  });

  return (
    <group ref={group}>
      {/* Connection Lines */}
      {connections.map((line, idx) => (
        <Line
          key={idx}
          points={line}
          color="#38bdf8"
          opacity={0.2}
          transparent
          lineWidth={0.6}
        />
      ))}

      {/* Neural Nodes */}
      <Points
        positions={new Float32Array(
          nodes.flatMap((node) => node.position.toArray())
        )}
      >
        <PointMaterial
          transparent
          color="#3b82f6"
          size={0.05}
          sizeAttenuation
          depthWrite={false}
        />
      </Points>
    </group>
  );
}

// 🌌 Soft aura of "AI consciousness"
function AICore() {
  const meshRef = useRef();
  useFrame((_, delta) => {
    meshRef.current.rotation.y += delta * 0.1;
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[3.5, 64, 64]} />
      <meshBasicMaterial
        color="#2563eb"
        transparent
        opacity={0.04}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

export default function ThreeBackground() {
  return (
    <Canvas
      camera={{ position: [0, 0, 10], fov: 70 }}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        pointerEvents: "none",
      }}
    >
      <ambientLight intensity={0.5} />
      <AICore />
      <NeuralNetwork />
    </Canvas>
  );
}
