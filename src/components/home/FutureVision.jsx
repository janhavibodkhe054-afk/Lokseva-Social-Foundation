
import React from "react";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import { Link } from "react-router-dom";

import {
  BookOpen,
  Activity,
  Brain,
  UserRound,
  ArrowUpRight,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";

const FUTURE_IMAGE = "https://img.magnific.com/free-photo/daily-lifestyle-caucasian-family-shoot_53876-42827.jpg?semt=ais_hybrid&w=740&q=80";

const ease = [0.22, 1, 0.36, 1];

/* =========================================
   KEY FOCUS AREAS
========================================= */

const focusAreas = [
  {
    title: "Educational Support",
    titleMr: "शैक्षणिक सहाय्य",
    icon: BookOpen,
    color: "#D97706",
  },
  {
    title: "Physical Development",
    titleMr: "शारीरिक विकास",
    icon: Activity,
    color: "#218448",
  },
  {
    title: "Mental & Emotional Well-being",
    titleMr: "मानसिक आणि भावनिक स्वास्थ्य",
    icon: Brain,
    color: "#193A70",
  },
  {
    title: "Personal Development",
    titleMr: "व्यक्तिमत्त्व विकास",
    icon: UserRound,
    color: "#D97706",
  },
];

/* =========================================
   FUTURE VISION SECTION
========================================= */

export default function FutureVision() {
  const { t, language } = useLanguage();

  const isMarathi = language === "mr";
  const reduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},

    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.1,
        delayChildren: reduceMotion ? 0 : 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: reduceMotion ? 1 : 0,
      y: reduceMotion ? 0 : 22,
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

  const handlePointerMove = (event) => {
    if (reduceMotion) return;

    const rect =
      event.currentTarget.getBoundingClientRect();

    event.currentTarget.style.setProperty(
      "--mouse-x",
      `${event.clientX - rect.left}px`
    );

    event.currentTarget.style.setProperty(
      "--mouse-y",
      `${event.clientY - rect.top}px`
    );
  };

  return (
    <section
      id="future-vision"
      lang={language}
      aria-labelledby="future-vision-heading"
      className="relative isolate w-full overflow-hidden bg-white"
    >

      {/* =====================================
          SOFT YELLOW BACKGROUND
      ===================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 -z-10 hidden w-[36%] bg-[#FFF4C9] lg:block"
      />

      {/* =====================================
          MAIN CONTAINER
      ===================================== */}

      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-7 px-5 py-10 sm:px-8 sm:py-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:px-12 lg:py-14 xl:px-16">

        {/* =====================================
            LEFT SIDE IMAGE
        ===================================== */}

        <motion.div
          initial={{
            opacity: reduceMotion ? 1 : 0,
            x: reduceMotion ? 0 : -30,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          viewport={{
            once: true,
            amount: 0.15,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.85,
            ease,
          }}
          className="relative min-w-0 pb-7 lg:pb-5 lg:pr-5"
        >

          {/* YELLOW IMAGE FRAME */}

          <div
            aria-hidden="true"
            className="absolute -left-2 -top-2 h-[100px] w-[100px] rounded-tl-xl border-l-[3px] border-t-[3px] border-[#F6C62D] sm:-left-3 sm:-top-3"
          />

          {/* MAIN IMAGE */}

          <div className="group relative isolate h-[300px] w-full overflow-hidden rounded-xl bg-[#E4E9DE] sm:h-[370px] lg:h-[410px] xl:h-[450px]">

            <motion.div
              initial={
                reduceMotion
                  ? false
                  : {
                      clipPath: "inset(0 100% 0 0)",
                    }
              }
              whileInView={{
                clipPath: "inset(0 0% 0 0)",
              }}
              viewport={{
                once: true,
                amount: 0.1,
              }}
              transition={{
                duration: reduceMotion ? 0 : 1.1,
                ease,
              }}
              className="absolute inset-0"
            >

              <img
                src={FUTURE_IMAGE}
                alt={t(
                  "Students and educational development",
                  "विद्यार्थी आणि शैक्षणिक विकास"
                )}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="h-full w-full object-cover object-center transition-transform duration-[1200ms] ease-out motion-safe:group-hover:scale-105"
              />

            </motion.div>

          </div>

          {/* =====================================
              FLOATING FUTURE GOAL BOX
          ===================================== */}

          <motion.div
            initial={{
              opacity: reduceMotion ? 1 : 0,
              y: reduceMotion ? 0 : 25,
              scale: reduceMotion ? 1 : 0.96,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 0.8,
              delay: reduceMotion ? 0 : 0.45,
              ease,
            }}
            className="absolute bottom-0 right-3 flex items-center gap-4 rounded-lg bg-[#FFD54A] px-5 py-3.5 shadow-[0_8px_25px_rgba(0,0,0,0.1)] sm:right-0 sm:px-6 sm:py-4"
          >

            {/* GOAL NUMBER */}

            <span
              className={`font-extrabold text-[#193A70] ${
                isMarathi
                  ? "font-marathi text-[38px] leading-[1.3] tracking-normal"
                  : "font-poppins text-[46px] leading-none tracking-[-0.05em]"
              }`}
            >
              {t("100", "१००")}
            </span>

            {/* SEPARATOR */}

            <span className="h-10 w-px bg-[#193A70]/20" />

            {/* GOAL LABEL */}

            <div
              className={
                isMarathi
                  ? "font-marathi"
                  : "font-inter"
              }
            >

              <p className="text-[16px] font-extrabold text-[#193A70]">
                {t("Students", "विद्यार्थी")}
              </p>

              <p className="mt-0.5 text-[11px] font-semibold text-[#193A70]/80">
                {t(
                  "Our Future Goal",
                  "आमचे भावी उद्दिष्ट"
                )}
              </p>

            </div>

          </motion.div>

        </motion.div>

        {/* =====================================
            RIGHT SIDE CONTENT
        ===================================== */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.1,
          }}
          className={`min-w-0 ${
            isMarathi
              ? "font-marathi"
              : "font-inter"
          }`}
        >

          {/* SMALL HEADING */}

          <motion.div
            variants={itemVariants}
            className="mb-3 flex items-center gap-3"
          >

            <span className="h-[3px] w-7 shrink-0 bg-[#F59E0B]" />

            <span
              className={`font-extrabold text-[#C5680C] ${
                isMarathi
                  ? "text-[13px] leading-[1.7] tracking-normal"
                  : "text-[11px] uppercase tracking-[2px]"
              }`}
            >
              {t(
                "Looking Ahead",
                "भविष्याच्या दिशेने"
              )}
            </span>

          </motion.div>

          {/* =====================================
              MAIN HEADING
          ===================================== */}

          <motion.h2
            id="future-vision-heading"
            variants={itemVariants}
            className={`${
              isMarathi
                ? "font-marathi text-[clamp(30px,3.2vw,46px)] font-extrabold leading-[1.45] tracking-normal"
                : "font-poppins text-[clamp(32px,3.6vw,52px)] font-extrabold leading-[1.14] tracking-[-0.03em]"
            }`}
          >

            <span className="block text-[#193A70]">
              {t(
                "100 Students.",
                "१०० विद्यार्थी."
              )}
            </span>

            <span className="mt-1 block text-[#218448]">
              {t(
                "Countless Possibilities.",
                "असंख्य संधी."
              )}
            </span>

          </motion.h2>

          {/* =====================================
              PROJECT DESCRIPTION
          ===================================== */}

          <motion.p
            variants={itemVariants}
            className={`mt-5 text-[15px] font-medium text-[#414B43] sm:text-[16px] ${
              isMarathi
                ? "leading-[1.9] tracking-normal"
                : "leading-[1.8]"
            }`}
          >
            {t(
              "Our next major goal is to support 100 underprivileged students through a dedicated educational and holistic development initiative.",

              "विशेष शैक्षणिक आणि सर्वांगीण विकास उपक्रमाच्या माध्यमातून १०० गरजू विद्यार्थ्यांना सहाय्य करणे हे आमचे पुढील प्रमुख उद्दिष्ट आहे."
            )}
          </motion.p>

          <motion.p
            variants={itemVariants}
            className={`mt-3 text-[14px] text-[#68736B] sm:text-[15px] ${
              isMarathi
                ? "leading-[1.9] tracking-normal"
                : "leading-[1.8]"
            }`}
          >
            {t(
              "We aim to provide educational assistance while encouraging their physical well-being, emotional development and personal growth, helping them build a stronger foundation for the future.",

              "शैक्षणिक सहाय्यासोबत विद्यार्थ्यांच्या शारीरिक स्वास्थ्याला, भावनिक विकासाला आणि व्यक्तिमत्त्व विकासाला प्रोत्साहन देऊन त्यांच्या उज्ज्वल भविष्यासाठी भक्कम पाया निर्माण करण्याचा आमचा संकल्प आहे."
            )}
          </motion.p>

          {/* =====================================
              KEY FOCUS AREAS
          ===================================== */}

          <motion.div
            variants={itemVariants}
            className="mt-5 border-t border-[#193A70]/10 pt-4"
          >

            <div className="grid grid-cols-1 gap-x-5 gap-y-4 sm:grid-cols-2">

              {focusAreas.map((area) => {
                const Icon = area.icon;

                return (
                  <motion.div
                    key={area.title}
                    whileHover={
                      reduceMotion ? {} : { x: 4 }
                    }
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 22,
                    }}
                    className="group flex min-w-0 items-center gap-3"
                  >

                    <Icon
                      size={25}
                      strokeWidth={1.8}
                      aria-hidden="true"
                      style={{
                        color: area.color,
                      }}
                      className="shrink-0 transition-transform duration-500 motion-safe:group-hover:scale-110"
                    />

                    <span
                      className={`text-[13px] font-bold text-[#24382C] sm:text-[14px] ${
                        isMarathi
                          ? "leading-[1.7] tracking-normal"
                          : "leading-[1.5]"
                      }`}
                    >
                      {t(
                        area.title,
                        area.titleMr
                      )}
                    </span>

                  </motion.div>
                );
              })}

            </div>

          </motion.div>

          {/* =====================================
              EXPLORE FUTURE PROJECT BUTTON
          ===================================== */}

          <motion.div
            variants={itemVariants}
            className="mt-6"
          >

            <motion.div
              whileHover={
                reduceMotion ? {} : { y: -3 }
              }
              whileTap={
                reduceMotion ? {} : { scale: 0.97 }
              }
              className="inline-block"
            >

              <Link
                to="/future-projects"
                onPointerMove={handlePointerMove}
                style={{
                  "--mouse-x": "50%",
                  "--mouse-y": "50%",
                }}
                className="group relative isolate inline-flex min-h-[48px] items-center justify-center gap-4 overflow-hidden rounded-md bg-[#07552B] px-6 py-3 text-[14px] font-bold text-white transition-all duration-300 hover:bg-[#19723E] hover:shadow-[0_5px_20px_rgba(7,85,43,0.2)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#07552B]"
              >

                {/* CURSOR LIGHT */}

                <span
                  aria-hidden="true"
                  style={{
                    background:
                      "radial-gradient(100px circle at var(--mouse-x) var(--mouse-y), rgba(255,255,255,0.3), transparent 85%)",
                  }}
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                {/* SHINE ANIMATION */}

                {!reduceMotion && (
                  <motion.span
                    aria-hidden="true"
                    initial={{ x: "-200%" }}
                    animate={{ x: "450%" }}
                    transition={{
                      duration: 1.4,
                      repeat: Infinity,
                      repeatDelay: 6,
                      ease: "easeInOut",
                    }}
                    className="pointer-events-none absolute inset-y-0 left-0 w-[40%] skew-x-[-25deg] bg-linear-to-r from-transparent via-white/25 to-transparent"
                  />
                )}

                <span className="relative z-10">

                  {t(
                    "Explore Our Future Project",
                    "आमचा भावी प्रकल्प जाणून घ्या"
                  )}

                </span>

                <ArrowUpRight
                  size={18}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="relative z-10 shrink-0 text-[#FFD54A] transition-transform duration-300 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
                />

              </Link>

            </motion.div>

          </motion.div>

        </motion.div>

      </div>

    </section>
  );
}
