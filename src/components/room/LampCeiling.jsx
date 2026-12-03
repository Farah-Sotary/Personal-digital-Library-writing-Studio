export default function LampCeiling({ on, onToggle }) {
  return (
    <button
      type="button"
      className={`prop lamp ${on ? "lamp--on" : ""}`}
      onClick={onToggle}
      aria-pressed={on}
      aria-label={on ? "Turn the ceiling lamp off" : "Turn the ceiling lamp on"}
      title={on ? "Click to turn the lamp off" : "Click to turn the lamp on"}
    >
      <span className="lamp-cone" />
      <span className="lamp-cord" />
      <span className="lamp-shade" />
      <span className="lamp-bulb" />
    </button>
  );
}