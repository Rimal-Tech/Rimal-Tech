"use client";

import { PerformanceMonitor, Sparkles } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { type RefObject, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { sceneReady } from "@/lib/signal";
import { useTheme } from "@/lib/theme";
import { sampleLogo } from "./sample-logo";
import {
  duneVertex,
  grainFragment,
  haloFragment,
  haloVertex,
  logoVertex,
} from "./shaders";

const letterHeight = 2.3;
const letterY = 1.3;
const floorY = -2.55;

const quality = {
  high: { logo: 56000, dunes: 46000, dust: 90, dpr: 1.75, grain: 1 },
  low: { logo: 17000, dunes: 9000, dust: 30, dpr: 1.5, grain: 1.35 },
};

export type SceneProps = {
  // How far the hero has scrolled away, from 0 to 1.
  scroll: RefObject<number>;
  forming: boolean;
  visible: boolean;
  lite: boolean;
};

type PartProps = Omit<SceneProps, "visible"> & {
  pointer: RefObject<THREE.Vector2>;
};

function Letter({ scroll, forming, lite, pointer }: PartProps) {
  const settings = lite ? quality.low : quality.high;
  const light = useTheme() === "light";
  const group = useRef<THREE.Group>(null);
  const material = useRef<THREE.ShaderMaterial>(null);
  const halo = useRef<THREE.ShaderMaterial>(null);
  const viewport = useThree((state) => state.viewport);
  const dpr = useThree((state) => state.viewport.dpr);

  const grains = useMemo(
    () => sampleLogo(settings.logo, letterHeight, 0.42, floorY - letterY),
    [settings.logo],
  );
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uForm: { value: 0 },
      uScatter: { value: 0 },
      uSize: { value: 0 },
      uLight: { value: 0 },
      uMouse: { value: new THREE.Vector3(9, 9, 0) },
      uMousePower: { value: 0 },
    }),
    [],
  );
  const haloUniforms = useMemo(
    () => ({ uTime: { value: 0 }, uPower: { value: 0 } }),
    [],
  );

  // Leave room at the sides on narrow screens.
  const fit = Math.min(1, (viewport.width * 0.52) / (letterHeight * 0.8));

  useFrame((state, frameTime) => {
    if (!material.current || !halo.current || !group.current) return;
    const delta = Math.min(frameTime, 0.05);
    const ease = 1 - Math.exp(-delta * 5);
    const u = material.current.uniforms;

    u.uTime.value += delta;
    u.uSize.value = 15.5 * settings.grain * dpr * fit;
    u.uLight.value = light ? 1 : 0;
    if (forming) u.uForm.value = Math.min(1, u.uForm.value + delta / 3.1);
    u.uScatter.value += (scroll.current * 1.15 - u.uScatter.value) * ease;

    // Pointer position on the plane of the letter.
    const mouse = u.uMouse.value as THREE.Vector3;
    const x =
      ((pointer.current.x * viewport.width) / 2 - group.current.position.x) /
      fit;
    const y =
      ((pointer.current.y * viewport.height) / 2 - group.current.position.y) /
      fit;
    const speed = Math.hypot(x - mouse.x, y - mouse.y);
    mouse.x += (x - mouse.x) * ease;
    mouse.y += (y - mouse.y) * ease;
    const power = Math.min(1, 0.45 + speed * 0.9);
    u.uMousePower.value += (power - u.uMousePower.value) * ease;

    const sway = Math.sin(state.clock.elapsedTime * 0.35) * 0.2;
    group.current.rotation.y +=
      (sway + pointer.current.x * 0.32 - group.current.rotation.y) * ease * 0.5;
    group.current.rotation.x +=
      (-pointer.current.y * 0.14 - group.current.rotation.x) * ease * 0.5;

    const h = halo.current.uniforms;
    h.uTime.value += delta;
    h.uPower.value =
      u.uForm.value * (light ? 0.3 : 0.42) * (1 - scroll.current);
  });

  return (
    <>
      <mesh position={[0, letterY, -1.6]} scale={fit}>
        <planeGeometry args={[9.5, 8]} />
        <shaderMaterial
          ref={halo}
          uniforms={haloUniforms}
          vertexShader={haloVertex}
          fragmentShader={haloFragment}
          transparent
          depthWrite={false}
        />
      </mesh>
      <group ref={group} position={[0, letterY, 0]} scale={fit}>
        <points frustumCulled={false}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[grains.positions, 3]}
            />
            <bufferAttribute
              attach="attributes-aStart"
              args={[grains.starts, 3]}
            />
            <bufferAttribute
              attach="attributes-aSeed"
              args={[grains.seeds, 4]}
            />
            <bufferAttribute
              attach="attributes-aGold"
              args={[grains.gold, 1]}
            />
          </bufferGeometry>
          <shaderMaterial
            ref={material}
            uniforms={uniforms}
            vertexShader={logoVertex}
            fragmentShader={grainFragment}
            transparent
            depthWrite={false}
          />
        </points>
      </group>
    </>
  );
}

