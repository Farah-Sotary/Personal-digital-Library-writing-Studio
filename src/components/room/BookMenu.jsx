import { useEffect } from "react";
import { Palette, PenLine, Trash2 } from "lucide-react";

export default function BookMenu({ book, x, y, onClose, onAction }) {
  useEffect(() => {
    const close = (e) => {
      if (!(e.target instanceof Element) || !e.target.closest(".book-menu")) onClose();
    };
    window.addEventListener("pointerdown", close);
    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("pointerdown", close);
      window.removeEventListener("keydown", handleKey);
    };
    function handleKey(e) {
      if (e.key === "Escape") onClose();
    }
  }, [onClose]);

  const left = Math.min(Math.max(x, 110), typeof window !== "undefined" ? window.innerWidth - 110 : x);
  const top = Math.max(y, 190);

  return (
    <div className="book-menu" style={{ left, top }} role="menu">
      <p className="book-menu-label">{book.title}</p>
      <button type="button" role="menuitem" onClick={() => onAction("write")}>
        <PenLine />
        Write in book
      </button>
      <button type="button" role="menuitem" onClick={() => onAction("cover")}>
        <Palette />
        Edit cover
      </button>
      <button type="button" role="menuitem" className="danger" onClick={() => onAction("delete")}>
        <Trash2 />
        Delete book
      </button>
    </div>
  );
}