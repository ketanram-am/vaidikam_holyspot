"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, LazyMotion, domAnimation, m } from "framer-motion";
import {
  CaretLeftIcon,
  CaretRightIcon,
  XIcon,
} from "@phosphor-icons/react/dist/ssr";

/**
 * A one-photo-at-a-time viewer with previous/next controls and swipe.
 * Replaces an autoplaying marquee that rendered incorrectly in iOS Safari.
 */

export type Photo = { src: string; alt: string; caption: string };

export default function PhotoSet({
  photos,
  shape = "portrait",
}: {
  photos: Photo[];
  /** Frame ratio. His photographs are 4:5; ceremony shots vary. */
  shape?: "portrait" | "landscape";
}) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const swiped = useRef(false);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (by: number) =>
      setIndex((current) => (current + by + photos.length) % photos.length),
    [photos.length]
  );
  const stepLightbox = useCallback(
    (by: number) =>
      setOpen((current) =>
        current === null
          ? null
          : (current + by + photos.length) % photos.length
      ),
    [photos.length]
  );
  useEffect(() => {
    if (open === null) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") stepLightbox(1);
      if (event.key === "ArrowLeft") stepLightbox(-1);
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close, stepLightbox]);

  if (photos.length === 0) return null;

  const photo = photos[index];
  const lightboxPhoto = open === null ? null : photos[open];
  const multiple = photos.length > 1;

  return (
    <LazyMotion features={domAnimation} strict>
      <div className="pset" data-shape={shape}>
        <figure
          className="pset__card"
          onTouchStart={(event) => {
            touchStartX.current = event.touches[0].clientX;
            swiped.current = false;
          }}
          onTouchEnd={(event) => {
            if (touchStartX.current === null || !multiple) return;
            const dx = event.changedTouches[0].clientX - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(dx) > 40) {
              swiped.current = true;
              step(dx < 0 ? 1 : -1);
            }
          }}
        >
          <button
            type="button"
            className="pset__button"
            onClick={() => {
              if (swiped.current) {
                swiped.current = false;
                return;
              }
              setOpen(index);
            }}
            aria-label={`View larger: ${photo.caption}`}
          >
            <Image
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 767px) 100vw, 56rem"
              className="pset__img"
              priority={index === 0}
            />
            <span className="pset__shade" aria-hidden="true" />
            <span className="pset__caption">{photo.caption}</span>
          </button>
        </figure>

        {multiple && (
          <div className="pset__controls">
            <button
              type="button"
              className="pset__nav"
              onClick={() => step(-1)}
              aria-label="Previous photograph"
            >
              <CaretLeftIcon size={20} weight="bold" aria-hidden="true" />
            </button>
            <span className="pset__count" aria-live="polite">
              {index + 1} / {photos.length}
            </span>
            <button
              type="button"
              className="pset__nav"
              onClick={() => step(1)}
              aria-label="Next photograph"
            >
              <CaretRightIcon size={20} weight="bold" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Preload neighbours so next/previous feel instant. */}
        {multiple && (
          <div className="pset__preload" aria-hidden="true">
            {[1, -1].map((by) => {
              const p = photos[(index + by + photos.length) % photos.length];
              return (
                <Image
                  key={p.src}
                  src={p.src}
                  alt=""
                  fill
                  sizes="(max-width: 767px) 100vw, 56rem"
                />
              );
            })}
          </div>
        )}
      </div>

      <AnimatePresence>
        {lightboxPhoto && (
          <m.div
            className="lbox"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxPhoto.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={close}
          >
            <button
              type="button"
              className="lbox__close"
              onClick={close}
              aria-label="Close"
            >
              <XIcon size={22} weight="bold" aria-hidden="true" />
            </button>

            <button
              type="button"
              className="lbox__nav lbox__nav--prev"
              onClick={(event) => {
                event.stopPropagation();
                stepLightbox(-1);
              }}
              aria-label="Previous photograph"
            >
              <CaretLeftIcon size={26} weight="bold" aria-hidden="true" />
            </button>

            <m.figure
              className="lbox__figure"
              // Stops a click on the picture itself from closing the lightbox.
              onClick={(event) => event.stopPropagation()}
              key={lightboxPhoto.src}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <Image
                src={lightboxPhoto.src}
                alt={lightboxPhoto.alt}
                width={1440}
                height={1800}
                sizes="(max-width: 767px) 94vw, 78vw"
                className="lbox__img"
              />
              <figcaption>{lightboxPhoto.caption}</figcaption>
            </m.figure>

            <button
              type="button"
              className="lbox__nav lbox__nav--next"
              onClick={(event) => {
                event.stopPropagation();
                stepLightbox(1);
              }}
              aria-label="Next photograph"
            >
              <CaretRightIcon size={26} weight="bold" aria-hidden="true" />
            </button>
          </m.div>
        )}
      </AnimatePresence>
    </LazyMotion>
  );
}
