export const logoVertex = /* glsl */ `
uniform float uTime;
uniform float uForm;
uniform float uScatter;
uniform float uSize;
uniform float uLight;
uniform vec3 uMouse;
uniform float uMousePower;
attribute vec3 aStart;
attribute vec4 aSeed;
attribute float aGold;
varying vec3 vColor;
varying float vAlpha;

void main() {
  // Each grain leaves the dunes in its own time, bottom of the letter first.
  float delay = aSeed.x * 0.3 + (position.y + 1.4) * 0.09;
  float form = smoothstep(delay, delay + 0.45, uForm);
  vec3 p = mix(aStart, position, form);

  // Midway it is carried round by the wind.
  float airborne = sin(form * 3.14159);
  float turn = uTime * 0.9 + aSeed.y * 6.2831 + form * 5.0;
  p += airborne * vec3(sin(turn) * (0.5 + aSeed.z), aSeed.w * 0.7, cos(turn) * (0.5 + aSeed.z));

  // At rest the letter still breathes.
  p += form * 0.012 * vec3(
    sin(uTime * 1.4 + aSeed.y * 40.0),
    cos(uTime * 1.2 + aSeed.z * 40.0),
    sin(uTime * 1.1 + aSeed.w * 40.0)
  );

  // Some grains keep blowing off the wave and fade out.
  float loose = step(0.93, aSeed.z) * form;
  float life = fract(uTime * (0.07 + aSeed.x * 0.08) + aSeed.w);
  p += loose * vec3(life * (1.6 + aSeed.y * 1.6), sin(life * 5.0 + aSeed.y * 6.0) * 0.22 + life * 0.35, life * (aSeed.x - 0.4) * 2.0);

  // The pointer pushes grains aside and towards the viewer.
  vec2 away = p.xy - uMouse.xy;
  float reach = length(away);
  float push = pow(smoothstep(0.95, 0.0, reach), 1.6) * uMousePower * form;
  p.xy += (away / max(reach, 0.001)) * push * 0.5;
  p.z += push * (0.3 + aSeed.y * 1.1);

  // Scrolling away hands the letter back to the wind.
  float leave = smoothstep(aSeed.x * 0.45, aSeed.x * 0.45 + 0.55, uScatter);
  p += leave * vec3(2.0 + aSeed.y * 5.0, 0.4 + aSeed.z * 2.4 + sin(uTime + aSeed.w * 9.0) * 0.3, (aSeed.w - 0.3) * 5.0);

  vec4 view = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * view;
  gl_PointSize = uSize * (0.55 + aSeed.w * 0.9) * (1.0 + push * 1.2) / -view.z;

  // Lit from the upper left, with a band of light passing over now and then.
  float shade = clamp(0.36 + aSeed.y * 0.4 + position.z * 0.5 + position.y * 0.24 - position.x * 0.1, 0.0, 1.0);
  float band = mod(uTime * 0.9, 9.0) - 3.0;
  float sweep = exp(-pow((position.x + position.y * 0.45 - band) * 1.9, 2.0));
  float glint = step(0.985, aSeed.x) * pow(0.5 + 0.5 * sin(uTime * 3.0 + aSeed.y * 60.0), 8.0);

  vec3 goldDark = mix(vec3(0.42, 0.27, 0.07), vec3(1.0, 0.80, 0.42), shade);
  vec3 stemDark = mix(vec3(0.09, 0.16, 0.42), vec3(0.88, 0.93, 1.0), shade * shade);
  vec3 goldLight = mix(vec3(0.42, 0.28, 0.05), vec3(0.84, 0.64, 0.20), shade);
  vec3 stemLight = mix(vec3(0.03, 0.07, 0.20), vec3(0.17, 0.28, 0.58), shade);
  vec3 sand = mix(goldDark, goldLight, uLight);
  vec3 letter = mix(mix(stemDark, stemLight, uLight), sand, aGold);

  // On the ground every grain is sand. It takes its color as it settles.
  vColor = mix(sand, letter, form) + (sweep * 0.55 + push * 0.5) * vec3(1.0, 0.85, 0.5) * (1.0 - uLight * 0.6);
  vColor += glint * (1.0 - uLight) * 1.2;
  vAlpha = (0.35 + 0.65 * form) * (1.0 - leave) * mix(1.0, 1.0 - life, loose);
}
`;

export const duneVertex = /* glsl */ `
uniform float uTime;
uniform float uSize;
uniform float uLight;
attribute float aSeed;
varying vec3 vColor;
varying float vAlpha;

// Long backs and short faces: sand climbs one side and slips down the other.
float crest(float x) {
  float f = fract(x);
  return f < 0.72 ? smoothstep(0.0, 0.72, f) : 1.0 - smoothstep(0.72, 1.0, f);
}

float dune(vec2 p) {
  float bend = sin(p.y * 0.55 + 0.6) * 0.35 + sin(p.x * 0.3) * 0.12;
  float h = crest(p.x * 0.16 + bend + uTime * 0.006) * 0.95;
  h += crest(p.x * 0.33 - p.y * 0.21 + 0.3 + uTime * 0.01) * 0.34;
  h += sin(p.x * 7.0 + p.y * 3.0 + bend * 9.0 - uTime * 0.35) * 0.018;
  return h;
}

void main() {
  vec3 p = position;
  float h = dune(p.xz);
  float slope = dune(p.xz + vec2(0.06, 0.0)) - h;
  p.y += h;

  vec4 view = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * view;
  gl_PointSize = uSize * (0.6 + aSeed * 0.8) / -view.z;

  float lit = smoothstep(-0.05, 0.035, slope);
  vec3 night = mix(vec3(0.05, 0.09, 0.24), vec3(1.0, 0.74, 0.32), lit * (0.4 + 0.6 * aSeed));
  vec3 day = mix(vec3(0.24, 0.32, 0.55), vec3(0.76, 0.57, 0.19), lit);
  vColor = mix(night, day, uLight);

  // Fade into the distance and towards the sides.
  float far = smoothstep(-15.0, -6.5, view.z);
  float side = smoothstep(9.0, 4.0, abs(p.x));
  vAlpha = far * side * mix(0.95, 0.75, uLight);
}
`;

export const grainFragment = /* glsl */ `
varying vec3 vColor;
varying float vAlpha;

void main() {
  float d = length(gl_PointCoord - 0.5);
  float alpha = smoothstep(0.5, 0.18, d) * vAlpha;
  if (alpha < 0.01) discard;
  gl_FragColor = vec4(vColor, alpha);
}
`;

export const haloVertex = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const haloFragment = /* glsl */ `
uniform float uTime;
uniform float uPower;
varying vec2 vUv;

void main() {
  vec2 p = vUv - 0.5;
  float d = length(p * vec2(1.0, 1.15));
  // A soft light behind the letter that swells and settles.
  float glow = pow(smoothstep(0.5, 0.0, d), 2.2) * (0.9 + 0.1 * sin(uTime * 0.6));
  // A touch of noise hides banding in the dark gradient.
  float noise = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  vec3 color = mix(vec3(0.16, 0.25, 0.62), vec3(0.86, 0.64, 0.24), smoothstep(0.42, 0.08, d));
  gl_FragColor = vec4(color, clamp(glow * uPower + (noise - 0.5) * 0.008, 0.0, 1.0));
}
`;
