
import React, { useState, useEffect, useRef } from "react";

import { createPortal } from "react-dom";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import {
  CalendarDays,
  Flag,
  Droplets,
  Award,
  CheckCircle2,
  HeartPulse,
  HeartHandshake,
  Maximize2,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
  ImageIcon,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";

const ease = [0.22, 1, 0.36, 1];

/* =====================================
   PROJECT IMAGES
===================================== */

const projectImages = [
  {
    id: 1,
    image: "/hero2.jpeg",
    alt: "Independence Day Blood Donation Camp",
    altMr: "स्वातंत्र्य दिन रक्तदान शिबिर",
  },
  {
    id: 2,
    image: "https://images.openai.com/static-rsc-4/1tbC0_pFjW9rrVPM4BdnKOWu6v6lzA6mLwW9J4Pm7-opdbLvNzbpgIEsk8yRFHpBXL2FoULYAt74fUWB1cCrJAt1rrnmGWSHLQfSPHeciH3VymxVnnwkQlUkEBI4z1oMCpbwOHUVyvvXp67LmXLFUT_bn6nxAAN5sO68z9DP0RSQRZoHV6rPEsOCUAskqfUi?purpose=fullsize",
    alt: "Voluntary Blood Donation",
    altMr: "स्वैच्छिक रक्तदान",
  },
  {
    id: 3,
    image: "https://images.openai.com/static-rsc-4/4v6XRmP8nnCJmnPHvX-v1akhJ66077L0qSzVDV8WHg2Qu0ukmnF3jHtMEL2oxR3W6cui5NRUQ1K7ElloXOaGYuszvjthWnlUbjDlhNKmeT-BZlykEVodUOFRbrR30tU0TAncK0oqU6BdHldQ1lrSVY5aPBK1bb7cMDmJvCXZjr4Evgc9wMkrcaPkuBkGST9K?purpose=fullsize",
    alt: "Blood Donation Initiative",
    altMr: "रक्तदान उपक्रम",
  },
];

const certificate = {
  id: "certificate",
  image: "/images/certificates/honour.webp",
  alt: "Certificate of Honour – Aadhar Blood Centre",
  altMr: "आधार ब्लड सेंटरचे सन्मान प्रमाणपत्र",
};

/* =====================================
   PROJECT DETAILS
===================================== */

const projectDetails = [
  {
    id: "date",
    icon: CalendarDays,
    label: "Date",
    labelMr: "दिनांक",
    value: "15 August 2026",
    valueMr: "१५ ऑगस्ट २०२६",
  },
  {
    id: "occasion",
    icon: Flag,
    label: "Occasion",
    labelMr: "प्रसंग",
    value: "Independence Day",
    valueMr: "स्वातंत्र्य दिन",
  },
  {
    id: "initiative",
    icon: Droplets,
    label: "Initiative",
    labelMr: "उपक्रम",
    value: "Voluntary Blood Donation",
    valueMr: "स्वैच्छिक रक्तदान",
  },
  {
    id: "recognition",
    icon: Award,
    label: "Recognition",
    labelMr: "सन्मान",
    value: "Aadhar Blood Centre",
    valueMr: "आधार ब्लड सेंटर",
  },
];

/* =====================================
   PROJECT DESCRIPTION
===================================== */

const descriptions = [
  {
    en: "On the occasion of Independence Day, Lokseva Social Foundation organised a voluntary blood donation camp to encourage community participation in a life-saving cause.",

    mr: "स्वातंत्र्य दिनाच्या निमित्ताने लोकसेवा सोशल फाउंडेशनच्या वतीने जीवनरक्षक कार्यात लोकसहभाग वाढवण्यासाठी स्वैच्छिक रक्तदान शिबिराचे आयोजन करण्यात आले.",
  },
  {
    en: "The initiative brought individuals together with a shared sense of social responsibility and highlighted the importance of voluntary blood donation.",

    mr: "या उपक्रमाने सामाजिक जबाबदारीच्या भावनेतून नागरिकांना एकत्र आणले आणि स्वैच्छिक रक्तदानाचे महत्त्व अधोरेखित केले.",
  },
  {
    en: "The foundation received a Certificate of Honour from Aadhar Blood Centre in recognition of its contribution to organising the camp.",

    mr: "रक्तदान शिबिराच्या आयोजनातील योगदानाबद्दल आधार ब्लड सेंटरच्या वतीने संस्थेला सन्मान प्रमाणपत्र प्रदान करण्यात आले.",
  },
];

/* =====================================
   PROJECT OBJECTIVES
===================================== */

const objectives = [
  {
    id: "donation",
    title: "Promote Voluntary Blood Donation",
    titleMr: "स्वैच्छिक रक्तदानाला प्रोत्साहन",
    icon: Droplets,
  },
  {
    id: "health",
    title: "Support Community Health",
    titleMr: "सामुदायिक आरोग्यास पाठबळ",
    icon: HeartPulse,
  },
  {
    id: "responsibility",
    title: "Encourage Social Responsibility",
    titleMr: "सामाजिक जबाबदारीची जाणीव",
    icon: HeartHandshake,
  },
];

/* =====================================
   FULL SCREEN IMAGE VIEWER
===================================== */

function ImageViewer({
  viewer,
  setViewer,
  t,
  reduceMotion,
}) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  const isOpen = viewer !== null;
  const isCertificate = viewer?.type === "certificate";

  const activeImage = isCertificate
    ? certificate
    : projectImages[viewer?.index ?? 0];

  const changeImage = (direction) => {
    setViewer((previous) => {
      if (!previous || previous.type === "certificate") {
        return previous;
      }

      return {
        ...previous,
        index:
          (previous.index +
            direction +
            projectImages.length) %
          projectImages.length,
      };
    });
  };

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
        setViewer(null);
      }

      if (
        event.key === "ArrowRight" ||
        event.key === "ArrowLeft"
      ) {
        event.preventDefault();

        const direction =
          event.key === "ArrowRight" ? 1 : -1;

        setViewer((previous) => {
          if (
            !previous ||
            previous.type === "certificate"
          ) {
            return previous;
          }

          return {
            ...previous,
            index:
              (previous.index +
                direction +
                projectImages.length) %
              projectImages.length,
          };
        });
      }

      if (event.key === "Tab") {
        const buttons = Array.from(
          dialogRef.current?.querySelectorAll(
            "button:not([disabled])"
          ) || []
        );

        if (!buttons.length) return;

        const first = buttons[0];
        const last = buttons[buttons.length - 1];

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
  }, [isOpen, setViewer]);

  if (typeof document === "undefined") {
    return null;
  }

  const controlClass =
    "flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white hover:text-black focus-visible:outline-2 focus-visible:outline-white";

  return createPortal(
    <AnimatePresence>

      {isOpen && (

        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={t(
            "Image Viewer",
            "छायाचित्र दालन"
          )}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.3,
          }}
          onClick={() => setViewer(null)}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black/95 px-4 py-16 backdrop-blur-md sm:px-12"
        >

          {/* CLOSE BUTTON */}

          <button
            ref={closeRef}
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setViewer(null);
            }}
            aria-label={t("Close", "बंद करा")}
            className={`absolute right-4 top-4 z-30 ${controlClass}`}
          >
            <X size={24} />
          </button>

          {/* IMAGE COUNTER */}

          {!isCertificate && (

            <span className="absolute left-5 top-6 text-[13px] font-semibold tabular-nums text-white/80">
              {(viewer?.index ?? 0) + 1} / {projectImages.length}
            </span>

          )}

          {/* PREVIOUS PHOTO */}

          {!isCertificate && (

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                changeImage(-1);
              }}
              aria-label={t(
                "Previous photo",
                "मागील छायाचित्र"
              )}
              className={`absolute left-3 top-1/2 z-20 -translate-y-1/2 ${controlClass}`}
            >
              <ChevronLeft size={24} />
            </button>

          )}

          {/* MAIN VIEWER IMAGE */}

          <div
            onClick={(event) =>
              event.stopPropagation()
            }
            className="flex w-full max-w-[1200px] items-center justify-center"
          >

            <AnimatePresence mode="wait">

              <SafeImage
                key={activeImage.id}
                t={t}
                src={activeImage.image}
                alt={t(activeImage.alt, activeImage.altMr)}
                draggable={false}
                className="block max-h-[76dvh] max-w-full rounded-sm object-contain"
              />

            </AnimatePresence>

          </div>

          {/* NEXT PHOTO */}

          {!isCertificate && (

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                changeImage(1);
              }}
              aria-label={t(
                "Next photo",
                "पुढील छायाचित्र"
              )}
              className={`absolute right-3 top-1/2 z-20 -translate-y-1/2 ${controlClass}`}
            >
              <ChevronRight size={24} />
            </button>

          )}

          <p className="mt-4 px-6 text-center text-[14px] font-semibold text-white sm:text-[16px]">
            {t(activeImage.alt, activeImage.altMr)}
          </p>

        </motion.div>

      )}

    </AnimatePresence>,
    document.body
  );
}

