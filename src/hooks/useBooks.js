import { useCallback, useEffect, useRef, useState } from "react";

const KEY = "quiet-room-books-v1";

export const FONTS = [
  { id: "hand", label: "Handwritten", family: "'Caveat', cursive" },
  { id: "cute", label: "Sketchbook", family: "'Gaegu', cursive" },
  { id: "serif", label: "Storybook", family: "'Fraunces', Georgia, serif" },
  { id: "sans", label: "Clean", family: "'Nunito', sans-serif" },
  { id: "mono", label: "Typewriter", family: "'Space Mono', monospace" },
];

export const PAPERS = ["#f6ecd9", "#f2e2c6", "#eadff2", "#dfece1", "#f8dede", "#e3e8f6", "#262a34", "#332c24"];
export const COVER_PRESETS = [
  ["#2f4166", "#141d33"],
  ["#4b3a5f", "#241a33"],
  ["#3c5541", "#182c20"],
  ["#7a4038", "#2f1512"],
  ["#8a6a3a", "#3a2913"],
  ["#2b5560", "#12272c"],
  ["#5d4a63", "#2a2030"],
  ["#1f2937", "#0b1018"],
];
export const INKS = ["#3b2f2a", "#5a4433", "#22384f", "#1f3d33", "#7a2f3a", "#2b2b2b", "#f6ecd9"];

const uid = () =>
  typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : `id-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

export function makePhoto(src) {
  return { id: uid(), src, size: 42, x: 8, y: 10 };
}

export function makePage(overrides = {}) {
  const page = {
    id: uid(),
    bg: "#f6ecd9",
    font: "hand",
    ink: "#3b2f2a",
    size: 17,
    heading: false,
    bold: false,
    italic: false,
    text: "",
    html: "",
    image: null,
    photos: [],
    ...overrides,
  };
  if (!page.html) page.html = textToHtml(page.text);
  return page;
}

export function textToHtml(text) {
  return String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\n/g, "<br>");
}

// older pages kept a single photo and plain text — bring them up to date
function normalizePage(page) {
  const photos = Array.isArray(page.photos) && page.photos.length
    ? page.photos
    : page.photo
      ? [{ id: uid(), ...page.photo }]
      : [];
  const { photo, ...rest } = page;
  return { ...rest, photos, html: page.html || textToHtml(page.text) };
}

export function makeBook(overrides = {}) {
  return {
    id: uid(),
    title: "Untitled volume",
    author: "me",
    cover: { a: "#2f4166", b: "#141d33", pattern: "stars", font: "serif", ink: "#f3e7cd" },
    pages: [makePage()],
    ...overrides,
  };
}

function seed() {
  return [
    makeBook({
      title: "Rainy Tuesday",
      author: "me",
      cover: { a: "#2f4166", b: "#121a2e", pattern: "stars", font: "serif", ink: "#f2e6cb" },
      pages: [
        makePage({
          text: "The rain started just after three, soft at first, then all at once.\n\nI made tea I did not drink and watched the window turn to glassy grey. Somewhere below, a bicycle went past hissing over the wet street.\n\nNothing happened today. It was a very good day.",
        }),
        makePage({
          bg: "#eadff2",
          text: "Things to do when it rains:\n\n· open the window a little\n· let the kettle finish\n· read the same page twice\n· listen",
        }),
      ],
    }),
    makeBook({
      title: "Small Things",
      author: "me",
      cover: { a: "#3c5541", b: "#14251a", pattern: "dots", font: "serif", ink: "#eee6cf" },
      pages: [
        makePage({
          bg: "#dfece1",
          font: "cute",
          text: "A list of small things worth keeping:\n\nthe first warm cup of the morning, a cat's weight on the blanket, the exact colour of five o'clock, a song you had forgotten.",
        }),
      ],
    }),
    makeBook({
      title: "Night Bus Notes",
      author: "me",
      cover: { a: "#4b3a5f", b: "#1d1428", pattern: "lines", font: "serif", ink: "#f0e3cc" },
      pages: [
        makePage({
          bg: "#f2e2c6",
          font: "mono",
          text: "23:40 — the bus is empty except for me and the driver's radio.\n\nStreetlights slide across the ceiling in a slow rhythm. I am almost home. I am in no hurry at all.",
        }),
      ],
    }),
  ];
}

function readStored() {
  try {
    const raw = typeof window !== "undefined" ? window.localStorage.getItem(KEY) : null;
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) {
        return parsed.map((b) => ({
          ...b,
          pages: (b.pages?.length ? b.pages : [makePage()]).map(normalizePage),
        }));
      }
    }
  } catch {
    /* ignore unreadable storage */
  }
  return seed();
}

export function useBooks() {
  const [books, setBooks] = useState(readStored);
  const timer = useRef(null);

  useEffect(() => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      try {
        window.localStorage.setItem(KEY, JSON.stringify(books));
      } catch {
        /* storage full — keep working in memory */
      }
    }, 320);
    return () => clearTimeout(timer.current);
  }, [books]);

  const addBook = useCallback(() => {
    const book = makeBook({ title: "Untitled volume" });
    setBooks((list) => [...list, book]);
    return book;
  }, []);

  const updateBook = useCallback((id, next) => {
    setBooks((list) => list.map((b) => (b.id === id ? next : b)));
  }, []);

  const deleteBook = useCallback((id) => {
    setBooks((list) => list.filter((b) => b.id !== id));
  }, []);

  return { books, addBook, updateBook, deleteBook };
}

export function fontFamily(id) {
  return (FONTS.find((f) => f.id === id) || FONTS[0]).family;
}