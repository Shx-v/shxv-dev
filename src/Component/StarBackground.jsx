import React, { useRef, useState, Suspense, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import { Box } from "@mui/material";
import * as random from "maath/random/dist/maath-random.esm";

const StarBackground = () => {
  const ref = useRef();

  const sphere = useMemo(
    () => random.inSphere(new Float32Array(4500), { radius: 1.2 }),
    [],
  );

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x -= delta / 10;
    ref.current.rotation.y -= delta / 15;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#fff"
          size={0.002}
          sizeAttenuation
          depthWrite={false}
        />
      </Points>
    </group>
  );
};

const StarsCanvas = () => {
  return (
    <Box
      sx={{
        position: "fixed",
        inset: 0,
        height: "100%",
        zIndex: 20,
        pointerEvents: "none",
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 1] }}
        style={{ pointerEvents: "none" }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1} />

        <Suspense fallback={null}>
          <StarBackground />
        </Suspense>
      </Canvas>
    </Box>
  );
};

export default StarsCanvas;
