import { COVER_PRESETS, FONTS, INKS } from "@/hooks/useBooks";

const PATTERNS = [
  { id: "none", label: "Plain" },
  { id: "stars", label: "Stars" },
  { id: "dots", label: "Dots" },
  { id: "lines", label: "Lines" },
];

export default function CoverTools({ book, patchBook, patchCover }) {
  const { cover } = book;

  return (
    <div className="tool-body">
      <div className="tool-group">
        <span className="tool-label">Title & author</span>
        <input
          className="field"
          value={book.title}
          placeholder="Book title"
          onChange={(e) => patchBook({ title: e.target.value })}
        />
        <input
          className="field"
          value={book.author}
          placeholder="Author"
          onChange={(e) => patchBook({ author: e.target.value })}
        />
      </div>

      <div className="tool-group">
        <span className="tool-label">Cover colours</span>
        <div className="swatches">
          {COVER_PRESETS.map(([a, b]) => (
            <button
              key={`${a}-${b}`}
              type="button"
              className={`swatch ${cover.a === a && cover.b === b ? "is-on" : ""}`}
              style={{ background: `linear-gradient(150deg, ${a}, ${b})` }}
              onClick={() => patchCover({ a, b })}
              aria-label="Cover palette"
            />
          ))}
        </div>
        <div className="row-2">
          <input
            type="color"
            className="picker"
            value={cover.a}
            onChange={(e) => patchCover({ a: e.target.value })}
            aria-label="Cover colour one"
          />
          <input
            type="color"
            className="picker"
            value={cover.b}
            onChange={(e) => patchCover({ b: e.target.value })}
            aria-label="Cover colour two"
          />
        </div>
      </div>

      <div className="tool-group">
        <span className="tool-label">Pattern</span>
        <div className="swatches">
          {PATTERNS.map((pattern) => (
            <button
              key={pattern.id}
              type="button"
              className={`mini-btn ${cover.pattern === pattern.id ? "is-on" : ""}`}
              onClick={() => patchCover({ pattern: pattern.id })}
            >
              {pattern.label}
            </button>
          ))}
        </div>
      </div>

      <div className="tool-group">
        <span className="tool-label">Cover typeface</span>
        <div className="font-grid">
          {FONTS.map((font) => (
            <button
              key={font.id}
              type="button"
              className={`font-chip ${cover.font === font.id ? "is-on" : ""}`}
              style={{ fontFamily: font.family }}
              onClick={() => patchCover({ font: font.id })}
            >
              {font.label}
              <em>{font.id}</em>
            </button>
          ))}
        </div>
      </div>

      <div className="tool-group">
        <span className="tool-label">Cover lettering</span>
        <div className="swatches">
          {INKS.map((color) => (
            <button
              key={color}
              type="button"
              className={`swatch ${cover.ink === color ? "is-on" : ""}`}
              style={{ background: color }}
              onClick={() => patchCover({ ink: color })}
              aria-label={`Cover ink ${color}`}
            />
          ))}
        </div>
      </div>

      <p className="hint-line">Changes to the cover save themselves — the spine on the shelf follows along.</p>
    </div>
  );
}