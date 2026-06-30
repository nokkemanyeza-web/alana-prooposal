import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Line, Html } from '@react-three/drei';

const Globe = () => {
  const groupRef = useRef();

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.002;
    }
  });

  // Coordinates approximate mapping to 3D sphere
  // Zimbabwe: Lat -19, Lon 29
  // US: Lat 38, Lon -97
  // Very rough spherical coords
  const zimbabwePos = [0.8, -0.3, 0.5];
  const usPos = [-0.6, 0.6, 0.5];

  return (
    <group ref={groupRef}>
      {/* Globe */}
      <Sphere args={[1.5, 64, 64]}>
        <meshStandardMaterial color="#162044" wireframe opacity={0.3} transparent />
      </Sphere>
      
      {/* Points */}
      <mesh position={zimbabwePos}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshBasicMaterial color="#FF8BA7" />
        <Html position={[0.1, 0, 0]} className="text-pink text-sm whitespace-nowrap">Zimbabwe 📍</Html>
      </mesh>

      <mesh position={usPos}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshBasicMaterial color="#FF8BA7" />
        <Html position={[0.1, 0, 0]} className="text-pink text-sm whitespace-nowrap">United States 📍</Html>
      </mesh>

      {/* Connecting Line */}
      <Line
        points={[zimbabwePos, [0.1, 0.3, 1.6], usPos]} // Bezier-like curve via mid-point
        color="#8B5FBF"
        lineWidth={3}
        dashed
        dashScale={50}
        dashSize={1}
        dashOffset={0}
      />
    </group>
  );
};

const Distance = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"]
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 50, damping: 20 });
  const miles = useTransform(smoothProgress, [0, 1], [0, 8317]);

  return (
    <section ref={containerRef} className="section-container" style={{ minHeight: '150vh' }}>
      <div className="w-full max-w-4xl grid md:grid-cols-2 gap-8 items-center" style={{ position: 'sticky', top: '20vh' }}>
        
        {/* Globe Container */}
        <div style={{ height: '400px', width: '100%' }}>
          <Canvas camera={{ position: [0, 0, 4] }}>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} />
            <Globe />
          </Canvas>
        </div>

        {/* Text and Counter */}
        <div>
          <h2 className="text-4xl mb-6">The Distance</h2>
          <p className="text-xl text-muted mb-4">
            That's what Google says separates us.
          </p>
          <div className="text-6xl text-pink font-serif mb-4 flex items-baseline gap-2">
            <motion.span>{useTransform(miles, v => Math.round(v).toLocaleString())}</motion.span>
            <span className="text-2xl text-muted">miles.</span>
          </div>
          <p className="text-xl text-muted mt-8">
            But somehow...<br/>
            you've managed to become one of the closest people to my heart.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Distance;