function Dunes({ lite }: { lite: boolean }) {
  const settings = lite ? quality.low : quality.high;
  const light = useTheme() === "light";
  const material = useRef<THREE.ShaderMaterial>(null);
  const dpr = useThree((state) => state.viewport.dpr);

  const { positions, seeds } = useMemo(() => {
    const positions = new Float32Array(settings.dunes * 3);
    const seeds = new Float32Array(settings.dunes);
    // A low-discrepancy sequence covers the ground evenly without a grid.
    for (let i = 0; i < settings.dunes; i++) {
      positions[i * 3] = (((i * 0.7548776662) % 1) - 0.5) * 18;
      positions[i * 3 + 1] = floorY - 0.45;
      positions[i * 3 + 2] = ((i * 0.5698402909) % 1) * 11 - 7;
      seeds[i] = (i * 0.6180339887) % 1;
    }
    return { positions, seeds };
  }, [settings.dunes]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSize: { value: 0 },
      uLight: { value: 0 },
    }),
    [],
  );

  useFrame((_, delta) => {
    if (!material.current) return;
    const u = material.current.uniforms;
    u.uTime.value += Math.min(delta, 0.05);
    u.uSize.value = 20 * settings.grain * dpr;
    u.uLight.value = light ? 1 : 0;
  });

  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aSeed" args={[seeds, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={duneVertex}
        fragmentShader={grainFragment}
        transparent
        depthWrite={false}
      />
    </points>
  );
}

// Moves the camera a little with the pointer, for depth.
function CameraDrift({ pointer }: Pick<PartProps, "pointer">) {
  useFrame(({ camera }, delta) => {
    const ease = 1 - Math.exp(-Math.min(delta, 0.05) * 2);
    camera.position.x += (pointer.current.x * 0.45 - camera.position.x) * ease;
    camera.position.y += (pointer.current.y * 0.2 - camera.position.y) * ease;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function SandScene({
  scroll,
  forming,
  visible,
  lite,
  pointer,
}: SceneProps & Pick<PartProps, "pointer">) {
  const settings = lite ? quality.low : quality.high;
  const [dpr, setDpr] = useState(Math.min(devicePixelRatio, settings.dpr));

  return (
    <Canvas
      dpr={dpr}
      frameloop={visible ? "always" : "never"}
      camera={{ position: [0, 0, 10], fov: 35 }}
      gl={{
        antialias: false,
        alpha: true,
        powerPreference: "high-performance",
      }}
      onCreated={() => sceneReady.fire()}
      style={{ pointerEvents: "none" }}
    >
      <PerformanceMonitor
        onDecline={() => setDpr((current) => Math.max(0.75, current - 0.35))}
      />
      <CameraDrift pointer={pointer} />
      <Dunes lite={lite} />
      <Letter scroll={scroll} forming={forming} lite={lite} pointer={pointer} />
      <Sparkles
        count={settings.dust}
        scale={[12, 7, 5]}
        size={2.4}
        speed={0.35}
        opacity={0.55}
        color="#e9c873"
      />
    </Canvas>
  );
}
