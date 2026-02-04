"use client";
import React, { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const GridShader = () => {
  const meshRef = useRef<THREE.Mesh>(null!);
  const { size } = useThree();

  const fragmentShader = `
   precision mediump float;
    uniform vec2 u_resolution;
    uniform float u_time;

    void main() {
        vec2 st = (gl_FragCoord.xy * 2.0 - u_resolution) / min(u_resolution.x, u_resolution.y);
        
        // #7f16c1 Purple Background
        vec3 bgColor = vec3(0.498, 0.086, 0.757);
        
        // RE-ENABLED MOVEMENT: Added u_time back to the grid calculation
        // Adjust 0.2 to make it faster or slower
        vec2 gridPos = st * 5.0 + (u_time * 0.5); 
        vec2 grid = fract(gridPos);
        
        // Line Logic for the Net
        float line = smoothstep(0.0, 0.05, grid.x) * smoothstep(0.1, 0.05, grid.x);
        line += smoothstep(0.0, 0.05, grid.y) * smoothstep(0.1, 0.05, grid.y);

        // White Lines
        vec3 lineColor = vec3(1.0, 1.0, 1.0); 
        float vignette = 1.0 - length(st) * 0.5;
        
        // Final blend of moving net and solid background
        vec3 finalColor = mix(bgColor, lineColor, line * vignette);

        gl_FragColor = vec4(finalColor, 1.0);
    }
  `;

  const vertexShader = `
    void main() {
      gl_Position = vec4(position, 1.0);
    }
  `;

  const uniforms = useMemo(
    () => ({
      u_time: { value: 0.0 },
      u_resolution: { value: new THREE.Vector2(size.width, size.height) },
    }),
    [],
  );

  useFrame((state) => {
    const material = meshRef.current.material as THREE.ShaderMaterial;
    if (material.uniforms) {
      material.uniforms.u_time.value = state.clock.elapsedTime;
      material.uniforms.u_resolution.value.set(size.width, size.height);
    }
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        fragmentShader={fragmentShader}
        vertexShader={vertexShader}
        uniforms={uniforms}
      />
    </mesh>
  );
};

export default function GridBackground() {
  return (
    <div className="absolute inset-0 z-0 h-full w-full pointer-events-none opacity-80">
      <Canvas>
        <GridShader />
      </Canvas>
    </div>
  );
}
