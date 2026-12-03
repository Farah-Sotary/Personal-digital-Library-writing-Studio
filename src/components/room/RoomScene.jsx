import { useState } from "react";
import { useBooks } from "@/hooks/useBooks";
import { useDayCycle } from "@/hooks/useDayCycle";
import { MOODS, WEATHER } from "@/lib/roomMood";
import RoomTopbar from "@/components/room/RoomTopbar";
import WindowProp from "@/components/room/WindowProp";
import BookshelfWall from "@/components/room/BookshelfWall";
import WallVinyls from "@/components/room/WallVinyls";
import LampCeiling from "@/components/room/LampCeiling";
import CatNook from "@/components/room/CatNook";
import Plant from "@/components/room/Plant";
import BookMenu from "@/components/room/BookMenu";
import Turntable from "@/components/room/Turntable";
import PlayerDock from "@/components/room/PlayerDock";
import { PlayerProvider } from "@/components/room/PlayerProvider";
import BookEditor from "@/components/book/BookEditor";

const MOTES = [
  { l: 20, t: 34, d: 13, delay: 0 },
  { l: 31, t: 46, d: 16, delay: 2.5 },
  { l: 33, t: 40, d: 11, delay: 5 },
  { l: 38, t: 57, d: 18, delay: 1.2 },
  { l: 45, t: 52, d: 15, delay: 7 },
  { l: 51, t: 67, d: 12, delay: 3.6 },
  { l: 57, t: 63, d: 20, delay: 6.4 },
];

export default function RoomScene() {
  const cycle = useDayCycle();
  const mood = MOODS[cycle.timeOfDay] || MOODS.dusk;
  const weather = WEATHER[cycle.weather] || WEATHER.clear;

  const { books, addBook, updateBook, deleteBook } = useBooks();
  const [lampOn, setLampOn] = useState(false);
  const [curtain, setCurtain] = useState(0.64);
  const [menu, setMenu] = useState(null);
  const [editing, setEditing] = useState(null);
  const [playerOpen, setPlayerOpen] = useState(false);

  const editingBook = editing ? books.find((b) => b.id === editing.id) : null;
  // no sunlight at all once the curtain is drawn closed
  const curtainOpen = Math.min(1, Math.max(0, (curtain - 0.08) / 0.5));
  const beamOpacity = mood.beamOpacity * weather.beam;

  const stageStyle = {
    "--sky-1": mood.sky[0],
    "--sky-2": mood.sky[1],
    "--sky-3": mood.sky[2],
    "--beam": mood.beam,
    "--beam-opacity": beamOpacity.toFixed(3),
    "--beam-fade": curtainOpen.toFixed(3),
    "--star-opacity": mood.starOpacity,
    "--veil": weather.veil,
  };

  const handlePick = (book, rect) => {
    setMenu({ book, x: rect.left + rect.width / 2, y: rect.top - 6 });
  };

  const handleAdd = () => {
    const book = addBook();
    setEditing({ id: book.id, tab: "cover" });
  };

  return (
    <PlayerProvider>
      <div className="room-page">
        <RoomTopbar
          cycle={cycle}
          mood={mood}
          weather={weather}
          lampOn={lampOn}
          onToggleLamp={() => setLampOn((v) => !v)}
        />

        <div className="stage-wrap">
          <div className="stage" style={stageStyle}>
            <div className="stage-wall stage-wall--left">
              <div className="wall-stripes" />
            </div>
            <div className="stage-wall stage-wall--main">
              <div className="wall-stripes" />
            </div>
            <div className="wall-corner" />
            <div className="wall-band" />
            <div className="wall-band wall-band--left" />
            <div className="stage-floor" />
            <div className="stage-floor stage-floor--left" />
            <div className="stage-floor-lines" />
            <div className="stage-rug" />

            <div className="beam">
              <div className="beam-shape" />
              {MOTES.map((m, i) => (
                <span
                  key={i}
                  className="mote"
                  style={{
                    left: `${m.l}%`,
                    top: `${m.t}%`,
                    animationDuration: `${m.d}s`,
                    animationDelay: `${m.delay}s`,
                  }}
                />
              ))}
            </div>

            <WallVinyls />
            <BookshelfWall books={books} onPick={handlePick} onAdd={handleAdd} />
            <WindowProp curtain={curtain} setCurtain={setCurtain} weather={cycle.weather} />
            <LampCeiling on={lampOn} onToggle={() => setLampOn((v) => !v)} />
            <Turntable onOpen={() => setPlayerOpen(true)} active={playerOpen} />
            <CatNook />
            <Plant />

            <div className={`room-glow ${lampOn ? "room-glow--on" : ""}`} />
          </div>
        </div>

        <PlayerDock open={playerOpen} onClose={() => setPlayerOpen(false)} />

        {menu && (
          <BookMenu
            book={menu.book}
            x={menu.x}
            y={menu.y}
            onClose={() => setMenu(null)}
            onAction={(action) => {
              const book = menu.book;
              setMenu(null);
              if (action === "delete") {
                deleteBook(book.id);
                if (editing?.id === book.id) setEditing(null);
              } else {
                setEditing({ id: book.id, tab: action === "cover" ? "cover" : "page" });
              }
            }}
          />
        )}

        {editingBook && (
          <BookEditor
            book={editingBook}
            tab={editing.tab}
            onChange={(next) => updateBook(next.id, next)}
            onClose={() => setEditing(null)}
          />
        )}
      </div>
    </PlayerProvider>
  );
}