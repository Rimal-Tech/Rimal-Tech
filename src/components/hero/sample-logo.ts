import { goldPath, logoViewBox, stemPath } from "@/components/ui/logo-paths";

const [left, top, width, height] = logoViewBox.split(" ").map(Number);
const scale = 0.4;

type Sample = {
  positions: Float32Array;
  starts: Float32Array;
  seeds: Float32Array;
  // 1 for the golden wave, 0 for the stem.
  gold: Float32Array;
};

// Scatters `count` grains through the logo, given a little thickness, and
// gives each one a resting place on the dunes to rise from.
export function sampleLogo(
  count: number,
  size: number,
  depth: number,
  floor: number,
): Sample {
  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil(width * scale);
  canvas.height = Math.ceil(height * scale);
  const context = canvas.getContext("2d", { willReadFrequently: true })!;
  context.scale(scale, scale);
  context.translate(-left, -top);
  context.fillStyle = "#f00";
  context.fill(new Path2D(stemPath));
  context.fillStyle = "#0f0";
  context.fill(new Path2D(goldPath));

  const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
  const filled = (x: number, y: number) =>
    data[(y * canvas.width + x) * 4 + 3] > 128;

  const inside: number[] = [];
  const edge: number[] = [];
  for (let y = 1; y < canvas.height - 1; y++) {
    for (let x = 1; x < canvas.width - 1; x++) {
      if (!filled(x, y)) continue;
      const index = y * canvas.width + x;
      inside.push(index);
      if (
        !filled(x - 1, y) ||
        !filled(x + 1, y) ||
        !filled(x, y - 1) ||
        !filled(x, y + 1)
      ) {
        edge.push(index);
      }
    }
  }

  const positions = new Float32Array(count * 3);
  const starts = new Float32Array(count * 3);
  const seeds = new Float32Array(count * 4);
  const gold = new Float32Array(count);
  const unit = size / canvas.height;

  for (let i = 0; i < count; i++) {
    // Extra grains along the outline keep the letter crisp.
    const onEdge = Math.random() < 0.2;
    const pool = onEdge ? edge : inside;
    const index = pool[Math.floor(Math.random() * pool.length)];
    const x = (index % canvas.width) + Math.random();
    const y = Math.floor(index / canvas.width) + Math.random();
    const onFace = !onEdge && Math.random() < 0.7;
    const z = onFace
      ? Math.sign(Math.random() - 0.35) * 0.5
      : Math.random() - 0.5;

    positions.set(
      [
        (x - canvas.width / 2) * unit,
        (canvas.height / 2 - y) * unit,
        z * depth,
      ],
      i * 3,
    );
    starts.set(
      [
        (Math.random() - 0.5) * 11,
        floor + Math.random() * 0.25,
        (Math.random() - 0.6) * 5,
      ],
      i * 3,
    );
    seeds.set(
      [Math.random(), Math.random(), Math.random(), Math.random()],
      i * 4,
    );
    gold[i] = data[index * 4 + 1] > data[index * 4] ? 1 : 0;
  }

  return { positions, starts, seeds, gold };
}
