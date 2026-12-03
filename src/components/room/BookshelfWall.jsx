import { fontFamily } from "@/hooks/useBooks";

function hash(str = "") {
  let h = 0;
  for (let i = 0; i < str.length; i += 1) h = (h * 31 + str.charCodeAt(i)) % 997;
  return h;
}

function UprightBook({ book, index, onPick }) {
  const h = hash(book.id);
  return (
    <button
      type="button"
      className="book3d"
      title={book.title}
      onClick={(e) => onPick(book, e.currentTarget.getBoundingClientRect())}
      style={{
        "--w": `${9 + (h % 6)}px`,
        "--h": `${70 + (h % 24)}%`,
        "--tilt": `${((h % 5) - 2) * 0.5}deg`,
        "--a": book.cover.a,
        "--b": book.cover.b,
        "--ink": book.cover.ink,
        animationDelay: `${index * 45}ms`,
      }}
    >
      <span className="book-pages" />
      <span className="book-cover" />
      <span className="book-spine">
        <span className="book-band book-band--top" />
        <span className="book-title" style={{ fontFamily: fontFamily(book.cover.font) }}>
          {book.title}
        </span>
        <span className="book-mark" />
        <span className="book-band book-band--bottom" />
      </span>
    </button>
  );
}

function FlatBook({ book, onPick, offset }) {
  return (
    <button
      type="button"
      className="book-flat"
      title={book.title}
      onClick={(e) => onPick(book, e.currentTarget.getBoundingClientRect())}
      style={{
        width: `${56 + (hash(book.id) % 18)}px`,
        marginLeft: `${offset}px`,
        "--a": book.cover.a,
        "--b": book.cover.b,
        "--ink": book.cover.ink,
      }}
    >
      <span className="flat-body" />
      <span className="flat-pages" />
      <span className="flat-title" style={{ fontFamily: fontFamily(book.cover.font) }}>
        {book.title}
      </span>
    </button>
  );
}

function Shelf({ books, rowIndex, onPick, onAdd }) {
  const hasStack = books.length >= 2;
  const standing = hasStack ? books.slice(0, -1) : books;
  const stacked = hasStack ? books.slice(-1) : [];

  return (
    <div className={`prop shelf ${rowIndex === 0 ? "shelf--a" : "shelf--b"}`}>
      <div className="shelf-niche" />
      <div className="shelf-plank" />
      <div className="shelf-books">
        {standing.map((book, i) => (
          <UprightBook key={book.id} book={book} index={i} onPick={onPick} />
        ))}
        {stacked.length > 0 && (
          <div className="book-stack">
            {stacked.map((book, i) => (
              <FlatBook key={book.id} book={book} onPick={onPick} offset={i * 6} />
            ))}
          </div>
        )}
        {rowIndex === 1 && (
          <button type="button" className="book-add" onClick={onAdd} title="Start a new book">
            +
          </button>
        )}
      </div>
    </div>
  );
}

export default function BookshelfWall({ books, onPick, onAdd }) {
  const rows = [books.filter((_, i) => i % 2 === 0), books.filter((_, i) => i % 2 === 1)];

  return (
    <>
      {rows.map((row, r) => (
        <Shelf key={r} books={row} rowIndex={r} onPick={onPick} onAdd={onAdd} />
      ))}
    </>
  );
}