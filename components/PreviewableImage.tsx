"use client";

/* eslint-disable @next/next/no-img-element */

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { ImageDisplayMode } from "@/data/portfolio";

type CropMode = "contain" | "cover" | "top-crop";

type PreviewableImageProps = {
  src?: string;
  alt: string;
  label?: string;
  className?: string;
  aspect?: string;
  displayMode?: ImageDisplayMode;
  previewSrc?: string;
  objectPosition?: string;
  cropMode?: CropMode;
  caption?: string;
};

type ImageDisplayClasses = {
  container: string;
  image: string;
  frame: string;
  surface: "light" | "dark";
};

const zoomLevels = [1, 1.5, 2] as const;
const scrollPreviewModes: ImageDisplayMode[] = ["table", "article", "long-phone", "dashboard"];

function isPlaceholder(src?: string) {
  return !src || src.includes("/placeholder/");
}

export function getImageDisplayClass(displayMode: ImageDisplayMode = "account", cropMode?: CropMode): ImageDisplayClasses {
  const coverImage = "h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]";
  const containImage = "h-full w-full object-contain transition duration-500 group-hover:scale-[1.02]";

  if (cropMode === "cover") {
    return {
      container: "h-[240px] bg-[#F8F7F2]",
      image: coverImage,
      frame: "",
      surface: "light"
    };
  }

  switch (displayMode) {
    case "phone":
      return {
        container: "h-[320px] bg-[#F8F7F2] p-4 sm:h-[360px]",
        image: containImage,
        frame: "mx-auto h-full max-w-[240px] overflow-hidden rounded-[2rem] border-[8px] border-bluegray-800 bg-white shadow-card",
        surface: "light"
      };
    case "long-phone":
      return {
        container: "h-[360px] bg-[#F8F7F2] p-4 sm:h-[400px]",
        image: "w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]",
        frame: "relative mx-auto h-full max-w-[250px] overflow-hidden rounded-[2rem] border-[8px] border-bluegray-800 bg-white shadow-card",
        surface: "light"
      };
    case "table":
      return {
        container: "h-[320px] bg-[#F8F7F2] p-4 sm:h-[360px]",
        image: containImage,
        frame: "h-full w-full overflow-hidden rounded-[18px]",
        surface: "light"
      };
    case "article":
      return {
        container: "h-[300px] bg-[#F8F7F2] p-3 sm:h-[340px]",
        image: cropMode === "contain" ? containImage : "h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]",
        frame: "relative h-full w-full overflow-hidden rounded-[18px] bg-white shadow-card",
        surface: "light"
      };
    case "dashboard":
      return {
        container: "h-[320px] bg-[#111827] p-4 sm:h-[360px]",
        image: containImage,
        frame: "h-full w-full overflow-hidden rounded-[18px] border border-white/10 bg-[#111827]",
        surface: "dark"
      };
    case "poster-grid":
      return {
        container: "h-[220px] bg-[#111827] p-3 sm:h-[240px]",
        image: coverImage,
        frame: "h-full w-full overflow-hidden rounded-[18px]",
        surface: "dark"
      };
    case "result-crop":
      return {
        container: "h-[220px] bg-[#111827] sm:h-[240px]",
        image: "h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]",
        frame: "h-full w-full overflow-hidden rounded-[18px] bg-[#111827]",
        surface: "dark"
      };
    case "account":
    default:
      return {
        container: "h-[220px] bg-[#F8F7F2] p-3 sm:h-[250px]",
        image: containImage,
        frame: "h-full w-full overflow-hidden rounded-[18px]",
        surface: "light"
      };
  }
}

function PlaceholderArt({ alt, label }: { alt: string; label?: string }) {
  return (
    <div className="relative h-full min-h-[210px] w-full overflow-hidden rounded-[inherit] bg-gradient-to-br from-sage-50 via-bluegray-50 to-apricot-50">
      <div className="absolute -left-10 top-8 h-40 w-40 rounded-full bg-sage-100/80" />
      <div className="absolute bottom-4 right-6 h-28 w-28 rounded-full bg-apricot-100/90" />
      <div className="absolute left-8 right-8 top-1/2 -translate-y-1/2">
        <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-bold text-sage-700">{label || "作品占位"}</span>
        <p className="mt-4 max-w-sm font-serif text-2xl font-semibold leading-tight text-bluegray-800">{alt}</p>
        <p className="mt-3 text-sm text-bluegray-600">替换 data/portfolio.ts 中的图片路径即可更新。</p>
      </div>
    </div>
  );
}

function PosterGridPreview({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="grid h-full grid-cols-2 gap-3">
      <div className="overflow-hidden rounded-2xl bg-black">
        <img src={src} alt={alt} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]" style={{ objectPosition: "left center" }} />
      </div>
      <div className="overflow-hidden rounded-2xl bg-black">
        <img src={src} alt={alt} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]" style={{ objectPosition: "right center" }} />
      </div>
    </div>
  );
}

function LongPhonePreview({ src, alt, objectPosition }: { src: string; alt: string; objectPosition?: string }) {
  return (
    <div className="relative h-full">
      <img src={src} alt={alt} className="min-h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]" style={{ objectPosition }} />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-bluegray-800/90 via-bluegray-800/40 to-transparent" />
      <span className="pointer-events-none absolute bottom-4 left-1/2 w-max -translate-x-1/2 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-bluegray-800 shadow-card">
        点击查看完整长图
      </span>
    </div>
  );
}

