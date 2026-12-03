
import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
} from "react";

import { createPortal } from "react-dom";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import {
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";

const ease = [0.22, 1, 0.36, 1];

/* =========================================
   GALLERY IMAGES
========================================= */

const galleryImages = [
  {
    id: 1,
    image: "/images/gallery/plantation-1.webp",
    alt: "Tree Plantation Drive",
    altMr: "वृक्षारोपण अभियान",
  },
  {
    id: 2,
    image: "/images/gallery/blood-donation-1.webp",
    alt: "Blood Donation Camp",
    altMr: "रक्तदान शिबिर",
  },
  {
    id: 3,
    image: "/images/gallery/education-1.webp",
    alt: "Educational Book Distribution",
    altMr: "शैक्षणिक पुस्तक वाटप",
  },
  {
    id: 4,
    image: "/images/gallery/plantation-2.webp",
    alt: "Tree Plantation Initiative",
    altMr: "वृक्षारोपण उपक्रम",
  },
  {
    id: 5,
    image: "/images/gallery/education-2.webp",
    alt: "Supporting Students",
    altMr: "विद्यार्थ्यांना शैक्षणिक सहाय्य",
  },
  {
    id: 6,
    image: "/images/gallery/blood-donation-2.webp",
    alt: "Voluntary Blood Donation",
    altMr: "स्वैच्छिक रक्तदान",
  },
  {
    id: 7,
    image: "/images/gallery/plantation-3.webp",
    alt: "Environmental Conservation",
    altMr: "पर्यावरण संवर्धन",
  },
  {
    id: 8,
    image: "/images/gallery/blood-donation-3.webp",
    alt: "Blood Donation Initiative",
    altMr: "रक्तदान उपक्रम",
  },
  {
    id: 9,
    image: "/images/gallery/education-3.webp",
    alt: "Education and Empowerment",
    altMr: "शिक्षण आणि सक्षमीकरण",
  },
];

/* =========================================
   NATURAL SIZE GALLERY IMAGE
========================================= */

function GalleryCard({
  item,
  index,
  t,
  reduceMotion,
  onOpen,
}) {
  return (
    <motion.button
      type="button"
      onClick={() => onOpen(index)}
      aria-label={t(
        `View ${item.alt}`,
        `${item.altMr} छायाचित्र पहा`
      )}
      initial={{
        opacity: reduceMotion ? 1 : 0,
        y: reduceMotion ? 0 : 18,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.1,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.75,
        delay: reduceMotion
          ? 0
          : (index % 4) * 0.07,
        ease,
      }}
      className="group relative isolate mb-2.5 block w-full cursor-zoom-in break-inside-avoid overflow-hidden rounded-md bg-[#F0F3ED] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#218448] sm:mb-3.5 lg:mb-4"
    >

      {/* =====================================
          ORIGINAL ASPECT RATIO IMAGE
      ===================================== */}

      <img
        src={item.image}
        alt={t(item.alt, item.altMr)}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="block h-auto w-full select-none object-contain transition-transform duration-[1000ms] ease-out motion-safe:group-hover:scale-[1.04]"
      />

      {/* HOVER OVERLAY */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-black/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
      />

      {/* =====================================
          EXPAND ICON
      ===================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >

        <span className="flex h-10 w-10 scale-90 items-center justify-center rounded-full border border-white/40 bg-white/20 text-white opacity-0 backdrop-blur-md transition-all duration-500 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100 sm:h-12 sm:w-12 lg:h-14 lg:w-14">

          <Maximize2
            size={21}
            strokeWidth={1.7}
          />

        </span>

      </div>

    </motion.button>
  );
}

/* =========================================
   FULL SCREEN GALLERY VIEWER
========================================= */

function GalleryLightbox({
  images,
  selectedIndex,
  onClose,
  onNext,
  onPrevious,
  t,
  reduceMotion,
}) {
  const closeRef = useRef(null);
  const dialogRef = useRef(null);
  const touchStart = useRef(null);

  const isOpen = selectedIndex !== null;

  const image = isOpen
    ? images[selectedIndex]
    : null;

  /* =====================================
     KEYBOARD & SCROLL CONTROL
  ===================================== */

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow =
      document.body.style.overflow;

    const previousFocus =
      document.activeElement;

    document.body.style.overflow = "hidden";

    closeRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        onNext();
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        onPrevious();
      }

      if (event.key === "Tab") {
        const buttons = Array.from(
          dialogRef.current?.querySelectorAll(
            "button:not([disabled])"
          ) || []
        );

        if (!buttons.length) return;

        const first = buttons[0];

        const last =
          buttons[buttons.length - 1];

        if (
          event.shiftKey &&
          document.activeElement === first
        ) {
          event.preventDefault();
          last.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === last
        ) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );

      previousFocus?.focus?.();
    };
  }, [
    isOpen,
    onClose,
    onNext,
    onPrevious,
  ]);

  /* =====================================
     MOBILE SWIPE
  ===================================== */

  const handleTouchStart = (event) => {
    touchStart.current = {
      x: event.touches[0].clientX,
      y: event.touches[0].clientY,
    };
  };

  const handleTouchEnd = (event) => {
    if (!touchStart.current) return;

    const distanceX =
      touchStart.current.x -
      event.changedTouches[0].clientX;

    const distanceY =
      touchStart.current.y -
      event.changedTouches[0].clientY;

    if (
      Math.abs(distanceX) > 50 &&
      Math.abs(distanceX) >
        Math.abs(distanceY)
    ) {
      if (distanceX > 0) {
        onNext();
      } else {
        onPrevious();
      }
    }

    touchStart.current = null;
  };

  if (typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <AnimatePresence>

      {isOpen && image && (

        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={t(
            "Photo Viewer",
            "छायाचित्र दालन"
          )}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.3,
          }}
          onClick={onClose}
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-[#080B09]/95 p-3 backdrop-blur-md sm:p-6"
        >

          {/* =====================================
              TOP BAR
          ===================================== */}

          <div
            onClick={(event) =>
              event.stopPropagation()
            }
            className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-4 py-4 sm:px-8 sm:py-6"
          >

            {/* IMAGE COUNTER */}

            <div className="flex items-center gap-2 font-inter tabular-nums text-white">

              <span className="text-[20px] font-bold text-[#FFD54A] sm:text-[24px]">

                {String(
                  selectedIndex + 1
                ).padStart(2, "0")}

              </span>

              <span className="text-white/30">
                /
              </span>

              <span className="text-[14px] font-medium text-white/65">

                {String(
                  images.length
                ).padStart(2, "0")}

              </span>

            </div>

            {/* CLOSE BUTTON */}

            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label={t(
                "Close",
                "बंद करा"
              )}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-all duration-300 hover:bg-white hover:text-black focus-visible:outline-2 focus-visible:outline-white"
            >

              <X
                size={24}
                strokeWidth={1.8}
              />

            </button>

          </div>

          {/* =====================================
              PREVIOUS IMAGE
          ===================================== */}

          <button
            type="button"
            disabled={images.length <= 1}
            onClick={(event) => {
              event.stopPropagation();
              onPrevious();
            }}
            aria-label={t(
              "Previous Photo",
              "मागील छायाचित्र"
            )}
            className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md transition-all duration-300 hover:bg-white hover:text-black focus-visible:outline-2 focus-visible:outline-white disabled:cursor-default disabled:opacity-30 sm:left-7 sm:h-12 sm:w-12"
          >

            <ChevronLeft
              size={26}
              strokeWidth={1.7}
            />

          </button>

          {/* =====================================
              ORIGINAL FULL SCREEN PHOTO
          ===================================== */}

          <div
            onClick={(event) =>
              event.stopPropagation()
            }
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={() => {
              touchStart.current = null;
            }}
            className="relative flex w-full max-w-[1400px] touch-pan-y items-center justify-center sm:px-12"
          >

            <AnimatePresence mode="wait">

              <motion.img
                key={image.id}
                src={image.image}
                alt={t(
                  image.alt,
                  image.altMr
                )}
                initial={{
                  opacity: 0,
                  scale: reduceMotion ? 1 : 0.97,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.3,
                  ease,
                }}
                draggable={false}
                className="block max-h-[80dvh] max-w-full select-none rounded-sm object-contain"
              />

            </AnimatePresence>

          </div>

          {/* =====================================
              NEXT IMAGE
          ===================================== */}

          <button
            type="button"
            disabled={images.length <= 1}
            onClick={(event) => {
              event.stopPropagation();
              onNext();
            }}
            aria-label={t(
              "Next Photo",
              "पुढील छायाचित्र"
            )}
            className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md transition-all duration-300 hover:bg-white hover:text-black focus-visible:outline-2 focus-visible:outline-white disabled:cursor-default disabled:opacity-30 sm:right-7 sm:h-12 sm:w-12"
          >

            <ChevronRight
              size={26}
              strokeWidth={1.7}
            />

          </button>

          {/* =====================================
              BOTTOM IMAGE INDICATOR
          ===================================== */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-5 flex items-center justify-center gap-1.5 px-5 sm:bottom-7"
          >

            {images.map((item, index) => (

              <motion.span
                key={item.id}
                animate={{
                  width:
                    selectedIndex === index
                      ? 26
                      : 7,

                  backgroundColor:
                    selectedIndex === index
                      ? "#FFD54A"
                      : "rgba(255,255,255,0.30)",
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.3,
                }}
                className="h-[4px] rounded-full"
              />

            ))}

          </div>

        </motion.div>

      )}

    </AnimatePresence>,
    document.body
  );
}

/* =========================================
   MAIN GALLERY SECTION
========================================= */

export default function GallerySection() {
  const { t, language } = useLanguage();

  const reduceMotion = useReducedMotion();

  const [selectedIndex, setSelectedIndex] =
    useState(null);

  /* CLOSE LIGHTBOX */

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  /* NEXT IMAGE */

  const nextImage = useCallback(() => {
    setSelectedIndex((previous) => {
      if (
        previous === null ||
        galleryImages.length === 0
      ) {
        return previous;
      }

      return (
        (previous + 1) %
        galleryImages.length
      );
    });
  }, []);

  /* PREVIOUS IMAGE */

  const previousImage = useCallback(() => {
    setSelectedIndex((previous) => {
      if (
        previous === null ||
        galleryImages.length === 0
      ) {
        return previous;
      }

      return (
        (
          previous -
          1 +
          galleryImages.length
        ) % galleryImages.length
      );
    });
  }, []);

  return (
    <section
      id="photo-gallery"
      lang={language}
      aria-label={t(
        "Photo Gallery",
        "छायाचित्र दालन"
      )}
      className="relative w-full overflow-hidden bg-white"
    >

      {/* =====================================
          NATURAL MASONRY GALLERY
      ===================================== */}

      <div className="mx-auto w-full max-w-[1600px] px-3 py-4 sm:px-5 sm:py-6 lg:px-7 lg:py-8 xl:px-9">

        <div className="columns-2 gap-2.5 sm:gap-3.5 md:columns-3 lg:columns-4 lg:gap-4">

          {galleryImages.map((item, index) => (

            <GalleryCard
              key={item.id}
              item={item}
              index={index}
              t={t}
              reduceMotion={reduceMotion}
              onOpen={setSelectedIndex}
            />

          ))}

        </div>

      </div>

      {/* =====================================
          FULL SCREEN VIEWER
      ===================================== */}

      <GalleryLightbox
        images={galleryImages}
        selectedIndex={selectedIndex}
        onClose={closeLightbox}
        onNext={nextImage}
        onPrevious={previousImage}
        t={t}
        reduceMotion={reduceMotion}
      />

    </section>
  );
}
