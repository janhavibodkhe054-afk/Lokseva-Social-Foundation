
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
  ArrowUpRight,
  Maximize2,
  X,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";

const ease = [0.22, 1, 0.36, 1];

/* =========================================
   CERTIFICATE DATA
========================================= */

const recognitions = [
  {
    id: "registration",

    title: "Society Registration Certificate",
    titleMr: "संस्था नोंदणी प्रमाणपत्र",

    description:
      "Registered under the Societies Registration Act, 1860, on 30 July 2026 in Pune, Maharashtra.",

    descriptionMr:
      "संस्था नोंदणी अधिनियम, १८६० अंतर्गत ३० जुलै २०२६ रोजी पुणे, महाराष्ट्र येथे नोंदणीकृत संस्था.",

    image: "/doc1.png",

    button: "View Certificate",
    buttonMr: "प्रमाणपत्र पहा",
  },

  {
    id: "pan-card",

    title: "Permanent Account Number (PAN)",
    titleMr: "कायमस्वरूपी खाते क्रमांक (पॅन)",

    description:
      "PAN card issued to Lokseva Social Foundation by the Income Tax Department, Government of India.",

    descriptionMr:
      "भारत सरकारच्या आयकर विभागाकडून लोकसेवा सोशल फाउंडेशनला जारी करण्यात आलेले पॅन कार्ड.",

    image: "/doc2.png",

    button: "View PAN Card",
    buttonMr: "पॅन कार्ड पहा",
  },
];

/* =========================================
   RECOGNITION CARD
========================================= */

function RecognitionItem({
  item,
  index,
  t,
  isMarathi,
  reduceMotion,
  onOpen,
}) {
  return (
    <motion.article
      initial={{
        opacity: reduceMotion ? 1 : 0,
        y: reduceMotion ? 0 : 30,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.8,
        delay: reduceMotion ? 0 : index * 0.12,
        ease,
      }}
      className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-[#DDE5DA] bg-white p-4 transition-shadow duration-500 hover:shadow-[0_10px_35px_rgba(7,85,43,0.08)] sm:p-5 lg:p-6"
    >

      {/* =====================================
          CERTIFICATE IMAGE
      ===================================== */}

      <button
        type="button"
        onClick={() => onOpen(item)}
        aria-label={t(
          `View ${item.title}`,
          `${item.titleMr} पहा`
        )}
        className="group/image relative flex h-[260px] w-full cursor-zoom-in items-center justify-center overflow-hidden rounded-lg border border-[#E4E8E1] bg-[#F3F5F1] p-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#07552B] sm:h-[320px] sm:p-6 lg:h-[330px] xl:h-[370px]"
      >

        {/* IMAGE REVEAL */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : {
                  opacity: 0,
                  scale: 0.96,
                }
          }
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.9,
            delay: reduceMotion ? 0 : index * 0.1,
            ease,
          }}
          className="flex h-full w-full items-center justify-center"
        >

          <img
            src={item.image}
            alt={t(item.title, item.titleMr)}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="h-full w-full object-contain transition-transform duration-700 ease-out motion-safe:group-hover/image:scale-105"
          />

        </motion.div>

        {/* IMAGE EXPAND BUTTON */}

        <span
          aria-hidden="true"
          className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-lg border border-black/5 bg-white text-[#193A70] shadow-sm transition-all duration-300 group-hover/image:bg-[#193A70] group-hover/image:text-white"
        >

          <Maximize2
            size={19}
            strokeWidth={1.7}
          />

        </span>

      </button>

      {/* =====================================
          CERTIFICATE CONTENT
      ===================================== */}

      <div
        className={`flex flex-1 flex-col px-1 pb-1 pt-5 sm:px-2 sm:pt-6 ${
          isMarathi
            ? "font-marathi"
            : "font-inter"
        }`}
      >

        {/* CERTIFICATE TITLE */}

        <h3
          className={`text-[#193A70] ${
            isMarathi
              ? "font-marathi text-[23px] font-extrabold leading-[1.5] tracking-normal sm:text-[26px]"
              : "font-poppins text-[clamp(23px,2.1vw,30px)] font-extrabold leading-[1.3] tracking-[-0.025em]"
          }`}
        >

          {t(item.title, item.titleMr)}

        </h3>

        {/* ANIMATED ORANGE ACCENT */}

        <motion.div
          aria-hidden="true"
          initial={{
            scaleX: reduceMotion ? 1 : 0,
          }}
          whileInView={{
            scaleX: 1,
          }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
            delay: reduceMotion ? 0 : 0.2,
            ease,
          }}
          className="mt-3 h-[3px] w-9 origin-left rounded-full bg-[#F59E0B] transition-all duration-500 motion-safe:group-hover:w-14"
        />

        {/* DESCRIPTION */}

        <p
          className={`mt-3 text-[14px] text-[#536052] sm:text-[15px] ${
            isMarathi
              ? "leading-[1.9] tracking-normal"
              : "leading-[1.8]"
          }`}
        >

          {t(
            item.description,
            item.descriptionMr
          )}

        </p>

        {/* =====================================
            VIEW CERTIFICATE BUTTON
        ===================================== */}

        <div className="mt-auto pt-5">

          <motion.button
            type="button"
            onClick={() => onOpen(item)}
            whileHover={
              reduceMotion ? {} : { y: -2 }
            }
            whileTap={
              reduceMotion ? {} : { scale: 0.97 }
            }
            className="group/button relative isolate inline-flex min-h-[45px] cursor-pointer items-center justify-center gap-4 overflow-hidden rounded-md bg-[#07552B] px-5 py-3 text-[13px] font-bold text-white transition-colors duration-300 hover:bg-[#19723E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#07552B] sm:text-[14px]"
          >

            {/* HOVER SHINE */}

            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-[45%] -translate-x-[160%] skew-x-[-25deg] bg-linear-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 motion-safe:group-hover/button:translate-x-[350%]"
            />

            <span className="relative z-10">

              {t(
                "View Certificate",
                "प्रमाणपत्र पहा"
              )}

            </span>

            <ArrowUpRight
              size={18}
              strokeWidth={1.8}
              aria-hidden="true"
              className="relative z-10 shrink-0 text-[#FFD54A] transition-transform duration-300 motion-safe:group-hover/button:-translate-y-0.5 motion-safe:group-hover/button:translate-x-0.5"
            />

          </motion.button>

        </div>

      </div>

    </motion.article>
  );
}

