
import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import {
  Languages,
  ChevronLeft,
  Check,
  Globe2,
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";

const languages = [
  {
    code: "en",
    name: "English",
    short: "EN",
  },
  {
    code: "mr",
    name: "मराठी",
    short: "म",
  },
];

export default function LanguageSwitcher() {
  const [open, setOpen] = useState(false);

  const { language, changeLanguage, t } = useLanguage();

  const reduceMotion = useReducedMotion();
  const switcherRef = useRef(null);
  const buttonRef = useRef(null);

  const duration = reduceMotion ? 0 : 0.35;

  /* ================= OUTSIDE CLICK ================= */

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        switcherRef.current &&
        !switcherRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [open]);

  /* ================= LANGUAGE CHANGE ================= */

  const handleLanguageChange = (code) => {
    changeLanguage(code);
    setOpen(false);
    buttonRef.current?.focus();
  };

  return (
    <div
      ref={switcherRef}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") {
          setOpen(true);
        }
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") {
          setOpen(false);
        }
      }}
      onBlur={(event) => {
        if (
          !event.currentTarget.contains(
            event.relatedTarget
          )
        ) {
          setOpen(false);
        }
      }}
      className="fixed right-0 top-[45%] z-[60] flex -translate-y-1/2 items-center"
    >

      {/* ======================================
          LANGUAGE SELECTION PANEL
      ====================================== */}

      <AnimatePresence>

        {open && (
          <motion.div
            id="language-options"
            initial={{
              opacity: 0,
              x: reduceMotion ? 0 : 20,
              scale: reduceMotion ? 1 : 0.95,
            }}
            animate={{
              opacity: 1,
              x: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              x: reduceMotion ? 0 : 20,
              scale: reduceMotion ? 1 : 0.95,
            }}
            transition={{
              duration,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute right-full top-1/2 w-[185px] max-w-[calc(100vw-65px)] -translate-y-1/2 pr-2 sm:w-[210px]"
          >

            <div className="relative overflow-hidden rounded-xl border border-[#07377B]/10 bg-white p-2.5 shadow-[0_10px_40px_rgba(7,55,123,0.18)]">

              {/* Top Branding Strip */}

              <div className="absolute inset-x-0 top-0 flex h-[3px]">

                <div className="flex-1 bg-[#F59E0B]" />

                <div className="flex-1 bg-[#07377B]" />

                <div className="flex-1 bg-[#07552B]" />

              </div>

              {/* Panel Heading */}

              <div className="flex items-center gap-2 px-2 pb-3 pt-3">

                <Globe2
                  size={16}
                  strokeWidth={1.8}
                  className="text-[#07377B]"
                />

                <span className="text-[10px] font-bold uppercase tracking-[1.4px] text-[#07377B]">
                  {t("Select Language", "भाषा निवडा")}
                </span>

              </div>

              <div className="mb-2 h-px bg-[#07377B]/10" />

              {/* Language Options */}

              <div className="flex flex-col gap-1.5">

                {languages.map((item, index) => {
                  const active =
                    language === item.code;

                  return (
                    <motion.button
                      key={item.code}
                      type="button"
                      lang={item.code}
                      aria-pressed={active}
                      initial={{
                        opacity: 0,
                        x: reduceMotion ? 0 : 10,
                      }}
                      animate={{
                        opacity: 1,
                        x: 0,
                      }}
                      transition={{
                        duration,
                        delay: reduceMotion
                          ? 0
                          : index * 0.07,
                      }}
                      whileTap={
                        reduceMotion
                          ? {}
                          : { scale: 0.96 }
                      }
                      onClick={() =>
                        handleLanguageChange(item.code)
                      }
                      className={`group relative flex w-full items-center gap-2.5 overflow-hidden rounded-lg px-2.5 py-3 text-left transition-all duration-300 ${
                        active
                          ? "bg-[#07552B]/[0.08]"
                          : "bg-[#F5F7FA] hover:bg-[#07377B]/[0.08]"
                      }`}
                    >

                      {/* Active Side Indicator */}

                      {active && (
                        <motion.span
                          layoutId="active-language-line"
                          className="absolute bottom-2 left-0 top-2 w-[3px] rounded-full bg-[#F59E0B]"
                        />
                      )}

                      {/* Language Icon Box */}

                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[13px] font-bold transition-all duration-300 ${
                          active
                            ? "bg-[#07552B] text-white shadow-sm"
                            : "bg-[#07377B]/10 text-[#07377B] group-hover:bg-[#07377B] group-hover:text-white"
                        }`}
                      >
                        {item.short}
                      </span>

                      {/* Language Name */}

                      <span
                        className={`flex-1 text-[14px] font-semibold ${
                          item.code === "mr"
                            ? "font-marathi"
                            : "font-inter"
                        } ${
                          active
                            ? "text-[#07552B]"
                            : "text-[#07377B]"
                        }`}
                      >
                        {item.name}
                      </span>

                      {/* Selected Checkmark */}

                      {active && (
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{
                            type: "spring",
                            stiffness: 350,
                            damping: 20,
                          }}
                          className="text-[#07552B]"
                        >
                          <Check
                            size={17}
                            strokeWidth={2.5}
                          />
                        </motion.span>
                      )}

                    </motion.button>
                  );
                })}

              </div>

            </div>

          </motion.div>
        )}

      </AnimatePresence>

      {/* ======================================
          FLOATING SWITCHER BUTTON
      ====================================== */}

      <motion.button
        ref={buttonRef}
        type="button"
        aria-label={t(
          "Change website language",
          "वेबसाइटची भाषा बदला"
        )}
        aria-expanded={open}
        aria-controls={open ? "language-options" : undefined}
        onClick={() => {
          setOpen((prev) => !prev);
        }}
        whileTap={
          reduceMotion
            ? {}
            : { scale: 0.94 }
        }
        className="group relative isolate flex w-[42px] flex-col items-center gap-2 overflow-hidden rounded-l-xl border border-white/15 bg-[#07377B] px-2 py-3 text-white shadow-[0_5px_25px_rgba(7,55,123,0.25)] transition-all duration-500 hover:bg-[#07552B] sm:w-[48px] sm:py-4"
      >

        {/* Saffron Branding Strip */}

        <span className="absolute inset-x-0 top-0 h-[3px] bg-[#F59E0B]" />

        {/* Green Branding Strip */}

        <span className="absolute inset-x-0 bottom-0 h-[3px] bg-[#07552B]" />

        {/* Automatic Shine Animation */}

        {!reduceMotion && (
          <motion.span
            aria-hidden="true"
            initial={{
              y: "-180%",
            }}
            animate={{
              y: "400%",
            }}
            transition={{
              duration: 1.3,
              repeat: Infinity,
              repeatDelay: 4,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute inset-x-0 top-0 h-[35%] -skew-y-12 bg-linear-to-b from-transparent via-white/35 to-transparent"
          />
        )}

        {/* Interactive Hover Shine */}

        <span className="pointer-events-none absolute inset-x-0 -top-full h-[50%] -skew-y-12 bg-white/20 transition-all duration-700 group-hover:top-[150%]" />

        {/* Animated Arrow */}

        <motion.span
          animate={{
            rotate: open ? 180 : 0,
          }}
          transition={{
            duration,
          }}
          className="relative z-10 text-[#FBBF24]"
        >
          <ChevronLeft
            size={18}
            strokeWidth={2.4}
          />
        </motion.span>

        {/* Language Icon */}

        <motion.span
          whileHover={
            reduceMotion
              ? {}
              : { scale: 1.15, rotate: -8 }
          }
          transition={{
            type: "spring",
            stiffness: 300,
          }}
          className="relative z-10"
        >
          <Languages
            size={23}
            strokeWidth={1.7}
          />
        </motion.span>

        {/* Divider */}

        <span className="relative z-10 h-px w-5 bg-white/30" />

        {/* Current Language */}

        <AnimatePresence
          mode="wait"
          initial={false}
        >

          <motion.span
            key={language}
            initial={{
              opacity: 0,
              y: reduceMotion ? 0 : 6,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: reduceMotion ? 0 : -6,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.2,
            }}
            className="relative z-10 font-marathi text-[10px] font-bold tracking-wide sm:text-[11px]"
          >
            {language === "en"
              ? "EN"
              : "मराठी"}
          </motion.span>

        </AnimatePresence>

        {/* Small Saffron Indicator */}

        <motion.span
          animate={
            reduceMotion
              ? {}
              : {
                  opacity: [1, 0.5, 1],
                }
          }
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="relative z-10 h-[5px] w-[5px] rounded-full bg-[#F59E0B]"
        />

      </motion.button>

    </div>
  );
}
