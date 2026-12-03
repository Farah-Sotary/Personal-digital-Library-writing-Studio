import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { listSongs, removeSong, saveSong } from "@/lib/songsDb";

const PlayerContext = createContext(null);

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer must be used inside PlayerProvider");
  return ctx;
}

const newId = () =>
  typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : `song-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

export function PlayerProvider({ children }) {
  const [songs, setSongs] = useState([]);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [loading, setLoading] = useState(true);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [shuffle, setShuffle] = useState(false);
  const audioRef = useRef(null);

  const current = songs[index] || null;

  const hydrate = useCallback(async () => {
    const rows = await listSongs();
    setSongs((prev) => {
      prev.forEach((s) => URL.revokeObjectURL(s.url));
      return rows.map((r) => ({ id: r.id, name: r.name, url: URL.createObjectURL(r.blob) }));
    });
    setIndex((i) => (rows.length ? Math.min(i, rows.length - 1) : 0));
    setLoading(false);
  }, []);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  // playback position for the progress bar
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;
    const onTime = () => setTime(audio.currentTime);
    const onMeta = () => setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
    const onEnded = () => setTime(0);
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", onMeta);
    audio.addEventListener("durationchange", onMeta);
    audio.addEventListener("ended", onEnded);
    return () => {
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", onMeta);
      audio.removeEventListener("durationchange", onMeta);
      audio.removeEventListener("ended", onEnded);
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!current) {
      audio.pause();
      audio.removeAttribute("src");
      return;
    }
    audio.src = current.url;
    audio.load();
    setTime(0);
    setDuration(0);
    if (playing) audio.play().catch(() => setPlaying(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current?.id]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !current) return;
    if (playing) {
      audio.play().catch(() => setPlaying(false));
    } else {
      audio.pause();
    }
  }, [playing, current?.id]);

  const toggle = useCallback(() => {
    if (!current) return;
    setPlaying((p) => !p);
  }, [current]);

  const next = useCallback(() => {
    setIndex((i) => {
      if (!songs.length) return 0;
      if (shuffle && songs.length > 1) {
        const pick = Math.floor(Math.random() * (songs.length - 1));
        return pick >= i ? pick + 1 : pick;
      }
      return (i + 1) % songs.length;
    });
    setPlaying(true);
  }, [songs.length, shuffle]);

  const prev = useCallback(() => {
    setIndex((i) => (songs.length ? (i - 1 + songs.length) % songs.length : 0));
    setPlaying(true);
  }, [songs.length]);

  const select = useCallback(
    (id) => {
      const i = songs.findIndex((s) => s.id === id);
      if (i < 0) return;
      setIndex(i);
      setPlaying(true);
    },
    [songs]
  );

  const seek = useCallback((fraction) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(audio.duration) || !audio.duration) return;
    audio.currentTime = Math.min(Math.max(fraction, 0), 1) * audio.duration;
    setTime(audio.currentTime);
  }, []);

  const toggleShuffle = useCallback(() => setShuffle((s) => !s), []);

  const addFiles = useCallback(
    async (fileList) => {
      const files = Array.from(fileList || []).filter(
        (f) => f.type.startsWith("audio/") || /\.(mp3|wav|m4a|ogg|flac)$/i.test(f.name)
      );
      if (!files.length) return 0;

      const added = files.map((file) => ({
        id: newId(),
        name: file.name.replace(/\.[^.]+$/, ""),
        url: URL.createObjectURL(file),
        file,
      }));
      setSongs((prev) => [...prev, ...added.map(({ file, ...song }) => song)]);

      // kept for the next visit; if storage refuses, the track still plays now
      for (const { id, name, file } of added) {
        try {
          await saveSong({ id, name, blob: file, addedAt: Date.now() });
        } catch {
          /* storage refused this file */
        }
      }
      return added.length;
    },
    []
  );

  const removeTrack = useCallback(
    async (id) => {
      const at = songs.findIndex((s) => s.id === id);
      if (at < 0) return;
      if (songs[index]?.id === id) setPlaying(false);
      setSongs((prev) => {
        const gone = prev[at];
        if (gone) URL.revokeObjectURL(gone.url);
        return prev.filter((s) => s.id !== id);
      });
      setIndex((i) => Math.max(0, at < i ? i - 1 : Math.min(i, songs.length - 2)));
      try {
        await removeSong(id);
      } catch {
        /* nothing stored to remove */
      }
    },
    [songs, index]
  );

  const value = {
    songs,
    index,
    current,
    playing,
    volume,
    loading,
    time,
    duration,
    shuffle,
    hasSongs: songs.length > 0,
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
  };

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
}