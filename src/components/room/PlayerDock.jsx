import { useEffect, useRef, useState } from "react";
import {
  ListMusic,
  Pause,
  Play,
  Plus,
  Shuffle,
  SkipBack,
  SkipForward,
  Trash2,
  Volume2,
  X,
} from "lucide-react";
import { usePlayer } from "@/components/room/PlayerProvider";

const hasFiles = (e) => Array.from(e.dataTransfer?.types || []).includes("Files");

export default function PlayerDock({ open, onClose }) {
  const {
    songs,
    index,
    current,
    playing,
    volume,
    loading,
    time,
    duration,
    shuffle,
    hasSongs,
    audioRef,
    toggle,
    next,
    prev,
    select,
    seek,
    toggleShuffle,
    setVolume,
    addFiles,
    removeTrack,
  } = usePlayer();

  const fileRef = useRef(null);
  const [playlistOpen, setPlaylistOpen] = useState(true);
  const [dragging, setDragging] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [moving, setMoving] = useState(false);
  const move = useRef(null);

  const startMove = (e) => {
    const panel = e.currentTarget.closest(".dock-playlist");
    if (!panel) return;
    move.current = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      ox: pos.x,
      oy: pos.y,
      rect: panel.getBoundingClientRect(),
    };
    e.currentTarget.setPointerCapture(e.pointerId);
    setMoving(true);
  };

  const dragMove = (e) => {
    const d = move.current;
    if (!d || d.id !== e.pointerId) return;
    const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
    const dx = clamp(e.clientX - d.x, 8 - d.rect.left, window.innerWidth - 8 - d.rect.right);
    const dy = clamp(e.clientY - d.y, 8 - d.rect.top, window.innerHeight - 8 - d.rect.bottom);
    setPos({ x: d.ox + dx, y: d.oy + dy });
  };

  const endMove = (e) => {
    if (move.current?.id !== e.pointerId) return;
    move.current = null;
    setMoving(false);
  };

  // a stray file drop on the page should never navigate away from the room
  useEffect(() => {
    const block = (e) => e.preventDefault();
    window.addEventListener("dragover", block);
    window.addEventListener("drop", block);
    return () => {
      window.removeEventListener("dragover", block);
      window.removeEventListener("drop", block);
    };
  }, []);

  const onFiles = async (e) => {
    const files = e.target.files;
    await addFiles(files);
    e.target.value = "";
    setPlaylistOpen(true);
  };

  const onDragOver = (e) => {
    if (!hasFiles(e)) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
    setDragging(true);
  };

  const onDrop = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragging(false);
    await addFiles(e.dataTransfer.files);
    setPlaylistOpen(true);
  };

  return (
    <>
      <audio ref={audioRef} onEnded={next} preload="metadata" />

      {open && (
        <div className="dock-wrap">
          <div
            className={`dock ${dragging ? "dock--drop" : ""}`}
            role="dialog"
            aria-label="Record player"
            onDragOver={onDragOver}
            onDragLeave={() => setDragging(false)}
            onDrop={onDrop}
          >
            <button type="button" className="dock-close" onClick={onClose} aria-label="Close the record player">
              <X />
            </button>

            {dragging && <div className="dock-drop">Drop your songs here</div>}

            {playlistOpen && (
              <div className="dock-playlist" style={{ "--drag-x": `${pos.x}px`, "--drag-y": `${pos.y}px` }}>
                <p
                  className={`playlist-head ${moving ? "is-dragging" : ""}`}
                  title="Drag to move the playlist"
                  onPointerDown={startMove}
                  onPointerMove={dragMove}
                  onPointerUp={endMove}
                  onPointerCancel={endMove}
                >
                  Crate · {songs.length} {songs.length === 1 ? "song" : "songs"}
                </p>
                {songs.length === 0 && (
                  <p className="playlist-empty">
                    The crate is empty.
                    <br />
                    Drag mp3, wav or m4a files here, or add them from this device.
                  </p>
                )}
                {songs.map((song, i) => (
                  <button
                    key={song.id}
                    type="button"
                    className={`playlist-row ${i === index ? "playlist-row--active" : ""}`}
                    onClick={() => select(song.id)}
                  >
                    <span>{song.name}</span>
                    {i === index && playing && <em>playing</em>}
                    <span
                      className="playlist-del"
                      role="button"
                      tabIndex={0}
                      aria-label={`Remove ${song.name}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        removeTrack(song.id);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.stopPropagation();
                          removeTrack(song.id);
                        }
                      }}
                    >
                      <Trash2 size={13} />
                    </span>
                  </button>
                ))}
              </div>
            )}

            <div className="dock-now">
              <div className={`dock-vinyl ${playing ? "is-spinning" : ""}`}>
                <span />
              </div>
              <div className="dock-meta">
                <p className="dock-title">{current ? current.name : "No record on the platter"}</p>
                <input
                  className="dock-progress"
                  type="range"
                  min="0"
                  max={duration || 0}
                  step="0.1"
                  value={duration ? Math.min(time, duration) : 0}
                  onChange={(e) => seek(Number(e.target.value) / duration)}
                  disabled={!current || !duration}
                  style={{ "--fill": `${duration ? Math.min(100, (time / duration) * 100) : 0}%` }}
                  aria-label="Playback position"
                />
                <p className="dock-sub">
                  {loading
                    ? "opening the crate…"
                    : hasSongs
                    ? `${index + 1} of ${songs.length} · stored on this device`
                    : "drop a song in to fill the room"}
                </p>
              </div>
            </div>

            <div className="dock-controls">
              <button
                type="button"
                className={`dock-shuffle ${shuffle ? "is-on" : ""}`}
                onClick={toggleShuffle}
                disabled={!hasSongs}
                aria-pressed={shuffle}
                aria-label="Shuffle"
                title="Shuffle"
              >
                <Shuffle size={15} />
              </button>
              <button type="button" onClick={prev} disabled={!hasSongs} aria-label="Previous track">
                <SkipBack size={15} />
              </button>
              <button
                type="button"
                className="dock-play"
                onClick={toggle}
                disabled={!hasSongs}
                aria-label={playing ? "Pause" : "Play"}
              >
                {playing ? <Pause /> : <Play />}
              </button>
              <button type="button" onClick={next} disabled={!hasSongs} aria-label="Next track">
                <SkipForward size={15} />
              </button>
            </div>

            <div className="dock-volume">
              <Volume2 size={15} />
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                aria-label="Volume"
              />
            </div>

            <div className="dock-actions">
              <button
                type="button"
                className="dock-ghost"
                onClick={() => setPlaylistOpen((v) => !v)}
                aria-expanded={playlistOpen}
              >
                <ListMusic />
                <span>Playlist</span>
              </button>
              <button type="button" className="dock-add" onClick={() => fileRef.current?.click()}>
                <Plus />
                <span>Add songs</span>
              </button>
            </div>

            <input
              ref={fileRef}
              type="file"
              accept="audio/*,.mp3,.wav,.m4a"
              multiple
              hidden
              onChange={onFiles}
            />
          </div>
        </div>
      )}
    </>
  );
}