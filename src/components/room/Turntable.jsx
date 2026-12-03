import { useState } from "react";
import { usePlayer } from "@/components/room/PlayerProvider";

const hasFiles = (e) => Array.from(e.dataTransfer?.types || []).includes("Files");

export default function Turntable({ onOpen, active }) {
  const { playing, addFiles } = usePlayer();
  const [dropping, setDropping] = useState(false);
  const [busy, setBusy] = useState(false);

  const onDragOver = (e) => {
    if (!hasFiles(e)) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
    setDropping(true);
  };

  const onDrop = async (e) => {
    e.preventDefault();
    setDropping(false);
    setBusy(true);
    await addFiles(e.dataTransfer.files);
    setBusy(false);
    onOpen();
  };

  return (
    <div className="prop desk">
      <div className="desk-slab" />
      <div className="desk-leg desk-leg--l" />
      <div className="desk-leg desk-leg--r" />
      <button
        type="button"
        className={`tt ${active ? "tt--active" : ""} ${dropping ? "tt--drop" : ""}`}
        onClick={onOpen}
        onDragOver={onDragOver}
        onDragLeave={() => setDropping(false)}
        onDrop={onDrop}
        aria-label="Open the record player, or drop audio files here to add them"
        aria-expanded={Boolean(active)}
        title="Click to open the player · drop songs here"
      >
        <span className="tt-plinth" />
        <span className="tt-trim" />

        <span className="tt-platter">
          <span className={`tt-record ${playing ? "tt-record--spin" : ""}`}>
            <span className="tt-sheen" />
            <span className="tt-label" />
            <span className="tt-spindle" />
          </span>
        </span>

        <span className={`tt-arm ${playing ? "tt-arm--on" : ""}`}>
          <span className="tt-headshell" />
        </span>

        <span className="tt-knobs">
          <span className="tt-knob" />
          <span className="tt-knob" />
        </span>
        <span className={`tt-led ${playing ? "tt-led--on" : ""}`} />

        <span className="tt-hint">
          {busy ? "loading songs…" : dropping ? "drop your songs" : "open player"}
        </span>
      </button>
    </div>
  );
}