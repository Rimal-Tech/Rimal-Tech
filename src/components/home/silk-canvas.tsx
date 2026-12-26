"use client";

import { useInView } from "motion/react";
import { useEffect, useRef } from "react";
import { queries } from "@/lib/media";
import { useTheme } from "@/lib/theme";

const vertex = `
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`;

// Folded dunes of light. Each fold brightens slowly along its back, then drops
// into shade, the way sand does.
const fragment = `
precision highp float;
uniform vec2 uSize;
uniform float uTime;
uniform vec2 uPointer;
uniform float uLight;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + 1.0), f.x), f.y);
}

float fbm(vec2 p) {
  return noise(p) * 0.6 + noise(p * 2.03 + 7.1) * 0.28 + noise(p * 4.1 + 3.7) * 0.12;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uSize;
  vec2 p = (gl_FragCoord.xy - 0.5 * uSize) / uSize.y;
  vec2 pointer = (uPointer - 0.5) * uSize / uSize.y;
  float near = exp(-dot(p - pointer, p - pointer) * 5.0);

  float t = uTime * 0.07;
  vec2 warp = vec2(fbm(p * 1.1 + t), fbm(p * 1.1 + vec2(5.2, 1.3) - t * 0.8));
  float height = fbm(p * vec2(0.9, 1.5) + warp * 1.4 + vec2(-t * 0.6, 0.0));
  float phase = (p.y * 1.25 + p.x * 0.28 + height * 1.5 + near * 0.1) * 3.4 - t * 1.6;
  float fold = fract(phase);
  float back = smoothstep(0.0, 0.9, fold) * smoothstep(1.0, 0.94, fold);
  back = pow(back, 2.4);

  vec3 shade = mix(vec3(0.02, 0.035, 0.086), vec3(0.965, 0.969, 0.984), uLight);
  vec3 body = mix(vec3(0.075, 0.14, 0.36), vec3(0.86, 0.885, 0.95), uLight);
  vec3 sand = mix(vec3(0.80, 0.60, 0.21), vec3(0.87, 0.71, 0.33), uLight);
  vec3 crest = mix(vec3(1.0, 0.89, 0.60), vec3(0.98, 0.89, 0.64), uLight);

  vec3 color = mix(shade, body, smoothstep(0.25, 0.75, height) * 0.8);
  color = mix(color, sand, back * (0.55 + near * 0.45));
  color = mix(color, crest, pow(back, 5.0) * (0.45 + near * 0.55));

  // Melt into the sections above and below.
  float inside = smoothstep(0.0, 0.3, uv.y) * smoothstep(1.0, 0.7, uv.y);
  color = mix(shade, color, inside);
  color += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) / 160.0;
  gl_FragColor = vec4(color, 1.0);
}
`;

function createProgram(gl: WebGLRenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return program;
}

export function SilkCanvas() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const inView = useInView(canvas, { margin: "20% 0px" });
  const light = useTheme() === "light";
  const time = useRef(0);

  useEffect(() => {
    const element = canvas.current;
    const gl = element?.getContext("webgl", { antialias: false });
    if (!inView || !element || !gl) return;

    const program = createProgram(gl);
    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    const position = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const uSize = uniform("uSize");
    const uTime = uniform("uTime");
    const uPointer = uniform("uPointer");
    gl.uniform1f(uniform("uLight"), light ? 1 : 0);

    const goal = { x: 0.5, y: 0.5 };
    const pointer = { x: 0.5, y: 0.5 };
    function onMove(event: PointerEvent) {
      const box = element!.getBoundingClientRect();
      goal.x = (event.clientX - box.left) / box.width;
      goal.y = 1 - (event.clientY - box.top) / box.height;
    }

    const still = matchMedia(queries.reducedMotion).matches;
    let frame = 0;
    let last = performance.now();

    function draw(now: number) {
      // Soft shapes hide the lower resolution, which saves most of the work.
      const width = Math.round(element!.clientWidth * 0.6);
      const height = Math.round(element!.clientHeight * 0.6);
      if (element!.width !== width || element!.height !== height) {
        element!.width = width;
        element!.height = height;
        gl!.viewport(0, 0, width, height);
      }
      time.current += Math.min(now - last, 50) / 1000;
      last = now;
      pointer.x += (goal.x - pointer.x) * 0.05;
      pointer.y += (goal.y - pointer.y) * 0.05;
      gl!.uniform2f(uSize, width, height);
      gl!.uniform1f(uTime, time.current + 20);
      gl!.uniform2f(uPointer, pointer.x, pointer.y);
      gl!.drawArrays(gl!.TRIANGLES, 0, 3);
      if (!still) frame = requestAnimationFrame(draw);
    }

    addEventListener("pointermove", onMove, { passive: true });
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", onMove);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, [inView, light]);

  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      className="absolute inset-0 size-full"
    />
  );
}
