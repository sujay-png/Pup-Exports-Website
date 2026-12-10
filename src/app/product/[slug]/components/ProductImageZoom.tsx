"use client";

import React, { useState, useRef, useCallback } from "react";
import Image from "next/image";
import { ZoomIn, ZoomOut, Maximize2, X } from "lucide-react";

interface ProductImageZoomProps {
  images: { src: string; alt?: string; color?: string }[];
  selectedColor?: string;
  onColorSelect?: (color: string) => void;
}

export default function ProductImageZoom({
  images,
  selectedColor,
  onColorSelect,
}: ProductImageZoomProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(2.8); // 2.8x default zoom for inspecting corners
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeImage = images[activeImageIndex] || images[0] || {
    src: "/images/quality-diaries/fg5-1.webp",
    alt: "Product Image",
  };

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();

      // Calculate percentage coordinates (0 to 100%)
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;

      // Constrain within bounds (0% to 100%)
      const clampedX = Math.max(0, Math.min(100, x));
      const clampedY = Math.max(0, Math.min(100, y));

      setMousePos({ x: clampedX, y: clampedY });
    },
    []
  );

  const handleMouseEnter = () => setIsZoomed(true);
  const handleMouseLeave = () => {
    setIsZoomed(false);
    setMousePos({ x: 50, y: 50 });
  };

  const increaseZoom = (e: React.MouseEvent) => {
    e.stopPropagation();
    setZoomLevel((prev) => Math.min(4.5, prev + 0.5));
  };

  const decreaseZoom = (e: React.MouseEvent) => {
    e.stopPropagation();
    setZoomLevel((prev) => Math.max(1.8, prev - 0.5));
  };

  return (
    <div className="w-full flex flex-col gap-4">
      {/* Main Image Viewport with Corner-to-Corner Zoom */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={() => setLightboxOpen(true)}
        className="relative aspect-square w-full rounded-3xl overflow-hidden bg-slate-50 border border-slate-200/90 shadow-sm cursor-crosshair group select-none"
      >
        {/* Zoomed Image */}
        <div
          className="relative w-full h-full transition-transform ease-out will-change-transform"
          style={{
            transform: isZoomed ? `scale(${zoomLevel})` : "scale(1)",
            transformOrigin: `${mousePos.x}% ${mousePos.y}%`,
            transitionDuration: isZoomed ? "75ms" : "250ms",
          }}
        >
          <Image
            src={activeImage.src}
            alt={activeImage.alt || "Product image"}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
            className="object-contain p-4"
          />
        </div>

        {/* Hover Hint Badge */}
        <div
          className={`absolute bottom-4 left-4 z-20 pointer-events-none transition-opacity duration-300 ${
            isZoomed ? "opacity-0" : "opacity-100"
          }`}
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-slate-200/90 text-navy-950 text-[11px] font-bold shadow-xs">
            <ZoomIn className="w-3.5 h-3.5 text-navy-700" />
            Hover to zoom corners &amp; details
          </span>
        </div>

        {/* Zoom Level Indicator & Controls (Top Right) */}
        <div
          className="absolute top-4 right-4 z-20 flex items-center gap-1.5 bg-white/90 backdrop-blur-md border border-slate-200 rounded-full p-1 shadow-xs"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={decreaseZoom}
            title="Zoom out"
            className="w-7 h-7 rounded-full flex items-center justify-center text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="text-[11px] font-extrabold text-navy-950 px-1 select-none">
            {zoomLevel.toFixed(1)}x
          </span>
          <button
            onClick={increaseZoom}
            title="Zoom in"
            className="w-7 h-7 rounded-full flex items-center justify-center text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setLightboxOpen(true)}
            title="Fullscreen inspection"
            className="w-7 h-7 rounded-full flex items-center justify-center text-slate-700 hover:bg-slate-100 transition-colors ml-0.5 border-l border-slate-200 pl-1"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Crosshair Coordinates Indicator while Zooming */}
        {isZoomed && (
          <div className="absolute top-4 left-4 z-20 pointer-events-none px-2.5 py-1 rounded-md bg-navy-950/80 backdrop-blur-sm text-white text-[10px] font-mono tracking-wider">
            X: {Math.round(mousePos.x)}% | Y: {Math.round(mousePos.y)}%
          </div>
        )}
      </div>

      {/* Thumbnail Bar */}
      {images.length > 1 && (
        <div className="flex items-center gap-2.5 overflow-x-auto pb-2 no-visible-scrollbar">
          {images.map((img, idx) => {
            const isSelected = activeImageIndex === idx;
            return (
              <button
                key={idx}
                onClick={() => {
                  setActiveImageIndex(idx);
                  if (img.color && onColorSelect) {
                    onColorSelect(img.color);
                  }
                }}
                className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-slate-50 border-2 shrink-0 transition-all cursor-pointer p-1 ${
                  isSelected
                    ? "border-navy-950 ring-2 ring-navy-950/20 shadow-xs"
                    : "border-slate-200 opacity-70 hover:opacity-100"
                }`}
              >
                <div className="relative w-full h-full">
                  <Image
                    src={img.src}
                    alt={img.alt || `Thumbnail ${idx + 1}`}
                    fill
                    className="object-contain"
                  />
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col p-4 sm:p-8"
          onClick={() => setLightboxOpen(false)}
        >
          <div className="flex items-center justify-between pb-4 border-b border-white/10 text-white">
            <span className="text-sm font-semibold tracking-wide">
              Ultra High-Res Corner Inspection Mode — Move mouse to inspect
            </span>
            <button
              onClick={() => setLightboxOpen(false)}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            className="flex-1 relative overflow-hidden flex items-center justify-center my-4 cursor-crosshair"
            onMouseMove={handleMouseMove}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="relative w-full h-full max-w-5xl max-h-[85vh] transition-transform ease-out"
              style={{
                transform: `scale(${zoomLevel + 0.5})`,
                transformOrigin: `${mousePos.x}% ${mousePos.y}%`,
              }}
            >
              <Image
                src={activeImage.src}
                alt={activeImage.alt || "Fullscreen product view"}
                fill
                className="object-contain"
              />
            </div>
          </div>

          <div className="flex justify-center gap-3 pt-2">
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveImageIndex(idx);
                }}
                className={`relative w-14 h-14 rounded-xl overflow-hidden border-2 transition-all p-1 bg-white/5 ${
                  activeImageIndex === idx ? "border-white" : "border-white/30 opacity-60"
                }`}
              >
                <Image src={img.src} alt="thumb" fill className="object-contain" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
