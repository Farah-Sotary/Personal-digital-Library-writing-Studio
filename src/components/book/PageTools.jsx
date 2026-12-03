import { useState } from "react";
import { Bold, Heading2, ImagePlus, Italic, Trash2, Type } from "lucide-react";
import { FONTS, INKS, PAPERS } from "@/hooks/useBooks";

export default function PageTools({
  page,
  patch,
  photos = [],
  activePhotoId,
  onSelectPhoto,
  onPatchPhoto,
  onDeletePhoto,
  onStyle,
  onClearStyle,
  onPickImage,
  onPickPhoto,
}) {
  const [size, setSize] = useState(17);
  const [ink, setInk] = useState(page.ink);
  const activePhoto = photos.find((p) => p.id === activePhotoId) || null;

  return (
    <div className="tool-body">
      <div className="tool-group">
        <span className="tool-label">Paper colour</span>
        <div className="swatches">
          {PAPERS.map((color) => (
            <button
              key={color}
              type="button"
              className={`swatch ${page.bg === color ? "is-on" : ""}`}
              style={{ background: color }}
              onClick={() => patch({ bg: color })}
              aria-label={`Paper ${color}`}
            />
          ))}
          <input
            type="color"
            className="picker"
            value={/^#[0-9a-f]{6}$/i.test(page.bg) ? page.bg : "#f6ecd9"}
            onChange={(e) => patch({ bg: e.target.value })}
            aria-label="Custom paper colour"
          />
        </div>
      </div>

      <div className="tool-group">
        <span className="tool-label">Typeface</span>
        <div className="font-grid">
          {FONTS.map((font) => (
            <button
              key={font.id}
              type="button"
              className={`font-chip ${page.font === font.id ? "is-on" : ""}`}
              style={{ fontFamily: font.family }}
              onClick={() => patch({ font: font.id })}
            >
              {font.label}
              <em>{font.id}</em>
            </button>
          ))}
        </div>
      </div>

      <div className="tool-group">
        <span className="tool-label">Selected text</span>
        <div className="row-2">
          <button type="button" className="mini-btn" onClick={onClearStyle}>
            <Type />
            Normal
          </button>
          <button
            type="button"
            className="mini-btn"
            onClick={() => onStyle({ fontSize: "1.6em", fontWeight: "700" })}
          >
            <Heading2 />
            Heading
          </button>
        </div>
        <div className="row-2" style={{ marginTop: 6 }}>
          <button type="button" className="mini-btn" onClick={() => onStyle({ fontWeight: "700" })}>
            <Bold />
            Bold
          </button>
          <button type="button" className="mini-btn" onClick={() => onStyle({ fontStyle: "italic" })}>
            <Italic />
            Italic
          </button>
        </div>
        <span className="tool-label" style={{ marginTop: 6 }}>
          Text size · {size}px
        </span>
        <input
          className="slider"
          type="range"
          min="11"
          max="34"
          value={size}
          onChange={(e) => setSize(Number(e.target.value))}
          onPointerUp={() => onStyle({ fontSize: `${size}px` })}
          onKeyUp={() => onStyle({ fontSize: `${size}px` })}
          aria-label="Text size of the selected text"
        />
      </div>

      <div className="tool-group">
        <span className="tool-label">Text colour</span>
        <div className="swatches">
          {INKS.map((color) => (
            <button
              key={color}
              type="button"
              className={`swatch ${ink === color ? "is-on" : ""}`}
              style={{ background: color }}
              onClick={() => {
                setInk(color);
                onStyle({ color });
              }}
              aria-label={`Text colour ${color}`}
            />
          ))}
          <input
            type="color"
            className="picker"
            value={ink}
            onChange={(e) => {
              setInk(e.target.value);
              onStyle({ color: e.target.value });
            }}
            aria-label="Custom text colour"
          />
        </div>
      </div>

      <div className="tool-group">
        <span className="tool-label">Photos</span>
        <div className="row-2">
          <button type="button" className="mini-btn" onClick={onPickImage}>
            <ImagePlus />
            Fill page
          </button>
          <button type="button" className="mini-btn" onClick={onPickPhoto}>
            <ImagePlus />
            Add photo
          </button>
        </div>
        {page.image && (
          <button
            type="button"
            className="mini-btn mini-btn--danger"
            onClick={() => patch({ image: null })}
          >
            <Trash2 />
            Remove background
          </button>
        )}

        {photos.length > 0 && (
          <div className="photo-list">
            {photos.map((photo, i) => (
              <div key={photo.id} className={`photo-row ${photo.id === activePhotoId ? "is-on" : ""}`}>
                <button type="button" className="photo-row-pick" onClick={() => onSelectPhoto(photo.id)}>
                  <img src={photo.src} alt="" />
                  <span>Photo {i + 1}</span>
                </button>
                <button
                  type="button"
                  className="photo-row-del"
                  onClick={() => onDeletePhoto(photo.id)}
                  aria-label={`Delete photo ${i + 1}`}
                >
                  <Trash2 />
                </button>
              </div>
            ))}
          </div>
        )}

        {activePhoto && (
          <>
            <span className="tool-label">Photo size · {activePhoto.size}%</span>
            <input
              className="slider"
              type="range"
              min="12"
              max="100"
              value={activePhoto.size}
              onChange={(e) => onPatchPhoto(activePhoto.id, { size: Number(e.target.value) })}
              aria-label="Size of the selected photo"
            />
          </>
        )}

        <p className="hint-line">
          Add as many photos as you like — click one on the page or in this list to size or delete it. Text
          size and colour change only the words you select.
        </p>
      </div>
    </div>
  );
}