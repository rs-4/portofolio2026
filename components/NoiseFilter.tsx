export default function NoiseFilter() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="pointer-events-none absolute"
    >
      <filter id="noiseFilter">
        <feTurbulence
          className="turbulence"
          type="fractalNoise"
          baseFrequency="1.45"
          numOctaves={3}
          stitchTiles="stitch"
        />
      </filter>
    </svg>
  );
}
