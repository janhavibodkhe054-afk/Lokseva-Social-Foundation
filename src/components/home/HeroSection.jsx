
import React, { useEffect, useState } from "react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import { Pause, Play } from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";

/* =========================================
   HERO BACKGROUND IMAGES
========================================= */

const slides = [
  {
    image:
      "https://www.smilefoundationindia.org/blog/wp-content/uploads/2022/11/Education-in-india-1024x606-1.jpg",
    position: "center",
  },
  {
    image: "/hero2.jpeg",
    position: "center",
  },
  {
    image:
      "https://images.squarespace-cdn.com/content/v1/648ebc8065728852ce1c07ba/1752920079143-KOS83MJ6GFJKL3AONKJB/IMG_1831.JPG",
    position: "center",
  },
];

const SLIDE_DURATION = 6500;

const ease = [0.22, 1, 0.36, 1];

/* =========================================
   HERO SECTION
========================================= */

export default function HeroSection() {
  const { t, language } = useLanguage();

  const isMarathi = language === "mr";
  const reduceMotion = useReducedMotion();

  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const isPaused = paused || reduceMotion;

  /* =========================================
     AUTOMATIC IMAGE SLIDER
  ========================================= */

  useEffect(() => {
    if (isPaused) return;

    const timer = setTimeout(() => {
      setActive(
        (prev) => (prev + 1) % slides.length
      );
    }, SLIDE_DURATION);

    return () => clearTimeout(timer);
  }, [active, isPaused]);

  /* =========================================
     PRELOAD BACKGROUND IMAGES
  ========================================= */

  useEffect(() => {
    slides.forEach((slide) => {
      const img = new Image();
      img.src = slide.image;
    });
  }, []);

  /* =========================================
     CONTENT ANIMATION
  ========================================= */

  const containerVariants = {
    hidden: {},

    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.16,
        delayChildren: reduceMotion ? 0 : 0.15,
      },
    },
  };

  const textVariants = {
    hidden: {
      opacity: reduceMotion ? 1 : 0,
      y: reduceMotion ? 0 : 35,
    },

    visible: {
      opacity: 1,
      y: 0,

      transition: {
        duration: reduceMotion ? 0 : 0.95,
        ease,
      },
    },
  };

  return (
    <section
      id="hero"
      lang={language}
      aria-label={t(
        "Lokseva Social Foundation",
        "लोकसेवा सोशल फाउंडेशन"
      )}
      className="relative isolate flex min-h-[540px] w-full items-end justify-center overflow-hidden bg-[#18251C] text-white sm:min-h-[600px] lg:min-h-[650px] xl:min-h-[700px]"
    >

      {/* =========================================
          FULL WIDTH BACKGROUND IMAGE
      ========================================= */}

      <AnimatePresence
        initial={false}
        mode="wait"
      >

        <motion.div
          key={active}
          initial={{
            opacity: reduceMotion ? 1 : 0,
          }}
          animate={{
            opacity: 1,
          }}
          exit={{
            opacity: 0,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.5,
            ease,
          }}
          className="absolute inset-0 -z-20"
        >

          {/* Cinematic Background Movement */}

          <motion.img
            src={slides[active].image}
            alt=""
            aria-hidden="true"
            draggable={false}
            loading="eager"
            decoding="async"
            initial={{
              scale: 1,
            }}
            animate={{
              scale: isPaused ? 1 : 1.07,
            }}
            transition={{
              duration: reduceMotion ? 0 : 9,
              ease: "linear",
            }}
            style={{
              objectPosition: slides[active].position,
            }}
            className="h-full w-full object-cover"
          />

        </motion.div>

      </AnimatePresence>

      {/* =========================================
          NATURAL DARK OVERLAY
      ========================================= */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-black/40"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-black/45 via-black/5 to-transparent"
      />

      {/* =========================================
          LOWER CENTER CONTENT
      ========================================= */}

      <motion.div
        key={language}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className={`relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center px-6 pb-[95px] pt-28 text-center sm:px-10 sm:pb-[115px] lg:px-16 lg:pb-[135px] xl:pb-[145px] ${
          isMarathi
            ? "font-marathi"
            : "font-poppins"
        }`}
      >

        {/* =========================================
            EXTRA BOLD HERO HEADING
        ========================================= */}

        <h1
  className={`mx-auto w-full max-w-[1200px] ${
    isMarathi
      ? "font-marathi text-[clamp(32px,3.8vw,52px)] font-extrabold leading-[1.45] tracking-normal"
      : "font-poppins text-[clamp(32px,3.6vw,52px)] font-black leading-[1.14] tracking-[-0.03em] uppercase"
  }`}
  style={{
    textShadow: "0 3px 20px rgba(0,0,0,0.2)",
  }}
>
  {/* First Line */}

  <span className="block overflow-hidden py-1.5">
    <motion.span
      variants={textVariants}
      className="block"
    >
      <span className="text-[#F5C518]">
        {t("Serving", "मानवतेची")}
      </span>

      {" "}

      <span className="text-[#65BD55]">
        {t("Humanity", "सेवा")}
      </span>
    </motion.span>
  </span>

  {/* Second Line */}

  <span className="block overflow-hidden py-1.5">
    <motion.span
      variants={textVariants}
      className="block"
    >
      <span className="text-[#B5E58C]">
        {t("Building a Better", "उज्ज्वल भविष्याची")}
      </span>

      {" "}

      <span className="text-[#D946DF]">
        {t("Tomorrow", "निर्मिती")}
      </span>
    </motion.span>
  </span>
</h1>

        {/* =========================================
            SHORT CENTER DESCRIPTION
        ========================================= */}

        <motion.p
          variants={textVariants}
          className={`mx-auto mt-9 max-w-[720px] text-center text-white/95 sm:mt-11 lg:mt-12 ${
            isMarathi
              ? "font-marathi text-[15px] font-normal leading-[1.9] tracking-normal sm:text-[17px]"
              : "font-poppins text-[14px] font-normal leading-[1.65] sm:text-[16px] lg:text-[17px]"
          }`}
          style={{
            textShadow:
              "0 2px 10px rgba(0,0,0,0.35)",
          }}
        >

          {t(
            "Lokseva Social Foundation works alongside communities to promote social welfare, protect the environment and empower lives through education, creating a better future for all.",
            "समाजकल्याण, पर्यावरण संवर्धन आणि शिक्षणाच्या माध्यमातून प्रत्येकाच्या जीवनात सकारात्मक बदल घडवण्यासाठी लोकसेवा सोशल फाउंडेशन कार्यरत आहे."
          )}

        </motion.p>

      </motion.div>

      {/* =========================================
          MINIMAL AUTOPLAY CONTROL
      ========================================= */}

      {!reduceMotion && (
        <motion.button
          type="button"
          onClick={() => setPaused((prev) => !prev)}
          aria-label={
            paused
              ? t(
                  "Play background slideshow",
                  "छायाचित्र मालिका सुरू करा"
                )
              : t(
                  "Pause background slideshow",
                  "छायाचित्र मालिका थांबवा"
                )
          }
          whileTap={{ scale: 0.92 }}
          className="absolute bottom-5 right-5 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/20 text-white/60 backdrop-blur-sm transition-colors duration-300 hover:bg-black/50 hover:text-white sm:bottom-6 sm:right-7"
        >

          {paused ? (
            <Play size={15} />
          ) : (
            <Pause size={15} />
          )}

        </motion.button>
      )}

    </section>
  );
}
