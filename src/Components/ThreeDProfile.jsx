import React, { useRef, useState } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { TextureLoader } from "three/src/loaders/TextureLoader";
import { Environment, Float, PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";
import avator from "../assets/avator.png";

const ProfileCard = () => {
  const mesh = useRef();
  const texture = useLoader(TextureLoader, avator);

  // Mouse interaction state
  const [hovered, setHover] = useState(false);

  useFrame((state) => {
    if (!mesh.current) return;

    // Smooth rotation based on mouse position
    const { x, y } = state.mouse;

    // Linear interpolation for smooth movement
    mesh.current.rotation.x = THREE.MathUtils.lerp(
      mesh.current.rotation.x,
      -y * 0.2, // Tilt up/down
      0.1
    );
    mesh.current.rotation.y = THREE.MathUtils.lerp(
      mesh.current.rotation.y,
      x * 0.2, // Tilt left/right
      0.1
    );

    // Subtle breathing animation
    mesh.current.position.z = THREE.MathUtils.lerp(
      mesh.current.position.z,
      hovered ? 0.5 : 0,
      0.1
    );
  });

  return (
    <Float
      speed={2} // Animation speed
      rotationIntensity={0.2} // XYZ rotation intensity
      floatIntensity={0.5} // Up/down float intensity
    >
      <group>
        {/* Glow effect behind the image */}
        <mesh position={[0, 0, -0.5]} scale={[1.1, 1.1, 1]}>
          <planeGeometry args={[3, 4]} />
          <meshBasicMaterial
            color="#00bf8f"
            transparent
            opacity={0.2}
            blurriness={5}
          />
        </mesh>

        {/* Main Image Plane */}
        <mesh
          ref={mesh}
          onPointerOver={() => setHover(true)}
          onPointerOut={() => setHover(false)}
        >
          <planeGeometry args={[3, 4]} />{" "}
          {/* Aspect ratio based on standard portrait */}
          <meshStandardMaterial
            map={texture}
            transparent={true}
            side={THREE.DoubleSide}
            metalness={0.1}
            roughness={0.5}
          />
        </mesh>
      </group>
    </Float>
  );
};

const ThreeDProfile = () => {
  return (
    <div className="w-full h-full min-h-[500px] flex items-center justify-center relative z-20">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 5]} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight
          position={[-10, -10, -10]}
          intensity={0.5}
          color="#00bf8f"
        />

        {/* Environment for realistic reflections */}
        <Environment preset="city" />

        <ProfileCard />
      </Canvas>
    </div>
  );
};

export default ThreeDProfile;
