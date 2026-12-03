import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Trash2, X } from "lucide-react";
import PageRail from "@/components/book/PageRail";
import PageTools from "@/components/book/PageTools";
import CoverTools from "@/components/book/CoverTools";
import PhotoLayer from "@/components/book/PhotoLayer";
import { makePage, makePhoto, fontFamily } from "@/hooks/useBooks";
import { compressImage } from "@/lib/images";

const CSS_PROPS = {
  fontSize: "font-size",
  color: "color",
  fontWeight: "font-weight",
  fontStyle: "font-style",
};

export default function BookEditor({ book, tab = "page", onChange, onClose }) {
  const [panel, setPanel] = useState(tab === "cover" ? "cover" : "page");
  const [activeId, setActiveId] = useState(book.pages[0]?.id || null);
  const [activePhotoId, setActivePhotoId] = useState(null);
  const fileRef = useRef(null);
  const photoRef = useRef(null);
  const textRef = useRef(null);
  const savedRange = useRef(null);

  const page = book.pages.find((p) => p.id === activeId) || book.pages[0];
  const photos = page?.photos || [];

  // load the page's rich text when the page changes (never while typing)
  useEffect(() => {
    if (textRef.current) textRef.current.innerHTML = page?.html || "";
    savedRange.current = null;
    setActivePhotoId(null);
  }, [page?.id]);

  // remember the last selection made inside the page text
  useEffect(() => {
    const onSelectionChange = () => {
      const el = textRef.current;
      const selection = window.getSelection();
      if (!el || !selection || selection.rangeCount === 0) return;
      const range = selection.getRangeAt(0);
      if (el.contains(range.commonAncestorContainer)) savedRange.current = range.cloneRange();
    };
    document.addEventListener("selectionchange", onSelectionChange);
    return () => document.removeEventListener("selectionchange", onSelectionChange);
  }, []);

  const patchBook = (patch) => onChange({ ...book, ...patch });
  const patchCover = (patch) => onChange({ ...book, cover: { ...book.cover, ...patch } });
  const patchPage = (patch) =>
    onChange({ ...book, pages: book.pages.map((p) => (p.id === page.id ? { ...p, ...patch } : p)) });

  const syncText = () => {
    const el = textRef.current;
    if (!el) return;
    patchPage({ html: el.innerHTML, text: el.innerText });
  };

  const selectionInText = () => {
    const el = textRef.current;
    const range = savedRange.current;
    if (!el || !range || range.collapsed) return null;
    if (!el.contains(range.commonAncestorContainer)) return null;
    return range;
  };

  // restyle only the text the writer selected
  const applyStyle = (styles) => {
    const range = selectionInText();
    if (!range) return false;

    const fragment = range.extractContents();
    fragment.querySelectorAll?.("span").forEach((span) => {
      Object.keys(styles).forEach((prop) => span.style.removeProperty(CSS_PROPS[prop] || prop));
      if (!span.getAttribute("style")) span.replaceWith(...span.childNodes);
    });

    const wrapper = document.createElement("span");
    Object.assign(wrapper.style, styles);
    wrapper.appendChild(fragment);
    range.insertNode(wrapper);

    const next = document.createRange();
    next.selectNodeContents(wrapper);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(next);
    savedRange.current = next.cloneRange();

    syncText();
    return true;
  };

  const clearStyle = () => {
    const range = selectionInText();
    if (!range) return false;

    const fragment = range.extractContents();
    fragment.querySelectorAll?.("span").forEach((span) => {
      span.removeAttribute("style");
      span.replaceWith(...span.childNodes);
    });
    const first = fragment.firstChild;
    const last = fragment.lastChild;
    range.insertNode(fragment);

    if (first && last) {
      const next = document.createRange();
      next.setStartBefore(first);
      next.setEndAfter(last);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(next);
      savedRange.current = next.cloneRange();
    }

    syncText();
    return true;
  };

  const addPage = () => {
    const next = makePage({ bg: page?.bg, font: page?.font, ink: page?.ink, size: page?.size });
    onChange({ ...book, pages: [...book.pages, next] });
    setActiveId(next.id);
  };

  const deletePage = (id) => {
    if (book.pages.length <= 1) return;
    const pages = book.pages.filter((p) => p.id !== id);
    onChange({ ...book, pages });
    if (id === activeId) setActiveId(pages[0].id);
    setActivePhotoId(null);
  };

  const movePage = (id, dir) => {
    const i = book.pages.findIndex((p) => p.id === id);
    const j = i + dir;
    if (i < 0 || j < 0 || j >= book.pages.length) return;
    const pages = [...book.pages];
    [pages[i], pages[j]] = [pages[j], pages[i]];
    onChange({ ...book, pages });
  };

  const onPickImage = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const data = await compressImage(file);
    patchPage({ image: data });
  };

  const onPickPhoto = async (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = "";
    if (!files.length) return;
    const added = [];
    for (const file of files) {
      const src = await compressImage(file);
      const photo = makePhoto(src);
      const step = photos.length + added.length;
      photo.x = Math.min(52, 8 + step * 7);
      photo.y = Math.min(58, 10 + step * 7);
      added.push(photo);
    }
    patchPage({ photos: [...photos, ...added] });
    setActivePhotoId(added[added.length - 1].id);
  };

  const patchPhoto = (id, patch) =>
    patchPage({ photos: photos.map((p) => (p.id === id ? { ...p, ...patch } : p)) });

  const deletePhoto = (id) => {
    patchPage({ photos: photos.filter((p) => p.id !== id) });
    if (activePhotoId === id) setActivePhotoId(null);
  };

  if (!page) return null;

  const baseSize = page.size || 17;
  const words = (page.text || "").trim() ? (page.text || "").trim().split(/\s+/).length : 0;
  const pageNumber = book.pages.findIndex((p) => p.id === page.id) + 1;

  return (
    <div
      className="modal-scrim"
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="book-modal" role="dialog" aria-modal="true" aria-label={`Editing ${book.title}`}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close the book">
          <X />
        </button>

        <PageRail book={book} activeId={page.id} onSelect={setActiveId} onAdd={addPage} />

        <div className="book-stage">
          <div className="book-stage-head">
            <h3>{book.title}</h3>
            <span className="save-note">saved in this browser</span>
          </div>

          <div
            className="book-page"
            style={{ background: page.bg, color: page.ink, fontFamily: fontFamily(page.font) }}
          >
            {page.image && <img className="page-photo" src={page.image} alt="" />}
            {photos.map((photo) => (
              <PhotoLayer
                key={photo.id}
                photo={photo}
                selected={photo.id === activePhotoId}
                onSelect={() => setActivePhotoId(photo.id)}
                onMove={(position) => patchPhoto(photo.id, position)}
                onDelete={() => deletePhoto(photo.id)}
              />
            ))}
            <div
              ref={textRef}
              className="page-text"
              contentEditable
              suppressContentEditableWarning
              role="textbox"
              aria-multiline="true"
              aria-label="Page text"
              data-placeholder="write something…"
              onInput={syncText}
              style={{
                color: page.ink,
                fontFamily: "inherit",
                fontSize: `${Math.round(baseSize * (page.heading ? 1.7 : 1))}px`,
                fontWeight: page.bold || page.heading ? 700 : 400,
                fontStyle: page.italic ? "italic" : "normal",
                lineHeight: page.heading ? 1.4 : 1.85,
              }}
            />
            <span className="page-sheet" />
          </div>

          <div className="row-2">
            <button
              type="button"
              className="mini-btn"
              onClick={() => movePage(page.id, -1)}
              disabled={pageNumber === 1}
              aria-label="Move page earlier"
            >
              <ChevronLeft />
            </button>
            <button
              type="button"
              className="mini-btn"
              onClick={() => movePage(page.id, 1)}
              disabled={pageNumber === book.pages.length}
              aria-label="Move page later"
            >
              <ChevronRight />
            </button>
            <button
              type="button"
              className="mini-btn mini-btn--danger"
              onClick={() => deletePage(page.id)}
              disabled={book.pages.length <= 1}
            >
              <Trash2 />
              Delete page
            </button>
          </div>

          <p className="hint-line">
            {words} {words === 1 ? "word" : "words"} · {photos.length}{" "}
            {photos.length === 1 ? "photo" : "photos"} · page {pageNumber} of {book.pages.length}
          </p>

          <input ref={fileRef} type="file" accept="image/*" hidden onChange={onPickImage} />
          <input ref={photoRef} type="file" accept="image/*" multiple hidden onChange={onPickPhoto} />
        </div>

        <div className="book-tools">
          <div className="tool-tabs">
            <button type="button" className={panel === "page" ? "is-on" : ""} onClick={() => setPanel("page")}>
              Page
            </button>
            <button type="button" className={panel === "cover" ? "is-on" : ""} onClick={() => setPanel("cover")}>
              Cover
            </button>
          </div>

          {panel === "page" ? (
            <PageTools
              page={page}
              patch={patchPage}
              photos={photos}
              activePhotoId={activePhotoId}
              onSelectPhoto={setActivePhotoId}
              onPatchPhoto={patchPhoto}
              onDeletePhoto={deletePhoto}
              onStyle={applyStyle}
              onClearStyle={clearStyle}
              onPickImage={() => fileRef.current?.click()}
              onPickPhoto={() => photoRef.current?.click()}
            />
          ) : (
            <CoverTools book={book} patchBook={patchBook} patchCover={patchCover} />
          )}
        </div>
      </div>
    </div>
  );
}