/* =========================================
   FULL SCREEN CERTIFICATE VIEWER
========================================= */

function CertificateViewer({
  item,
  onClose,
  t,
  isMarathi,
  reduceMotion,
}) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!item) return;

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

      if (event.key === "Tab") {
        event.preventDefault();
        closeRef.current?.focus();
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
  }, [item, onClose]);

  if (typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <AnimatePresence>

      {item && (

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.3,
          }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={t(item.title, item.titleMr)}
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-black/85 p-3 backdrop-blur-sm sm:p-6"
        >

          <motion.div
            initial={{
              opacity: 0,
              scale: reduceMotion ? 1 : 0.94,
              y: reduceMotion ? 0 : 15,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: reduceMotion ? 1 : 0.96,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.4,
              ease,
            }}
            onClick={(event) =>
              event.stopPropagation()
            }
            className="relative w-fit max-w-[95vw] overflow-hidden rounded-xl bg-white p-3 shadow-2xl sm:p-5"
          >

            {/* VIEWER HEADER */}

            <div className="mb-4 flex items-center justify-between gap-4 border-b border-black/10 pb-3">

              <h3
                className={`text-[16px] font-extrabold text-[#193A70] sm:text-[20px] ${
                  isMarathi
                    ? "font-marathi leading-[1.6]"
                    : "font-poppins"
                }`}
              >

                {t(item.title, item.titleMr)}

              </h3>

              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label={t("Close", "बंद करा")}
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#F1F3F5] text-[#193A70] transition-colors duration-300 hover:bg-[#193A70] hover:text-white focus-visible:outline-2 focus-visible:outline-[#193A70]"
              >

                <X
                  size={22}
                  aria-hidden="true"
                />

              </button>

            </div>

            {/* FULL CERTIFICATE */}

            <img
              src={item.image}
              alt={t(item.title, item.titleMr)}
              className="block max-h-[78dvh] max-w-full rounded-sm object-contain"
            />

          </motion.div>

        </motion.div>

      )}

    </AnimatePresence>,
    document.body
  );
}

/* =========================================
   RECOGNITION & CREDIBILITY SECTION
========================================= */

export default function RecognitionCredibility() {
  const { t, language } = useLanguage();

  const isMarathi = language === "mr";
  const reduceMotion = useReducedMotion();

  const [
    selectedCertificate,
    setSelectedCertificate,
  ] = useState(null);

  const closeCertificate = useCallback(() => {
    setSelectedCertificate(null);
  }, []);

  return (
    <section
      id="recognition-credibility"
      lang={language}
      aria-label={t(
        "Recognition and Credibility",
        "नोंदणी आणि सन्मान"
      )}
      className="relative w-full border-y border-[#E4EBE0] bg-[#F7F9F5]"
    >

      {/* =====================================
          MAIN SECTION CONTAINER
      ===================================== */}

      <div className="mx-auto w-full max-w-[1320px] px-5 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-14">

        {/* TWO CERTIFICATE CARDS */}

        <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:gap-7">

          {recognitions.map((item, index) => (

            <RecognitionItem
              key={item.id}
              item={item}
              index={index}
              t={t}
              isMarathi={isMarathi}
              reduceMotion={reduceMotion}
              onOpen={setSelectedCertificate}
            />

          ))}

        </div>

      </div>

      {/* FULL SCREEN VIEWER */}

      <CertificateViewer
        item={selectedCertificate}
        onClose={closeCertificate}
        t={t}
        isMarathi={isMarathi}
        reduceMotion={reduceMotion}
      />

    </section>
  );
}
