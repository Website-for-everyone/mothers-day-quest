"use client";

import React, { useEffect, useRef, useState } from "react";
import { Film, Loader2, Volume2, VolumeX } from "lucide-react";
import { withBasePath } from "@/lib/assetPath";

interface SmartVideoProps {
  src?: string;
  poster?: string;
  title?: string;
  controls?: boolean;
  loop?: boolean;
  autoPlay?: boolean;
  mutedByDefault?: boolean;
  showMuteToggle?: boolean;
  className?: string;
  videoClassName?: string;
  accentColor?: string;
}

export function SmartVideo({
  src,
  poster,
  title,
  controls = true,
  loop = false,
  autoPlay = false,
  mutedByDefault = false,
  showMuteToggle = false,
  className = "",
  videoClassName = "h-full w-full object-cover",
  accentColor = "#A9D2FF",
}: SmartVideoProps) {
  const [hasError, setHasError] = useState(!src);
  const [isLoading, setIsLoading] = useState(Boolean(src));
  const [isMuted, setIsMuted] = useState(mutedByDefault);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    setHasError(!src);
    setIsLoading(Boolean(src));
  }, [src]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const cleanDisplayPath = src
    ? src.startsWith("/")
      ? `public${src}`
      : src
    : "public/media/...";

  if (!src || hasError) {
    return (
      <div
        className={`relative flex aspect-video w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/80 p-5 text-center ${className}`}
        style={{
          background: `linear-gradient(145deg, rgba(255,255,255,0.8) 0%, ${accentColor}40 100%)`,
          boxShadow: "inset 0 1.5px 0 rgba(255,255,255,0.92)",
        }}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/85 bg-white/75 shadow-sm">
          <Film className="h-6 w-6 text-[#6E635E]" strokeWidth={1.7} />
        </div>
        <p className="text-sm font-semibold text-[#473D39]">
          {title ? `Видео: ${title}` : "Здесь будет видеоролик"}
        </p>
        <p className="mt-1.5 max-w-full break-all rounded-xl bg-white/70 px-3 py-1 text-xs font-medium text-[#756862]">
          Положи файл в: {cleanDisplayPath}
        </p>
      </div>
    );
  }

  const resolvedSrc = withBasePath(src);
  const resolvedPoster = poster ? withBasePath(poster) : undefined;

  return (
    <div className={`relative overflow-hidden rounded-2xl border border-white/80 bg-black/5 ${className}`}>
      <video
        ref={videoRef}
        src={resolvedSrc}
        poster={resolvedPoster}
        controls={controls}
        loop={loop}
        autoPlay={autoPlay}
        muted={isMuted}
        playsInline
        preload="auto"
        onLoadedData={() => setIsLoading(false)}
        onCanPlay={() => setIsLoading(false)}
        onError={() => {
          setIsLoading(false);
          setHasError(true);
        }}
        className={videoClassName}
      />
      {isLoading && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white/35 backdrop-blur-xs">
          <div className="liquid-glass-pill flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold text-[#4A413D]">
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
            <span>Загрузка видео...</span>
          </div>
        </div>
      )}
      {showMuteToggle && (
        <button
          type="button"
          onClick={() => setIsMuted((prev) => !prev)}
          aria-label={isMuted ? "Включить звук" : "Выключить звук"}
          className="liquid-glass-pill absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-[#3B332F] cursor-pointer hover:bg-white/85"
        >
          {isMuted ? (
            <>
              <VolumeX className="h-3.5 w-3.5" />
              <span>Без звука</span>
            </>
          ) : (
            <>
              <Volume2 className="h-3.5 w-3.5" />
              <span>Звук вкл</span>
            </>
          )}
        </button>
      )}
    </div>
  );
}
