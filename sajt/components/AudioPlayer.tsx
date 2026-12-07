"use client";

import { useEffect, useRef, useState } from "react";

type AudioPlayerProps = {
  src: string;
  title: string;
};

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "00:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function AudioPlayer({ src, title }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState(false);

  useEffect(() => {
    setPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setError(false);
  }, [src]);

  if (!src) {
    return (
      <div className="media-card media-empty" role="region" aria-label={`Audio prilog: ${title}`}>
        <div className="media-head">
          <span className="mono acc">AUDIO PRILOG</span>
          <span className="mono dim">U PRIPREMI</span>
        </div>
        <p className="dim">Audio zapis za ovaj eksponat čeka materijal od audio tima.</p>
      </div>
    );
  }

  const togglePlay = async () => {
    const el = audioRef.current;
    if (!el) return;
    if (playing) {
      el.pause();
      setPlaying(false);
    } else {
      try {
        await el.play();
        setPlaying(true);
      } catch {
        setError(true);
      }
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const el = audioRef.current;
    if (!el) return;
    const next = Number(e.target.value);
    el.currentTime = next;
    setCurrentTime(next);
  };

  return (
    <div className="media-card" role="region" aria-label={`Audio prilog: ${title}`}>
      <div className="media-head">
        <span className="mono acc">AUDIO PRILOG</span>
        <span className="mono dim">
          {formatTime(currentTime)} / {formatTime(duration)}
        </span>
      </div>

      <audio
        ref={audioRef}
        src={src}
        preload="none"
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onEnded={() => setPlaying(false)}
        onError={() => setError(true)}
      />

      {error ? (
        <p className="dim">Audio fajl trenutno nije dostupan.</p>
      ) : (
        <div className="audio-controls">
          <button
            type="button"
            className="btn btn-lime sm"
            onClick={togglePlay}
            aria-label={playing ? `Pauziraj audio: ${title}` : `Pusti audio: ${title}`}
          >
            {playing ? "Pauza" : "Pusti audio"} <span>{playing ? "❚❚" : "▶"}</span>
          </button>
          <input
            type="range"
            className="audio-range"
            min={0}
            max={duration || 100}
            value={currentTime}
            onChange={handleSeek}
            aria-label="Pozicija u audio zapisu"
          />
        </div>
      )}
    </div>
  );
}
