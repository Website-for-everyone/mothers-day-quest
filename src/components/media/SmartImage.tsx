"use client";

import React, { useEffect, useRef, useState } from "react";
import { Image as ImageIcon } from "lucide-react";
import { withBasePath } from "@/lib/assetPath";

interface SmartImageProps {
  src?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  placeholderTitle?: string;
  accentColor?: string;
}

export function SmartImage({
  src,
  alt,
  className = "",
  imgClassName = "h-full w-full object-cover",
  placeholderTitle,
  accentColor = "#F3C6C6",
}: SmartImageProps) {
  const [hasError, setHasError] = useState(!src);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    setHasError(!src);
  }, [src]);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setHasError(true);
    }
  }, [src]);

  const cleanDisplayPath = src
    ? src.startsWith("/")
      ? `public${src}`
      : src
    : "public/media/...";

  if (!src || hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/80 p-4 text-center ${className}`}
        style={{
          background: `linear-gradient(145deg, rgba(255,255,255,0.78) 0%, ${accentColor}38 100%)`,
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.9)",
        }}
      >
        <div
          className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/80 bg-white/70 shadow-sm"
          aria-hidden="true"
        >
          <ImageIcon className="h-5 w-5 text-[#8A7870]" strokeWidth={1.7} />
        </div>
        <p className="text-xs font-semibold text-[#5C4F4A]">
          {placeholderTitle || "Здесь будет фото"}
        </p>
        <p className="mt-1 max-w-full break-all rounded-lg bg-white/65 px-2.5 py-1 text-[11px] font-medium text-[#7D6E68]">
          {cleanDisplayPath}
        </p>
      </div>
    );
  }

  const resolvedSrc = withBasePath(src);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={resolvedSrc}
        alt={alt}
        className={imgClassName}
        onError={() => setHasError(true)}
      />
    </div>
  );
}
