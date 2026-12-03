import { Plus } from "lucide-react";
import { fontFamily } from "@/hooks/useBooks";

// scattered once at load, identical on server and client
const STARS = (() => {
  let seed = 20240117;
  const rand = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
  return Array.from({ length: 34 }, () => ({
    top: `${(4 + rand() * 88).toFixed(1)}%`,
    left: `${(3 + rand() * 92).toFixed(1)}%`,
    size: 5 + Math.round(rand() * 5),
    opacity: (0.3 + rand() * 0.55).toFixed(2),
  }));
})();

const PATTERNS = {
  dots: "radial-gradient(rgba(255,255,255,.3) 1.4px, transparent 1.6px)",
  lines: "repeating-linear-gradient(180deg, rgba(255,255,255,.13) 0 1px, transparent 1px 13px)",
};

export default function PageRail({ book, activeId, onSelect, onAdd }) {
  const pattern = PATTERNS[book.cover.pattern];
  const coverBackground = `${
    pattern ? `${pattern}, ` : ""
  }linear-gradient(150deg, ${book.cover.a}, ${book.cover.b})`;

  return (
    <aside className="book-rail">
      <span className="rail-head">Cover</span>
      <div
        className="rail-cover"
        style={{
          background: coverBackground,
          backgroundSize: book.cover.pattern === "dots" ? "15px 15px" : "auto",
          color: book.cover.ink,
        }}
      >
        {book.cover.pattern === "stars" && (
          <span className="rail-cover-stars" aria-hidden="true">
            {STARS.map((star, i) => (
              <span
                key={i}
                style={{
                  top: star.top,
                  left: star.left,
                  fontSize: `${star.size}px`,
                  opacity: star.opacity,
                }}
              >
                ★
              </span>
            ))}
          </span>
        )}
        <span className="rail-cover-title" style={{ fontFamily: fontFamily(book.cover.font) }}>
          {book.title}
        </span>
        <span className="rail-cover-author">{book.author}</span>
      </div>

      <span className="rail-head" style={{ marginTop: 4 }}>
        Pages
      </span>
      <div className="rail-pages">
        {book.pages.map((page, i) => (
          <button
            key={page.id}
            type="button"
            className={`page-thumb ${page.id === activeId ? "page-thumb--active" : ""}`}
            onClick={() => onSelect(page.id)}
            aria-label={`Page ${i + 1}`}
          >
            <span
              className="page-thumb-swatch"
              style={{ background: page.bg, color: page.ink, fontFamily: fontFamily(page.font) }}
            >
              {page.text.slice(0, 60) || "·"}
            </span>
            <span className="page-thumb-label">Page {i + 1}</span>
          </button>
        ))}
      </div>

      <button type="button" className="rail-add" onClick={onAdd}>
        <Plus size={13} />
        New page
      </button>
    </aside>
  );
}