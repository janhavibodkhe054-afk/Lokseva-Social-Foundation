
import React from "react";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import { Link } from "react-router-dom";

import {
  Home,
  ChevronRight,
  Sparkles,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";

const HERO_IMAGE = "https://karnavatiuniversity.edu.in/wp-content/uploads/2025/08/Tree-Plantation-4.webp";

const ease = [0.22, 1, 0.36, 1];

/* =========================================
   MOVING SOCIAL VALUES
========================================= */

const socialValues = [
  {
    title: "Compassion",
    titleMr: "माणुसकी",
    color: "#FFD54A",
  },
  {
    title: "Education",
    titleMr: "शिक्षण",
    color: "#FFAA4D",
  },
  {
    title: "Social Welfare",
    titleMr: "समाजकल्याण",
    color: "#9BD982",
  },
  {
    title: "Environment",
    titleMr: "पर्यावरण संवर्धन",
    color: "#FFD54A",
  },
  {
    title: "Community",
    titleMr: "लोकसहभाग",
    color: "#FFAA4D",
  },
  {
    title: "Empowerment",
    titleMr: "सक्षमीकरण",
    color: "#9BD982",
  },
];

/* =========================================
   MOVING VALUES STRIP
========================================= */

function MovingValuesStrip({
  t,
  isMarathi,
  reduceMotion,
}) {
  const [isPaused, setIsPaused] =
    React.useState(false);

  return (
    <div
      aria-hidden="true"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full overflow-hidden bg-[#193A70] py-3.5 sm:py-4"
    >

      {/* MARQUEE ANIMATION */}

      <style>
        {`
          @keyframes loksevaMarquee {
            from {
              transform: translateX(0);
            }
            to {
              transform: translateX(-50%);
            }
          }
        `}
      </style>

      <div
        style={{
          animation: reduceMotion
            ? "none"
            : "loksevaMarquee 32s linear infinite",

          animationPlayState:
            isPaused ? "paused" : "running",
        }}
        className="flex w-max items-center"
      >

        {[0, 1].map((copy) => (

          <div
            key={copy}
            className="flex shrink-0 items-center"
          >

            {socialValues.map((item, index) => (

              <div
                key={`${copy}-${index}`}
                className="flex shrink-0 items-center gap-6 px-5 sm:gap-9 sm:px-7"
              >

                <span
                  className={`whitespace-nowrap font-bold text-white ${
                    isMarathi
                      ? "font-marathi text-[16px] leading-[1.7] tracking-normal sm:text-[19px]"
                      : "font-poppins text-[16px] tracking-[-0.01em] sm:text-[20px]"
                  }`}
                >

                  {t(
                    item.title,
                    item.titleMr
                  )}

                </span>

                <Sparkles
                  size={19}
                  strokeWidth={1.8}
                  style={{
                    color: item.color,
                  }}
                  className="shrink-0"
                />

              </div>

            ))}

          </div>

        ))}

      </div>

      {/* FADE AT LEFT EDGE */}

      <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-linear-to-r from-[#193A70] to-transparent sm:w-16" />

      {/* FADE AT RIGHT EDGE */}

      <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-linear-to-l from-[#193A70] to-transparent sm:w-16" />

    </div>
  );
}

/* =========================================
   MAIN ABOUT HERO
========================================= */

export default function AboutHero() {
  const { t, language } = useLanguage();

  const isMarathi = language === "mr";
  const reduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},

    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.14,
        delayChildren: reduceMotion ? 0 : 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: reduceMotion ? 1 : 0,
      y: reduceMotion ? 0 : 25,
    },

    visible: {
      opacity: 1,
      y: 0,

      transition: {
        duration: reduceMotion ? 0 : 0.85,
        ease,
      },
    },
  };

  return (
    <section
      id="about-hero"
      lang={language}
      aria-labelledby="about-hero-heading"
      className={`relative isolate w-full overflow-hidden bg-[#F8FAF5] ${
        isMarathi
          ? "font-marathi"
          : "font-inter"
      }`}
    >

      {/* =====================================
          SPLIT BACKGROUND
      ===================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-[38%] bg-[#E5EFDE] lg:block"
      />

      {/* =====================================
          MAIN HERO CONTAINER
      ===================================== */}

      <div className="relative mx-auto grid w-full max-w-[1440px] items-center gap-7 px-5 py-8 sm:px-8 sm:py-10 lg:grid-cols-[1fr_1fr] lg:gap-12 lg:px-12 lg:py-11 xl:gap-16 xl:px-16">

        {/* =====================================
            LEFT SIDE CONTENT
        ===================================== */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 min-w-0"
        >

          {/* BREADCRUMB */}

          <motion.nav
            variants={itemVariants}
            aria-label={t(
              "Breadcrumb",
              "पृष्ठ मार्गदर्शक"
            )}
            className="mb-6 sm:mb-8"
          >

            <ol className="flex flex-wrap items-center gap-2.5 text-[12px] font-semibold sm:text-[13px]">

              <li>

                <Link
                  to="/"
                  className="group inline-flex items-center gap-2 text-[#68736C] transition-colors duration-300 hover:text-[#218448] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#218448]"
                >

                  <Home
                    size={15}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className="transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5"
                  />

                  {t(
                    "Home",
                    "मुख्यपृष्ठ"
                  )}

                </Link>

              </li>

              <li aria-hidden="true">

                <ChevronRight
                  size={14}
                  strokeWidth={1.8}
                  className="text-[#A1AEA2]"
                />

              </li>

              <li
                aria-current="page"
                className="font-bold text-[#218448]"
              >

                {t(
                  "About Us",
                  "आमच्याविषयी"
                )}

              </li>

            </ol>

          </motion.nav>

          {/* =====================================
              ANIMATED ORANGE ACCENT
          ===================================== */}

          <motion.div
            variants={itemVariants}
            aria-hidden="true"
            className="mb-5 flex items-center gap-1.5"
          >

            <motion.span
              initial={{
                scaleX: reduceMotion ? 1 : 0,
              }}
              animate={{
                scaleX: 1,
              }}
              transition={{
                duration: reduceMotion ? 0 : 1,
                ease,
              }}
              className="h-[4px] w-9 origin-left rounded-full bg-[#F59E0B]"
            />

            <motion.span
              initial={{
                scale: reduceMotion ? 1 : 0,
              }}
              animate={{
                scale: 1,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.5,
                delay: reduceMotion ? 0 : 0.5,
              }}
              className="h-[6px] w-[6px] rounded-full bg-[#F59E0B]"
            />

          </motion.div>

          {/* =====================================
              HOME PAGE TYPOGRAPHY
          ===================================== */}

          <h1
            id="about-hero-heading"
            className={`${
              isMarathi
                ? "font-marathi text-[clamp(30px,3.2vw,46px)] font-extrabold leading-[1.45] tracking-normal"
                : "font-poppins text-[clamp(32px,3.6vw,52px)] font-extrabold leading-[1.14] tracking-[-0.03em]"
            }`}
          >

            {/* FIRST LINE REVEAL */}

            <span className="block overflow-hidden py-1">

              <motion.span
                initial={{
                  opacity: reduceMotion ? 1 : 0,
                  y: reduceMotion ? 0 : "110%",
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 1,
                  delay: reduceMotion ? 0 : 0.15,
                  ease,
                }}
                className="block text-[#193A70]"
              >

                {t(
                  "About Lokseva",
                  "लोकसेवा सोशल"
                )}

              </motion.span>

            </span>

            {/* SECOND LINE ANIMATED SHADING */}

            <span className="block overflow-hidden py-1">

              <motion.span
                initial={{
                  opacity: reduceMotion ? 1 : 0,
                  y: reduceMotion ? 0 : "110%",
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 1.05,
                  delay: reduceMotion ? 0 : 0.28,
                  ease,
                }}
                className="block text-[#218448]"
              >

                <motion.span
                  initial={{
                    backgroundPosition: "0% 50%",
                  }}
                  animate={{
                    backgroundPosition: reduceMotion
                      ? "50% 50%"
                      : [
                          "0% 50%",
                          "100% 50%",
                          "0% 50%",
                        ],
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 7,
                    repeat: reduceMotion ? 0 : Infinity,
                    ease: "easeInOut",
                  }}
                  style={{
                    backgroundImage:
                      "linear-gradient(110deg, #07552B, #218448, #4D9E36, #07552B)",

                    backgroundSize: "230% 100%",

                    backgroundClip: "text",

                    WebkitBackgroundClip: "text",

                    WebkitTextFillColor:
                      "transparent",
                  }}
                  className="inline-block pb-1"
                >

                  {t(
                    "Social Foundation",
                    "फाउंडेशनविषयी"
                  )}

                </motion.span>

              </motion.span>

            </span>

          </h1>

          {/* =====================================
              SUBHEADING
          ===================================== */}

          <motion.p
            variants={itemVariants}
            className={`mt-5 max-w-[570px] text-[15px] font-medium text-[#59645C] sm:text-[17px] ${
              isMarathi
                ? "leading-[1.9] tracking-normal"
                : "leading-[1.8]"
            }`}
          >

            {t(
              "United by Compassion. Committed to Society.",

              "माणुसकीच्या भावनेने एकत्र. समाजसेवेसाठी कटिबद्ध."
            )}

          </motion.p>

        </motion.div>

        {/* =====================================
            RIGHT SIDE PHOTO
        ===================================== */}

        <motion.div
          initial={{
            opacity: reduceMotion ? 1 : 0,
            x: reduceMotion ? 0 : 35,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: reduceMotion ? 0 : 1,
            ease,
          }}
          className="relative min-w-0 pb-5 pr-3 sm:pb-6 sm:pr-5"
        >

          {/* OUTLINE FRAME */}

          <motion.div
            initial={{
              opacity: 0,
              scale: reduceMotion ? 1 : 0.95,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: reduceMotion ? 0 : 1.2,
              delay: reduceMotion ? 0 : 0.3,
              ease,
            }}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-0 top-4 w-[85%] rounded-md border-2 border-[#218448]/25"
          />

          {/* =====================================
              MAIN IMAGE CONTAINER
          ===================================== */}

          <div className="group relative isolate h-[260px] overflow-hidden rounded-md bg-[#D8E5D1] sm:h-[320px] lg:h-[350px] xl:h-[380px]">

            {/* IMAGE REVEAL */}

            <motion.div
              initial={
                reduceMotion
                  ? false
                  : {
                      clipPath:
                        "inset(0 100% 0 0)",
                    }
              }
              animate={{
                clipPath:
                  "inset(0 0% 0 0)",
              }}
              transition={{
                duration: reduceMotion ? 0 : 1.3,
                ease,
              }}
              className="absolute inset-0"
            >

              <motion.img
                src={HERO_IMAGE}
                alt={t(
                  "Lokseva Social Foundation community activities",

                  "लोकसेवा सोशल फाउंडेशनचे सामाजिक उपक्रम"
                )}
                fetchPriority="high"
                decoding="async"
                draggable={false}
                initial={{
                  scale: reduceMotion ? 1 : 1.08,
                }}
                animate={{
                  scale: 1,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 2,
                  ease,
                }}
                className="h-full w-full object-cover object-center"
              />

            </motion.div>

            {/* MOVING LIGHT SWEEP */}

            {!reduceMotion && (

              <motion.div
                aria-hidden="true"
                initial={{
                  x: "-180%",
                }}
                animate={{
                  x: "500%",
                }}
                transition={{
                  duration: 1.8,
                  delay: 1.3,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute inset-y-0 left-0 w-[35%] skew-x-[-25deg] bg-linear-to-r from-transparent via-white/15 to-transparent"
              />

            )}

          </div>

          {/* =====================================
              FLOATING ESTABLISHMENT CARD
          ===================================== */}

          <motion.div
            initial={{
              opacity: reduceMotion ? 1 : 0,
              y: reduceMotion ? 0 : 25,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.9,
              delay: reduceMotion ? 0 : 0.65,
              ease,
            }}
            className="absolute bottom-0 right-0 z-20"
          >

            <motion.div
              animate={
                reduceMotion
                  ? {}
                  : {
                      y: [0, -6, 0],
                    }
              }
              transition={{
                duration: 4,
                repeat: reduceMotion ? 0 : Infinity,
                ease: "easeInOut",
              }}
              className="relative overflow-hidden rounded-md border-l-[4px] border-[#F59E0B] bg-white px-5 py-3.5 shadow-[0_8px_30px_rgba(7,85,43,0.12)] sm:px-7 sm:py-4"
            >

              {/* ESTABLISHMENT YEAR */}

              <motion.p
                initial={{
                  backgroundPosition: "0% 50%",
                }}
                animate={{
                  backgroundPosition: reduceMotion
                    ? "50% 50%"
                    : [
                        "0% 50%",
                        "100% 50%",
                        "0% 50%",
                      ],
                }}
                transition={{
                  duration: reduceMotion ? 0 : 5,
                  repeat: reduceMotion
                    ? 0
                    : Infinity,
                  ease: "easeInOut",
                }}
                style={{
                  backgroundImage:
                    "linear-gradient(110deg, #07552B, #53A845, #07552B)",

                  backgroundSize: "220% 100%",

                  backgroundClip: "text",

                  WebkitBackgroundClip: "text",

                  WebkitTextFillColor:
                    "transparent",
                }}
                className={`font-extrabold tabular-nums ${
                  isMarathi
                    ? "font-marathi text-[34px] leading-[1.35] tracking-normal sm:text-[40px]"
                    : "font-poppins text-[36px] leading-[1.1] tracking-[-0.04em] sm:text-[44px]"
                }`}
              >

                {t("2026", "२०२६")}

              </motion.p>

              <p className="mt-1 text-[12px] font-bold text-[#193A70] sm:text-[13px]">

                {t(
                  "Established",
                  "स्थापना वर्ष"
                )}

              </p>

            </motion.div>

          </motion.div>

        </motion.div>

      </div>

      {/* =====================================
          CONTINUOUSLY MOVING VALUES STRIP
      ===================================== */}

      <MovingValuesStrip
        t={t}
        isMarathi={isMarathi}
        reduceMotion={reduceMotion}
      />

    </section>
  );
}