/* =====================================
   PROJECT PHOTO COLLAGE
===================================== */

function SafeImage({ src, alt, className, t, ...props }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className="flex h-full min-h-[70px] w-full flex-col items-center justify-center gap-2 bg-[#F7E4DE] p-2 text-center text-[#923D35]">
        <ImageIcon size={28} aria-hidden="true" />
        <span className="text-[12px]">{t("Image unavailable", "छायाचित्र उपलब्ध नाही")}</span>
      </div>
    );
  }
  return <img {...props} src={src} alt={alt} className={className}
    loading="eager" decoding="async" onError={() => setFailed(true)} />;
}

function ProjectMedia({
  t,
  reduceMotion,
  setViewer,
}) {
  return (
    <motion.div
      className="min-w-0"
    >

      {/* PHOTO COLLAGE */}

      <div className="grid grid-cols-2 gap-2.5 sm:gap-3">

        {projectImages.map((item, index) => (

          <motion.button
            key={item.id}
            type="button"
            onClick={() =>
              setViewer({
                type: "photo",
                index,
              })
            }
            aria-label={t(
              `View ${item.alt}`,
              `${item.altMr} पहा`
            )}
            className={`group relative isolate w-full cursor-zoom-in overflow-hidden rounded-md bg-[#EADDD7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B43B36] ${
              index === 0
                ? "col-span-2 h-[240px] sm:h-[300px] lg:h-[320px]"
                : "h-[115px] sm:h-[150px] lg:h-[155px]"
            }`}
          >

            <SafeImage
              t={t}
              src={item.image}
              alt={t(item.alt, item.altMr)}
              loading="eager"
              decoding="async"
              draggable={false}
              className="h-full w-full object-cover object-center transition-transform duration-[1000ms] ease-out motion-safe:group-hover:scale-[1.06]"
            />

            {/* HOVER OVERLAY */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-black/15 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />

            <span
              aria-hidden="true"
              className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-md border border-white/30 bg-black/25 text-white backdrop-blur-sm transition-colors group-hover:bg-[#B43B36]"
            >
              <Maximize2 size={17} strokeWidth={1.7} />
            </span>

          </motion.button>

        ))}

      </div>

      {/* =====================================
          CERTIFICATE OF HONOUR
      ===================================== */}

      <motion.div
        className="relative mt-3 flex min-w-0 items-center gap-4 overflow-hidden rounded-md border border-[#EBDDCB] bg-white p-3 sm:gap-5 sm:p-4"
      >

        {/* GOLDEN ACCENT */}

        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-[3px] bg-[#D6A33B]"
        />

        {/* CERTIFICATE THUMBNAIL */}

        <button
          type="button"
          onClick={() =>
            setViewer({ type: "certificate" })
          }
          aria-label={t(
            "View Certificate of Honour",
            "सन्मान प्रमाणपत्र पहा"
          )}
          className="group relative h-[95px] w-[80px] shrink-0 cursor-zoom-in overflow-hidden rounded-sm bg-[#F7F4ED] sm:h-[115px] sm:w-[100px]"
        >

          <SafeImage
              t={t}
            src={certificate.image}
            alt={t(
              certificate.alt,
              certificate.altMr
            )}
            loading="eager"
            decoding="async"
            className="h-full w-full object-contain p-1 transition-transform duration-500 motion-safe:group-hover:scale-105"
          />

        </button>

        {/* CERTIFICATE CONTENT */}

        <div className="min-w-0 flex-1">

          <div className="mb-1 flex items-center gap-2 text-[#A67B25]">

            <Award
              size={19}
              strokeWidth={1.7}
              aria-hidden="true"
            />

            <span className="text-[11px] font-bold uppercase tracking-wide">

              {t("Recognition", "सन्मान")}

            </span>

          </div>

          <h3 className="font-bold text-[17px] leading-[1.5] text-[#193A70] sm:text-[20px]">

            {t(
              "Certificate of Honour",
              "सन्मान प्रमाणपत्र"
            )}

          </h3>

          <p className="mt-1 text-[12px] font-medium text-[#68736C] sm:text-[13px]">

            {t(
              "Aadhar Blood Centre",
              "आधार ब्लड सेंटर"
            )}

          </p>

          <button
            type="button"
            onClick={() =>
              setViewer({ type: "certificate" })
            }
            className="group mt-3 inline-flex cursor-pointer items-center gap-2 text-left text-[12px] font-bold text-[#07552B] hover:text-[#218448] sm:text-[13px]"
          >

            {t(
              "View Certificate",
              "प्रमाणपत्र पहा"
            )}

            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
            />

          </button>

        </div>

      </motion.div>

    </motion.div>
  );
}

/* =====================================
   MAIN BLOOD DONATION SECTION
===================================== */

export default function BloodDonation() {
  const { t, language } = useLanguage();

  const isMarathi = language === "mr";
  const reduceMotion = useReducedMotion();

  const [viewer, setViewer] = useState(null);

  const containerVariants = {
    hidden: {},

    visible: {
      transition: {
        staggerChildren: 0,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: reduceMotion ? 1 : 0,
      y: reduceMotion ? 0 : 18,
    },

    visible: {
      opacity: 1,
      y: 0,

      transition: {
        duration: reduceMotion ? 0 : 0.75,
        ease,
      },
    },
  };

  return (
    <section
      id="blood-donation"
      lang={language}
      aria-labelledby="blood-donation-heading"
      className={`relative isolate w-full overflow-hidden bg-[#FFF8F5] ${
        isMarathi
          ? "font-marathi"
          : "font-inter"
      }`}
    >

      <div className="mx-auto w-full max-w-[1440px] px-5 py-9 sm:px-8 sm:py-11 lg:px-12 lg:py-12 xl:px-16">

        {/* =====================================
            MAIN PROJECT LAYOUT
        ===================================== */}

        <div className="grid items-center gap-7 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 xl:gap-14">

          {/* =====================================
              LEFT SIDE PROJECT INFORMATION
          ===================================== */}

          <motion.div
            variants={containerVariants}
            initial={false}
            animate="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="min-w-0"
          >

            {/* CATEGORY & STATUS */}

            <motion.div
              variants={itemVariants}
              className="mb-4 flex flex-wrap items-center justify-between gap-3"
            >

              <div className="flex items-center gap-2">

                <span
                  aria-hidden="true"
                  className="h-[3px] w-6 shrink-0 rounded-full bg-[#B43B36]"
                />

                <span
                  className={`font-extrabold text-[#B43B36] ${
                    isMarathi
                      ? "text-[12px] leading-[1.7]"
                      : "text-[10px] uppercase tracking-[1.5px] sm:text-[11px]"
                  }`}
                >

                  {t(
                    "Health & Community Welfare",
                    "आरोग्य आणि समाजकल्याण"
                  )}

                </span>

              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#218448]/20 bg-[#E5F0DF] px-3 py-1.5 text-[11px] font-bold text-[#07552B]">

                <CheckCircle2
                  size={14}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />

                {t("Completed", "पूर्ण")}

              </span>

            </motion.div>

            {/* MAIN HEADING */}

            <motion.h2
              id="blood-donation-heading"
              variants={itemVariants}
              className={`${
                isMarathi
                  ? "font-marathi text-[clamp(28px,3vw,40px)] font-extrabold leading-[1.45] tracking-normal"
                  : "font-poppins text-[clamp(28px,3.2vw,44px)] font-extrabold leading-[1.2] tracking-[-0.03em]"
              }`}
            >

              <span className="block text-[#193A70]">

                {t(
                  "Independence Day",
                  "स्वातंत्र्य दिन"
                )}

              </span>

              <span className="mt-1 block text-[#B43B36]">

                {t(
                  "Blood Donation Camp",
                  "रक्तदान शिबिर"
                )}

              </span>

            </motion.h2>

            {/* TAGLINE */}

            <motion.p
              variants={itemVariants}
              className="mt-3 text-[14px] font-semibold leading-[1.8] text-[#B43B36] sm:text-[16px]"
            >

              {t(
                "Donate Blood. Give Hope. Save Lives.",
                "रक्तदान करा. आशा द्या. जीवन वाचवा."
              )}

            </motion.p>

            {/* =====================================
                PROJECT DETAILS GRID
            ===================================== */}

            <motion.div
              variants={itemVariants}
              className="mt-5 grid grid-cols-2 gap-x-3 gap-y-5 border-y border-[#E9D7D1] py-5 sm:gap-x-5"
            >

              {projectDetails.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.id}
                    className="flex min-w-0 items-start gap-2.5 sm:gap-3"
                  >

                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#F7E4DE] text-[#B43B36] sm:h-10 sm:w-10">

                      <Icon
                        size={21}
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />

                    </div>

                    <div className="min-w-0">

                      <p className="text-[11px] font-medium text-[#86736C] sm:text-[12px]">

                        {t(
                          item.label,
                          item.labelMr
                        )}

                      </p>

                      <p className="mt-1 wrap-break-word text-[12px] font-bold leading-[1.6] text-[#193A70] sm:text-[14px]">

                        {t(
                          item.value,
                          item.valueMr
                        )}

                      </p>

                    </div>

                  </div>
                );
              })}

            </motion.div>

            {/* =====================================
                PROJECT DESCRIPTION
            ===================================== */}

            <div
              className={`mt-5 space-y-3 text-[#59605D] ${
                isMarathi
                  ? "text-[14px] leading-[1.95] tracking-normal sm:text-[15px]"
                  : "text-[14px] leading-[1.85] sm:text-[15px]"
              }`}
            >

              {descriptions.map((item, index) => (

                <motion.p
                  key={index}
                  variants={itemVariants}
                >

                  {t(item.en, item.mr)}

                </motion.p>

              ))}

            </div>

          </motion.div>

          {/* =====================================
              RIGHT SIDE PHOTOS & CERTIFICATE
          ===================================== */}

          <ProjectMedia
            t={t}
            reduceMotion={reduceMotion}
            setViewer={setViewer}
          />

        </div>

        {/* =====================================
            PROJECT OBJECTIVES
        ===================================== */}

        <motion.div
          initial={{
            opacity: reduceMotion ? 1 : 0,
            y: reduceMotion ? 0 : 18,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.75,
            ease,
          }}
          className="mt-8 border-t border-[#E9D7D1] pt-6 sm:mt-10"
        >

          <div className="mb-4 flex items-center gap-3">

            <span
              aria-hidden="true"
              className="h-[3px] w-7 rounded-full bg-[#B43B36]"
            />

            <h3
              className={`font-extrabold text-[#193A70] ${
                isMarathi
                  ? "font-marathi text-[20px] leading-[1.6]"
                  : "font-poppins text-[21px] tracking-[-0.02em] sm:text-[24px]"
              }`}
            >

              {t(
                "Project Objectives",
                "उपक्रमाची उद्दिष्टे"
              )}

            </h3>

          </div>

          <div className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 md:grid-cols-3">

            {objectives.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.id}
                  initial={{
                    opacity: reduceMotion ? 1 : 0,
                    y: reduceMotion ? 0 : 15,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.65,
                    delay: reduceMotion ? 0 : index * 0.1,
                    ease,
                  }}
                  whileHover={
                    reduceMotion
                      ? {}
                      : { y: -3 }
                  }
                  className="group relative flex min-w-0 items-center gap-3 overflow-hidden rounded-md border border-[#EDD5CE] bg-[#F8E6E0] px-4 py-4 sm:py-5"
                >

                  <Icon
                    size={28}
                    strokeWidth={1.7}
                    aria-hidden="true"
                    className="shrink-0 text-[#B43B36]"
                  />

                  <p className="text-[13px] font-bold leading-[1.65] text-[#923D35] sm:text-[14px]">

                    {t(
                      item.title,
                      item.titleMr
                    )}

                  </p>

                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-[#B43B36] transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none"
                  />

                </motion.div>
              );
            })}

          </div>

        </motion.div>

      </div>

      {/* FULL SCREEN PHOTO & CERTIFICATE VIEWER */}

      <ImageViewer
        viewer={viewer}
        setViewer={setViewer}
        t={t}
        reduceMotion={reduceMotion}
      />

    </section>
  );
}
