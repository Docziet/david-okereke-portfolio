import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X, ZoomIn, ZoomOut } from "lucide-react";
import type { GalleryLayoutStyle, ProjectMediaItem, VisualMockupType } from "../types/portfolio";
import { sanitizeSafeImageSrc } from "../lib/urlSafety";
import ProjectMockup from "./ProjectMockup";

interface ProjectGalleryProps {
  gallery: ProjectMediaItem[];
  layoutStyle: GalleryLayoutStyle;
  mockupType: VisualMockupType;
  projectTitle: string;
  compact?: boolean;
  isAdmin?: boolean;
}

function SafeGalleryImage({
  item,
  className,
  onClick,
}: {
  item: ProjectMediaItem;
  className?: string;
  onClick?: () => void;
}) {
  const [failed, setFailed] = useState(false);
  const safeSrc = sanitizeSafeImageSrc(item.url);

  if (!safeSrc || failed) {
    return (
      <div
        className={`flex items-center justify-center bg-stone-100 dark:bg-zinc-900 border border-dashed border-stone-300 dark:border-zinc-700 text-xs text-[#525866] dark:text-zinc-400 p-4 text-center ${className || ""}`}
      >
        <div>
          <p className="font-semibold text-[#111315] dark:text-zinc-200">{item.caption || "Uploaded Media"}</p>
          <p className="text-[11px] mt-1">Preview image unavailable at this URL.</p>
        </div>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick?.();
      }}
      className={`group relative block w-full overflow-hidden bg-stone-100 dark:bg-zinc-900 text-left cursor-zoom-in ${className || ""}`}
      aria-label={`Inspect ${item.altText || item.caption || "project screenshot"}`}
    >
      <img
        src={safeSrc}
        alt={item.altText || item.caption || "Project screenshot"}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
      />
      <span className="pointer-events-none absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-black/65 text-white text-[10px] font-medium opacity-0 group-hover:opacity-100 transition-opacity">
        <Expand className="w-3 h-3" />
        <span>Inspect</span>
      </span>
    </button>
  );
}

