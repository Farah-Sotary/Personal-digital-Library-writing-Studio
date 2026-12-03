import { useRef, useState } from "react";
import { X } from "lucide-react";

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export default function PhotoLayer({ photo, selected, onSelect, onMove, onDelete }) {
  const drag = useRef(null);
  const [dragging, setDragging] = useState(false);

  const box = () => document.querySelector(".book-page")?.getBoundingClientRect();

  const onDown = (e) => {
    e.preventDefault();
    onSelect();
    const rect = box();
    if (!rect) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* pointer capture is best-effort */
    }
    drag.current = { startX: e.clientX, startY: e.clientY, x: photo.x, y: photo.y, rect };
    setDragging(true);
  };

  const onDrag = (e) => {
    if (!drag.current) return;
    const { startX, startY, x, y, rect } = drag.current;
    onMove({
      x: Math.round(clamp(x + ((e.clientX - startX) / rect.width) * 100, 0, 100 - photo.size)),
      y: Math.round(clamp(y + ((e.clientY - startY) / rect.height) * 100, 0, 96)),
    });
  };

  const onUp = () => {
    drag.current = null;
    setDragging(false);
  };

  return (
    <div
      className={`page-placed ${selected ? "page-placed--selected" : ""} ${
        dragging ? "page-placed--drag" : ""
      }`}
      style={{ left: `${photo.x}%`, top: `${photo.y}%`, width: `${photo.size}%` }}
      onPointerDown={onDown}
      onPointerMove={onDrag}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      role="presentation"
    >
      <img src={photo.src} alt="" draggable={false} />
      {selected && (
        <button
          type="button"
          className="page-placed-del"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={onDelete}
          aria-label="Delete this photo"
        >
          <X />
        </button>
      )}
    </div>
  );
}