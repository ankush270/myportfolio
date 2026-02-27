import { useRef, useState, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function createEarthTexture() {
  const w = 512, h = 256;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#0c1445";
  ctx.fillRect(0, 0, w, h);

  const oceanGrad = ctx.createLinearGradient(0, 0, 0, h);
  oceanGrad.addColorStop(0, "#1a237e");
  oceanGrad.addColorStop(0.3, "#0d47a1");
  oceanGrad.addColorStop(0.5, "#1565c0");
  oceanGrad.addColorStop(0.7, "#0d47a1");
  oceanGrad.addColorStop(1, "#1a237e");
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, w, h);

  const continents = [
    { x: 120, y: 55, rx: 28, ry: 35, rot: -0.15, c: "#2e7d32" },
    { x: 140, y: 42, rx: 15, ry: 12, rot: 0.1, c: "#388e3c" },
    { x: 105, y: 50, rx: 12, ry: 18, rot: -0.2, c: "#1b5e20" },
    { x: 150, y: 90, rx: 22, ry: 40, rot: -0.1, c: "#33691e" },
    { x: 155, y: 110, rx: 12, ry: 20, rot: 0.3, c: "#2e7d32" },
    { x: 270, y: 50, rx: 50, ry: 28, rot: 0.05, c: "#4caf50" },
    { x: 280, y: 75, rx: 18, ry: 12, rot: 0.2, c: "#388e3c" },
    { x: 300, y: 55, rx: 25, ry: 20, rot: -0.1, c: "#66bb6a" },
    { x: 295, y: 90, rx: 20, ry: 22, rot: 0.15, c: "#43a047" },
    { x: 310, y: 105, rx: 30, ry: 18, rot: -0.05, c: "#2e7d32" },
    { x: 340, y: 55, rx: 12, ry: 8, rot: 0.3, c: "#81c784" },
    { x: 260, y: 45, rx: 15, ry: 10, rot: -0.3, c: "#4caf50" },
    { x: 350, y: 90, rx: 35, ry: 25, rot: -0.1, c: "#1b5e20" },
    { x: 370, y: 75, rx: 20, ry: 28, rot: 0.15, c: "#388e3c" },
    { x: 395, y: 105, rx: 15, ry: 18, rot: 0.2, c: "#2e7d32" },
    { x: 410, y: 60, rx: 18, ry: 12, rot: -0.2, c: "#66bb6a" },
    { x: 430, y: 155, rx: 35, ry: 28, rot: 0.4, c: "#f9a825" },
    { x: 445, y: 165, rx: 20, ry: 15, rot: -0.1, c: "#f57f17" },
    { x: 150, y: 180, rx: 12, ry: 25, rot: -0.15, c: "#ff8f00" },
    { x: 140, y: 205, rx: 10, ry: 15, rot: 0.2, c: "#ef6c00" },
    { x: 280, y: 140, rx: 25, ry: 15, rot: 0.1, c: "#e65100" },
    { x: 300, y: 155, rx: 15, ry: 20, rot: -0.15, c: "#d84315" },
    { x: 320, y: 145, rx: 10, ry: 8, rot: 0.3, c: "#bf360c" },
  ];

  continents.forEach(({ x, y, rx, ry, rot, c }) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = c;
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(rx * 0.2, -ry * 0.15, rx * 0.5, ry * 0.4, 0.3, 0, Math.PI * 2);
    ctx.fillStyle = c + "cc";
    ctx.fill();
    ctx.restore();
  });

  const iceRegions = [
    { y: 0, h: 18, c: "#e3f2fd" },
    { y: h - 22, h: 22, c: "#e8eaf6" },
  ];
  iceRegions.forEach(({ y: iy, h: ih, c }) => {
    const g = ctx.createLinearGradient(0, iy, 0, iy + ih);
    g.addColorStop(0, iy === 0 ? c : "transparent");
    g.addColorStop(1, iy === 0 ? "transparent" : c);
    ctx.fillStyle = g;
    ctx.fillRect(0, iy, w, ih);
  });

  for (let i = 0; i < 60; i++) {
    const cx = Math.random() * w;
    const cy = Math.random() * h;
    const cr = 3 + Math.random() * 8;
    ctx.beginPath();
    ctx.arc(cx, cy, cr, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${0.03 + Math.random() * 0.04})`;
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function PulseRing({ radius, color, speed, hovered }) {
  const ringRef = useRef();

  useFrame(() => {
    if (!ringRef.current || !hovered) return;
    const s = 1 + Math.sin(Date.now() * speed) * 0.08;
    ringRef.current.scale.set(s, s, s);
    ringRef.current.material.opacity = 0.12 + Math.sin(Date.now() * speed) * 0.08;
  });

  return (
    <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]} visible={hovered}>
      <ringGeometry args={[radius - 0.02, radius + 0.02, 64]} />
      <meshBasicMaterial color={color} transparent opacity={0.15} side={THREE.DoubleSide} />
    </mesh>
  );
}

function OrbitDot({ radius, speed, color, offset, hovered }) {
  const dotRef = useRef();

  useFrame(() => {
    if (!dotRef.current || !hovered) return;
    const t = Date.now() * speed + offset;
    dotRef.current.position.x = Math.cos(t) * radius;
    dotRef.current.position.z = Math.sin(t) * radius;
    dotRef.current.position.y = Math.sin(t * 0.7) * 0.15;
  });

  return (
    <mesh ref={dotRef} visible={hovered}>
      <sphereGeometry args={[0.04, 12, 12]} />
      <meshBasicMaterial color={color} />
    </mesh>
  );
}

function EarthGlobe({ hovered }) {
  const groupRef = useRef();
  const globeRef = useRef();
  const atmosphereRef = useRef();
  const cloudsRef = useRef();
  const targetScale = useRef(1);
  const currentScale = useRef(1);
  const targetSpeed = useRef(0.25);
  const currentSpeed = useRef(0.25);

  const earthTexture = useMemo(() => createEarthTexture(), []);

  const atmosphereMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        side: THREE.BackSide,
        uniforms: {
          glowColor: { value: new THREE.Color("#4fc3f7") },
          glowIntensity: { value: 0.6 },
        },
        vertexShader: `
          varying float intensity;
          void main() {
            vec3 vNormal = normalize(normalMatrix * normal);
            intensity = pow(0.65 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.5);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform vec3 glowColor;
          uniform float glowIntensity;
          varying float intensity;
          void main() {
            vec3 glow = glowColor * intensity;
            gl_FragColor = vec4(glow, intensity * glowIntensity);
          }
        `,
      }),
    []
  );

  useFrame((_, delta) => {
    targetScale.current = hovered ? 1.1 : 1;
    targetSpeed.current = hovered ? 0.6 : 0.25;
    currentScale.current += (targetScale.current - currentScale.current) * delta * 4;
    currentSpeed.current += (targetSpeed.current - currentSpeed.current) * delta * 4;

    if (groupRef.current) {
      groupRef.current.scale.setScalar(currentScale.current);
    }

    if (globeRef.current) {
      globeRef.current.rotation.y += delta * currentSpeed.current;
      globeRef.current.rotation.x = 0.15;
    }

    if (cloudsRef.current) {
      cloudsRef.current.rotation.y += delta * (hovered ? 0.2 : 0.08);
    }

    const targetGlow = hovered ? 1.2 : 0.6;
    const mat = atmosphereMaterial.uniforms.glowIntensity;
    mat.value += (targetGlow - mat.value) * delta * 5;

    if (hovered) {
      const hue = (Date.now() * 0.0003) % 1;
      atmosphereMaterial.uniforms.glowColor.value.setHSL(hue, 0.7, 0.6);
    } else {
      atmosphereMaterial.uniforms.glowColor.value.lerp(new THREE.Color("#4fc3f7"), delta * 3);
    }
  });

  return (
    <group ref={groupRef}>
      <Sphere ref={globeRef} args={[1.5, 48, 48]}>
        <meshStandardMaterial
          map={earthTexture}
          roughness={hovered ? 0.6 : 0.85}
          metalness={hovered ? 0.15 : 0.05}
          emissive={hovered ? "#1a237e" : "#000000"}
          emissiveIntensity={hovered ? 0.15 : 0}
        />
      </Sphere>

      <Sphere ref={cloudsRef} args={[1.52, 32, 32]}>
        <meshBasicMaterial transparent opacity={hovered ? 0.08 : 0.04} color="#ffffff" />
      </Sphere>

      <Sphere ref={atmosphereRef} args={[1.72, 32, 32]} material={atmosphereMaterial} />

      <PulseRing radius={1.9} color="#f97316" speed={0.003} hovered={hovered} />
      <PulseRing radius={2.1} color="#4fc3f7" speed={0.002} hovered={hovered} />
      <PulseRing radius={2.3} color="#a78bfa" speed={0.0025} hovered={hovered} />

      <OrbitDot radius={1.85} speed={0.001} color="#f97316" offset={0} hovered={hovered} />
      <OrbitDot radius={1.85} speed={0.001} color="#4fc3f7" offset={Math.PI} hovered={hovered} />
      <OrbitDot radius={2.05} speed={0.0008} color="#a78bfa" offset={Math.PI / 2} hovered={hovered} />
      <OrbitDot radius={2.05} speed={0.0008} color="#fbbf24" offset={Math.PI * 1.5} hovered={hovered} />
    </group>
  );
}

export default function SpinningGlobe() {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="about-globe w-full h-full min-h-[280px] md:min-h-[320px] cursor-grab active:cursor-grabbing"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Canvas camera={{ position: [0, 0, 4.2], fov: 45 }} dpr={[1, 1.5]}>
        <ambientLight intensity={hovered ? 0.8 : 0.6} />
        <directionalLight position={[5, 3, 5]} intensity={hovered ? 1.6 : 1.2} color="#ffffff" />
        <directionalLight position={[-3, -1, -2]} intensity={hovered ? 0.5 : 0.3} color="#4fc3f7" />
        <pointLight position={[2, 2, 4]} intensity={hovered ? 0.8 : 0.4} color="#f97316" />
        <EarthGlobe hovered={hovered} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={hovered ? 0.8 : 0.4}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={(2 * Math.PI) / 3}
        />
      </Canvas>

      <div
        className="absolute inset-0 rounded-full pointer-events-none transition-opacity duration-500"
        style={{
          opacity: hovered ? 1 : 0,
          background: "radial-gradient(circle, rgba(249,115,22,0.12) 0%, rgba(79,195,247,0.06) 40%, transparent 70%)",
          animation: hovered ? "globe-pulse 2s ease-in-out infinite" : "none",
        }}
      />
    </div>
  );
}