export default function ProjectGallery({
  gallery,
  layoutStyle,
  mockupType,
  projectTitle,
  compact = false,
  isAdmin = false,
}: ProjectGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);

  const sortedGallery = [...(gallery || [])].sort((a, b) => {
    if (a.isFeatured && !b.isFeatured) return -1;
    if (!a.isFeatured && b.isFeatured) return 1;
    return (a.order ?? 0) - (b.order ?? 0);
  });

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setLightboxIndex(null);
        setZoomed(false);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % sortedGallery.length
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + sortedGallery.length) % sortedGallery.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex, sortedGallery.length]);

  if (sortedGallery.length === 0) {
    return (
      <div className="space-y-1.5">
        <ProjectMockup type={mockupType} compact={compact} />
        {isAdmin && !compact && (
          <p className="text-[11px] text-[#525866] dark:text-zinc-400">
            Admin Note: No uploaded screenshots yet for {projectTitle}. Use Admin Studio &rarr; Media Manager to upload real product screens.
          </p>
        )}
      </div>
    );
  }

  // Compact mode for project grid cards: clean single featured frame + subtle count
  if (compact) {
    const cover = sortedGallery[0];
    return (
      <div className="space-y-2">
        <div className="rounded-xl overflow-hidden border border-stone-200 dark:border-zinc-800 aspect-[16/9]">
          <SafeGalleryImage
            item={cover}
            className="h-full"
            onClick={() => setLightboxIndex(0)}
          />
        </div>
        <div className="flex items-center justify-between text-[11px] font-mono-nums text-[#525866] dark:text-zinc-400">
          <span className="truncate">{cover.caption || `${projectTitle} preview`}</span>
          {sortedGallery.length > 1 && (
            <span className="shrink-0 ml-2">+{sortedGallery.length - 1} more screens</span>
          )}
        </div>
      </div>
    );
  }

  const featuredItem = sortedGallery[0];
  const secondaryItems = sortedGallery.slice(1);
  const desktopItem = sortedGallery.find((m) => m.kind === "desktop" || m.kind === "cover") || sortedGallery[0];
  const mobileItem = sortedGallery.find((m) => m.kind === "mobile") || sortedGallery[1];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-nums text-[#525866] dark:text-zinc-400">
        <span>
          Verified Visual Gallery · {sortedGallery.length}{" "}
          {sortedGallery.length === 1 ? "screen" : "screens"}
        </span>
        <span>Click any frame to zoom &amp; inspect</span>
      </div>

      {layoutStyle === "laptop-mobile" && sortedGallery.length >= 2 ? (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
          <div className="md:col-span-8 space-y-1.5">
            <div className="rounded-xl overflow-hidden border border-stone-200 dark:border-zinc-800 aspect-[16/10]">
              <SafeGalleryImage
                item={desktopItem}
                className="h-full"
                onClick={() => setLightboxIndex(sortedGallery.indexOf(desktopItem))}
              />
            </div>
            <p className="text-[11px] text-[#525866] dark:text-zinc-400">
              Desktop · {desktopItem.caption}
            </p>
          </div>
          {mobileItem && (
            <div className="md:col-span-4 space-y-1.5">
              <div className="rounded-xl overflow-hidden border border-stone-200 dark:border-zinc-800 aspect-[9/14] max-h-[340px] mx-auto w-full">
                <SafeGalleryImage
                  item={mobileItem}
                  className="h-full"
                  onClick={() => setLightboxIndex(sortedGallery.indexOf(mobileItem))}
                />
              </div>
              <p className="text-[11px] text-[#525866] dark:text-zinc-400">
                Mobile · {mobileItem.caption}
              </p>
            </div>
          )}
        </div>
      ) : layoutStyle === "before-after" && sortedGallery.length >= 2 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sortedGallery.slice(0, 2).map((item, idx) => (
            <div key={item.id} className="space-y-1.5">
              <div className="rounded-xl overflow-hidden border border-stone-200 dark:border-zinc-800 aspect-[16/10]">
                <SafeGalleryImage
                  item={item}
                  className="h-full"
                  onClick={() => setLightboxIndex(idx)}
                />
              </div>
              <p className="text-[11px] text-[#525866] dark:text-zinc-400">
                <span className="font-mono-nums font-semibold text-[#111315] dark:text-zinc-200">
                  {idx === 0 ? "Before / Baseline:" : "After / Redesign:"}
                </span>{" "}
                {item.caption}
              </p>
            </div>
          ))}
        </div>
      ) : layoutStyle === "editorial-gallery" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sortedGallery.map((item, idx) => (
            <div
              key={item.id}
              className={`space-y-1.5 ${idx === 0 && sortedGallery.length % 2 === 1 ? "md:col-span-2" : ""}`}
            >
              <div className="rounded-xl overflow-hidden border border-stone-200 dark:border-zinc-800 aspect-[16/10]">
                <SafeGalleryImage
                  item={item}
                  className="h-full"
                  onClick={() => setLightboxIndex(idx)}
                />
              </div>
              <p className="text-[11px] text-[#525866] dark:text-zinc-400">
                <span className="font-mono-nums uppercase mr-1.5 text-[#1D4ED8] dark:text-blue-400">
                  {item.kind}
                </span>
                {item.caption}
              </p>
            </div>
          ))}
        </div>
      ) : (
        /* Default hero-split */
        <div className="space-y-4">
          <div className="space-y-1.5">
            <div className="rounded-xl overflow-hidden border border-stone-200 dark:border-zinc-800 aspect-[16/9]">
              <SafeGalleryImage
                item={featuredItem}
                className="h-full"
                onClick={() => setLightboxIndex(0)}
              />
            </div>
            <p className="text-xs text-[#525866] dark:text-zinc-400">{featuredItem.caption}</p>
          </div>
          {secondaryItems.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {secondaryItems.map((item, idx) => (
                <div key={item.id} className="space-y-1">
                  <div className="rounded-lg overflow-hidden border border-stone-200 dark:border-zinc-800 aspect-[16/10]">
                    <SafeGalleryImage
                      item={item}
                      className="h-full"
                      onClick={() => setLightboxIndex(idx + 1)}
                    />
                  </div>
                  <p className="text-[11px] text-[#525866] dark:text-zinc-400 truncate">
                    {item.caption}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Remaining frames if laptop-mobile or before-after had >2 */}
      {(layoutStyle === "laptop-mobile" || layoutStyle === "before-after") &&
        sortedGallery.length > 2 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
            {sortedGallery.slice(2).map((item, idx) => (
              <div key={item.id} className="space-y-1">
                <div className="rounded-lg overflow-hidden border border-stone-200 dark:border-zinc-800 aspect-[16/10]">
                  <SafeGalleryImage
                    item={item}
                    className="h-full"
                    onClick={() => setLightboxIndex(idx + 2)}
                  />
                </div>
                <p className="text-[11px] text-[#525866] dark:text-zinc-400 truncate">
                  {item.caption}
                </p>
              </div>
            ))}
          </div>
        )}

      {/* Zoomable Lightbox */}
      {lightboxIndex !== null && sortedGallery[lightboxIndex] && (
        <div
          className="fixed inset-0 z-[70] bg-black/90 backdrop-blur-sm flex flex-col justify-between p-4 md:p-6"
          onClick={(e) => {
            e.stopPropagation();
            setLightboxIndex(null);
            setZoomed(false);
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Screenshot lightbox"
        >
          <div
            className="flex items-center justify-between gap-4 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-xs font-mono-nums text-stone-300">
              {projectTitle} · Screen {lightboxIndex + 1} / {sortedGallery.length}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-medium cursor-pointer"
              >
                {zoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
                <span>{zoomed ? "Fit View" : "Zoom 1.5×"}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setLightboxIndex(null);
                  setZoomed(false);
                }}
                aria-label="Close lightbox"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div
            className="relative flex-1 flex items-center justify-center overflow-auto my-4"
            onClick={(e) => e.stopPropagation()}
          >
            {sortedGallery.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + sortedGallery.length) % sortedGallery.length
                  )
                }
                aria-label="Previous screenshot"
                className="fixed left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 border border-white/20 text-white flex items-center justify-center hover:bg-black cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            <img
              src={sanitizeSafeImageSrc(sortedGallery[lightboxIndex].url) || ""}
              alt={
                sortedGallery[lightboxIndex].altText ||
                sortedGallery[lightboxIndex].caption ||
                projectTitle
              }
              referrerPolicy="no-referrer"
              className={`max-h-[78vh] rounded-lg shadow-2xl transition-transform duration-200 ${
                zoomed ? "scale-150 cursor-zoom-out" : "object-contain cursor-zoom-in"
              }`}
              onClick={() => setZoomed((z) => !z)}
            />

            {sortedGallery.length > 1 && (
              <button
                type="button"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % sortedGallery.length)}
                aria-label="Next screenshot"
                className="fixed right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 border border-white/20 text-white flex items-center justify-center hover:bg-black cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          <div
            className="text-center text-xs text-stone-200 max-w-2xl mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="font-medium">{sortedGallery[lightboxIndex].caption}</p>
            {sortedGallery[lightboxIndex].altText && (
              <p className="text-stone-400 mt-0.5">{sortedGallery[lightboxIndex].altText}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
