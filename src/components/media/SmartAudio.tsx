"use client";

import React, { useEffect, useRef, useState } from "react";
import { Music, Pause, Play, Sparkles } from "lucide-react";
import { SmartImage } from "@/components/media/SmartImage";
import { QUEST_THEMES, ThemeId } from "@/lib/themes";
import { withBasePath } from "@/lib/assetPath";

interface SmartAudioProps {
  src?: string;
  coverSrc?: string;
  title: string;
  subtitle?: string;
  themeId?: ThemeId;
}

function formatTime(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

export function SmartAudio({
  src,
  coverSrc,
  title,
  subtitle,
  themeId = "module3",
}: SmartAudioProps) {
  const theme = QUEST_THEMES[themeId];
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isDemoMode, setIsDemoMode] = useState(!src);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(28);

  useEffect(() => {
    setIsDemoMode(!src);
    setIsPlaying(false);
    setCurrentTime(0);
  }, [src]);

  useEffect(() => {
    if (!isDemoMode || !isPlaying) return;
    const timer = setInterval(() => {
      setCurrentTime((prev) => {
        if (prev + 0.25 >= duration) {
          setIsPlaying(false);
          return 0;
        }
        return prev + 0.25;
      });
    }, 250);
    return () => clearInterval(timer);
  }, [isDemoMode, isPlaying, duration]);

  const togglePlay = () => {
    if (isDemoMode) {
      setIsPlaying((prev) => !prev);
      return;
    }
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          setIsDemoMode(true);
          setIsPlaying(true);
        });
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setCurrentTime(val);
    if (!isDemoMode && audioRef.current) {
      audioRef.current.currentTime = val;
    }
  };

  const cleanDisplayPath = src
    ? src.startsWith("/")
      ? `public${src}`
      : src
    : "public/media/music/favorite-song.mp3";

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div className="liquid-glass rounded-3xl p-4 sm:p-5">
      {!isDemoMode && src && (
        <audio
          ref={audioRef}
          src={withBasePath(src)}
          preload="metadata"
          onLoadedMetadata={(e) => {
            const d = e.currentTarget.duration;
            if (d && Number.isFinite(d)) setDuration(d);
          }}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onEnded={() => {
            setIsPlaying(false);
            setCurrentTime(0);
          }}
          onError={() => {
            setIsDemoMode(true);
            setIsPlaying(false);
          }}
        />
      )}

      <div className="flex items-center gap-4">
        {coverSrc ? (
          <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-white/85 shadow-sm">
            <SmartImage
              src={coverSrc}
              alt={title}
              className="h-full w-full"
              placeholderTitle="Обложка"
              accentColor={theme.accentHex}
            />
          </div>
        ) : (
          <div
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/85 shadow-sm"
            style={{ background: theme.buttonGradient }}
          >
            <Music className="h-7 w-7 text-white" />
          </div>
        )}

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h4 className="truncate text-base font-bold text-[#2F2A28]">{title}</h4>
            {isPlaying && (
              <span className="inline-flex items-end gap-0.5 h-3.5" aria-hidden="true">
                <span className="w-1 rounded-full bg-[#D97897] animate-pulse h-2" />
                <span className="w-1 rounded-full bg-[#D97897] animate-pulse h-3.5" />
                <span className="w-1 rounded-full bg-[#D97897] animate-pulse h-2.5" />
              </span>
            )}
          </div>
          {subtitle && (
            <p className="truncate text-xs sm:text-sm text-[#786A65]">{subtitle}</p>
          )}
          {isDemoMode && (
            <p className="mt-1 inline-flex items-center gap-1 rounded-lg bg-white/60 px-2 py-0.5 text-[11px] font-medium text-[#7C6D67]">
              <Sparkles className="h-3 w-3 shrink-0" />
              <span className="truncate">Демо-плеер · файл: {cleanDisplayPath}</span>
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? "Пауза" : "Воспроизвести"}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/75 text-white cursor-pointer transition-transform active:scale-95"
          style={{
            background: theme.buttonGradient,
            boxShadow: theme.glowShadow,
          }}
        >
          {isPlaying ? (
            <Pause className="h-5 w-5 fill-current" />
          ) : (
            <Play className="h-5 w-5 fill-current translate-x-0.5" />
          )}
        </button>
      </div>

      {/* Scrub bar */}
      <div className="mt-4 flex items-center gap-3">
        <span className="w-9 text-right text-xs font-medium text-[#7A6C67] tabular-nums">
          {formatTime(currentTime)}
        </span>
        <div className="relative flex-1 flex items-center">
          <input
            type="range"
            min={0}
            max={duration || 1}
            step={0.1}
            value={currentTime}
            onChange={handleSeek}
            aria-label="Перемотка аудио"
            className="h-2 w-full cursor-pointer appearance-none rounded-full bg-white/70 accent-[#D97897]"
            style={{
              background: `linear-gradient(to right, ${theme.accentHex} 0%, ${theme.accentHex} ${progressPct}%, rgba(255,255,255,0.75) ${progressPct}%, rgba(255,255,255,0.75) 100%)`,
            }}
          />
        </div>
        <span className="w-9 text-xs font-medium text-[#7A6C67] tabular-nums">
          {formatTime(duration)}
        </span>
      </div>
    </div>
  );
}
