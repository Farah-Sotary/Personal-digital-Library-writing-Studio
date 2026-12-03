import { useRef, useState } from "react";

export default function WindowProp({ curtain, setCurtain, weather }) {
  const clipRef = useRef(null);
  const drag = useRef(null);
  const [dragging, setDragging] = useState(false);

  const startDrag = (e) => {
    e.preventDefault();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {

      /* pointer capture is best-effort */}
    drag.current = {
      startX: e.clientX,
      startCurtain: curtain,
      width: clipRef.current?.getBoundingClientRect().width || 1
    };
    setDragging(true);
  };

  const moveDrag = (e) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.startX;
    const next = Math.min(1, Math.max(0, drag.current.startCurtain - dx / drag.current.width));
    setCurtain(Math.round(next * 100) / 100);
  };

  const endDrag = () => {
    drag.current = null;
    setDragging(false);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") {
      setCurtain((c) => Math.max(0, Math.round((c - 0.08) * 100) / 100));
    }
    if (e.key === "ArrowRight") {
      setCurtain((c) => Math.min(1, Math.round((c + 0.08) * 100) / 100));
    }
  };

  return (
    <div className="prop win">
      <div className="win-rod" />
      <div className="win-frame">
        <div className={`win-glass win--${weather}`}>
          <div className="win-sky" />
          <div className="win-stars" />
          <div className="win-clouds win-clouds--far" />
          <div className="win-hills win-hills--far" />
          <div className="win-hills" />
          <div className="win-clouds win-clouds--near" />
          <div className="win-veil" />
          <div className="win-drops" />
          <div className="win-rain" />
          <div className="win-rain win-rain--near" />
          <div className="win-snow" />
          <div className="win-snow win-snow--near" />
          <div className="win-fog" />
          <div className="win-fog win-fog--near" />
          <div className="win-sheen" />
        </div>

        <div className="win-mullion win-mullion--v" />
        <div className="win-mullion win-mullion--h" />

        <div className="win-curtain-clip" ref={clipRef}>
          <div
            className={`win-curtain rounded ${dragging ? "win-curtain--drag" : ""}`}
            style={{ transform: `translateX(${-curtain * 74}%)` }}
            onPointerDown={startDrag}
            onPointerMove={moveDrag}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onKeyDown={onKeyDown}
            role="slider"
            tabIndex={0}
            aria-label="Slide the curtain"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(curtain * 100)}
            title="Drag to slide the curtain">
            
            <span className="win-curtain-grip" />
          </div>
        </div>

        <div className="win-sill" />
      </div>
    </div>);

}