export default function PreviewableImage({
  src,
  alt,
  label,
  className = "",
  aspect = "",
  displayMode = "account",
  previewSrc,
  objectPosition,
  cropMode,
  caption
}: PreviewableImageProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [fitMode, setFitMode] = useState(true);
  const [scale, setScale] = useState<(typeof zoomLevels)[number]>(1);
  const [naturalSize, setNaturalSize] = useState({ width: 0, height: 0 });
  const placeholder = isPlaceholder(src);
  const previewUrl = previewSrc || src;
  const displayClasses = getImageDisplayClass(displayMode, cropMode);
  const clickLabel = displayMode === "long-phone" || displayMode === "article" ? "点击查看完整长图" : "点击预览";
  const modalSurface = displayClasses.surface === "dark" ? "bg-[#111827]" : "bg-[#F8F7F2]";
  const shouldUseScrollPreview = scrollPreviewModes.includes(displayMode);
  const scrollBaseWidth = Math.max(naturalSize.width || 0, 1100);
  const scrollImageWidth = Math.round(scrollBaseWidth * scale);
  const fitImageWidth = displayMode === "account" ? "min(92vw, 1400px)" : "auto";

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const openPreview = () => {
    setFitMode(!shouldUseScrollPreview);
    setScale(displayMode === "result-crop" ? 2 : 1);
    setNaturalSize({ width: 0, height: 0 });
    setIsOpen(true);
  };

  const closePreview = () => {
    setIsOpen(false);
  };

  const showAtScale = (nextScale: (typeof zoomLevels)[number]) => {
    setFitMode(false);
    setScale(nextScale);
  };

  const fitToScreen = () => {
    setFitMode(true);
    setScale(1);
  };

  const modal = isOpen
    ? createPortal(
        <div className="fixed inset-0 z-[9999] bg-[rgba(15,23,42,0.76)] p-3 sm:p-6" onClick={closePreview} role="dialog" aria-modal="true" aria-label={`${alt} 图片预览`}>
          <div
            className="pointer-events-auto fixed right-3 top-3 z-[10001] flex max-w-[calc(100vw-1.5rem)] flex-wrap items-center justify-end gap-2 rounded-[22px] bg-white/95 p-2 text-bluegray-800 shadow-soft sm:right-5 sm:top-5"
            onClick={event => event.stopPropagation()}
          >
            <button type="button" className="min-h-11 rounded-full bg-sage-700 px-4 text-sm font-bold text-white shadow-card transition hover:bg-sage-500" onClick={closePreview}>
              关闭
            </button>
            {previewUrl && !placeholder ? (
              <button
                type="button"
                className="min-h-11 rounded-full bg-white px-4 text-sm font-bold text-bluegray-800 shadow-card transition hover:bg-sage-50"
                onClick={() => window.open(previewUrl, "_blank", "noopener,noreferrer")}
              >
                原图打开
              </button>
            ) : null}
            {zoomLevels.map(level => (
              <button
                key={level}
                type="button"
                className={`min-h-11 rounded-full px-3 text-sm font-bold transition ${!fitMode && scale === level ? "bg-bluegray-800 text-white" : "bg-bluegray-50 text-bluegray-700 hover:bg-sage-50"}`}
                onClick={() => showAtScale(level)}
              >
                {Math.round(level * 100)}%
              </button>
            ))}
            <button
              type="button"
              className={`min-h-11 rounded-full px-4 text-sm font-bold transition ${fitMode ? "bg-bluegray-800 text-white" : "bg-bluegray-50 text-bluegray-700 hover:bg-sage-50"}`}
              onClick={fitToScreen}
            >
              适应屏幕
            </button>
          </div>

          <div className="flex h-full w-full items-center justify-center pt-[5.5rem] sm:pt-20">
            <div className={`preview-scroll-area rounded-[22px] p-3 shadow-soft ${modalSurface}`} onClick={event => event.stopPropagation()}>
              {caption || label ? <p className="mb-3 max-w-4xl text-sm font-bold leading-6 text-bluegray-700">{caption || label}</p> : null}
              {placeholder ? (
                <div className="min-h-[70vh] min-w-[80vw]">
                  <PlaceholderArt alt={alt} label={label} />
                </div>
              ) : (
                <img
                  src={previewUrl}
                  alt={alt}
                  className={fitMode ? "mx-auto block h-auto object-contain" : "block h-auto max-w-none object-contain"}
                  style={
                    fitMode
                      ? {
                          width: fitImageWidth,
                          maxWidth: "92vw",
                          maxHeight: "88vh",
                          objectPosition
                        }
                      : {
                          width: `${scrollImageWidth}px`,
                          minWidth: `${Math.round(1100 * scale)}px`,
                          maxWidth: "none",
                          height: "auto",
                          objectPosition
                        }
                  }
                  onLoad={event => {
                    setNaturalSize({
                      width: event.currentTarget.naturalWidth,
                      height: event.currentTarget.naturalHeight
                    });
                  }}
                />
              )}
            </div>
          </div>
        </div>,
        document.body
      )
    : null;

  return (
    <>
      <button
        type="button"
        className={`group relative block w-full overflow-hidden rounded-[24px] text-left transition ${displayClasses.container} ${aspect} ${className}`}
        onClick={openPreview}
        aria-label={`放大预览：${alt}`}
      >
        {placeholder ? (
          <PlaceholderArt alt={alt} label={label} />
        ) : displayMode === "poster-grid" && src ? (
          <div className={displayClasses.frame}>
            <PosterGridPreview src={src} alt={alt} />
          </div>
        ) : displayMode === "long-phone" && src ? (
          <div className={displayClasses.frame}>
            <LongPhonePreview src={src} alt={alt} objectPosition={objectPosition} />
          </div>
        ) : (
          <div className={displayClasses.frame}>
            <img src={src} alt={alt} className={displayClasses.image} style={{ objectPosition }} />
          </div>
        )}
        <span className="absolute bottom-4 right-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-bluegray-700 shadow-card">
          {clickLabel}
        </span>
      </button>

      {modal}
    </>
  );
}
