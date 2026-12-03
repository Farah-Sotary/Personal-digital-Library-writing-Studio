const DISCS = [
  { label: "#c9704f", tilt: -8 },
  { label: "#4f7a86", tilt: 6 },
  { label: "#8a6a3a", tilt: -3 },
];

export default function WallVinyls() {
  return (
    <div className="prop vinyl-wall" aria-hidden="true">
      {DISCS.map((disc, i) => (
        <div
          key={i}
          className="wall-vinyl"
          style={{ "--label": disc.label, transform: `rotate(${disc.tilt}deg)` }}
        />
      ))}
    </div>
  );
}