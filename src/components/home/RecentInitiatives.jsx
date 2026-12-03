
import React from "react";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";

/* =========================================
   CONFIGURATION
========================================= */

const INITIATIVE_IMAGE =
  "/Community.png";

const ease = [0.22, 1, 0.36, 1];

/* =========================================
   INITIATIVES DATA
========================================= */

const initiatives = [
  {
    id: "plantation",

    title: "Tree Plantation Drive 2026",
    titleMr: "वृक्षारोपण अभियान २०२६",

    date: "10 August 2026 | Saswad, Pune",
    dateMr: "१० ऑगस्ट २०२६ | सासवड, पुणे",

    description:
      "A plantation initiative involving 500 trees to contribute towards environmental conservation and a greener future.",

    descriptionMr:
      "पर्यावरण संवर्धन आणि हरित भविष्यासाठी ५०० झाडांचे वृक्षारोपण करण्यात आले.",
  },

  {
    id: "blood-donation",

    title: "Blood Donation Camp",
    titleMr: "रक्तदान शिबिर",

    date: "15 August 2026 | Independence Day Initiative",

    dateMr:
      "१५ ऑगस्ट २०२६ | स्वातंत्र्यदिनानिमित्त उपक्रम",

    description:
      "Encouraging voluntary blood donation and bringing people together for a life-saving cause.",

    descriptionMr:
      "स्वेच्छेने रक्तदान करण्यास प्रोत्साहन देत जीवन वाचवण्याच्या सामाजिक कार्यासाठी नागरिकांना एकत्र आणले.",
  },

  {
    id: "education",

    title: "Educational Book Distribution",
    titleMr: "शैक्षणिक पुस्तक वाटप",

    date: "",
    dateMr: "",

    description:
      "Providing MPSC preparation books to underprivileged students and supporting their competitive examination journey.",

    descriptionMr:
      "गरजू विद्यार्थ्यांना एमपीएससी परीक्षेच्या तयारीसाठी पुस्तके उपलब्ध करून देत त्यांच्या स्पर्धा परीक्षेच्या प्रवासाला पाठबळ दिले.",
  },
];

/* =========================================
   RECENT INITIATIVES SECTION
========================================= */

export default function RecentInitiatives() {
  const { t, language } = useLanguage();

  const isMarathi = language === "mr";
  const reduceMotion = useReducedMotion();

  /* =====================================
     SCROLL ANIMATION
  ===================================== */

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
      y: reduceMotion ? 0 : 20,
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

  /* =====================================
     BUTTON LIGHT EFFECT
  ===================================== */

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
      id="recent-initiatives"
      lang={language}
      aria-labelledby="initiatives-heading"
      className="relative isolate w-full overflow-hidden bg-[#F7F5EE]"
    >

      {/* =====================================
          SUBTLE BACKGROUND SPLIT
      ===================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-[35%] bg-[#E9EDE2] lg:block"
      />

      {/* =====================================
          MAIN SECTION CONTAINER
      ===================================== */}

      <div className="mx-auto grid w-full max-w-[1440px] items-stretch gap-8 px-5 py-12 sm:px-8 sm:py-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12 lg:px-12 lg:py-16 xl:gap-16 xl:px-16">

        {/* =====================================
            LEFT CONTENT SECTION
        ===================================== */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.1,
          }}
          className={`flex min-w-0 flex-col justify-center ${
            isMarathi
              ? "font-marathi"
              : "font-inter"
          }`}
        >

          {/* =====================================
              SMALL HEADING
          ===================================== */}

          <motion.div
            variants={itemVariants}
            className="mb-4 flex items-center gap-3"
          >

            <span className="h-[2px] w-7 shrink-0 bg-[#BF9147]" />

            <span
              className={`font-bold text-[#92703B] ${
                isMarathi
                  ? "text-[13px] leading-[1.6] tracking-normal"
                  : "text-[11px] uppercase tracking-[2px]"
              }`}
            >

              {t(
                "Our Work in Action",
                "आमचे प्रत्यक्ष कार्य"
              )}

            </span>

          </motion.div>

          {/* =====================================
              MAIN BOLD HEADING
          ===================================== */}

          <motion.h2
            id="initiatives-heading"
            variants={itemVariants}
            className={`text-[#202B24] ${
              isMarathi
                ? "font-marathi text-[clamp(30px,3.2vw,46px)] font-extrabold leading-[1.45] tracking-normal"
                : "font-poppins text-[clamp(32px,3.6vw,52px)] font-extrabold leading-[1.14] tracking-[-0.03em]"
            }`}
          >

            <span className="block">

              {t(
                "Turning Compassion",
                "माणुसकीच्या भावनेतून"
              )}

            </span>

            <span className="block text-[#345A3B]">

              {t(
                "into Action.",
                "प्रत्यक्ष कृती."
              )}

            </span>

          </motion.h2>

          {/* =====================================
              INITIATIVES LIST
          ===================================== */}

          <div className="mt-5 sm:mt-6">

            {initiatives.map((initiative, index) => (

              <motion.article
                key={initiative.id}
                variants={itemVariants}
                className="group relative flex items-start gap-3 border-b border-[#345A3B]/15 py-4 sm:gap-5 sm:py-5"
              >

                {/* =================================
                    MINIMAL INDEX NUMBER
                ================================= */}

                <span
                  aria-hidden="true"
                  className="mt-0.5 w-8 shrink-0 font-poppins text-[19px] font-semibold leading-none tracking-[-0.5px] text-[#9C814F] transition-colors duration-300 group-hover:text-[#345A3B]"
                >

                  {String(index + 1).padStart(2, "0")}

                </span>

                {/* =================================
                    INITIATIVE INFORMATION
                ================================= */}

                <div className="min-w-0 flex-1">

                  {/* TITLE */}

                  <h3
                    className={`text-[#202B24] transition-colors duration-300 group-hover:text-[#345A3B] ${
                      isMarathi
                        ? "font-marathi text-[20px] font-bold leading-[1.5] tracking-normal sm:text-[22px]"
                        : "font-poppins text-[clamp(19px,1.65vw,23px)] font-bold leading-[1.3] tracking-[-0.02em]"
                    }`}
                  >

                    {t(
                      initiative.title,
                      initiative.titleMr
                    )}

                  </h3>

                  {/* DATE AND LOCATION */}

                  {initiative.date && (

                    <p
                      className={`mt-1.5 text-[12px] font-semibold text-[#82735B] ${
                        isMarathi
                          ? "leading-[1.7] tracking-normal"
                          : "leading-relaxed"
                      }`}
                    >

                      {t(
                        initiative.date,
                        initiative.dateMr
                      )}

                    </p>

                  )}

                  {/* DESCRIPTION */}

                  <p
                    className={`mt-2 text-[14px] text-[#59625A] sm:text-[15px] ${
                      isMarathi
                        ? "leading-[1.85] tracking-normal"
                        : "leading-[1.75]"
                    }`}
                  >

                    {t(
                      initiative.description,
                      initiative.descriptionMr
                    )}

                  </p>

                </div>

                {/* SUBTLE HOVER LINE */}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-[#345A3B]/60 transition-transform duration-500 motion-safe:group-hover:scale-x-100"
                />

              </motion.article>

            ))}

          </div>

          {/* =====================================
              VIEW ALL INITIATIVES BUTTON
          ===================================== */}

          <motion.div
            variants={itemVariants}
            className="mt-6 sm:mt-7"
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
                to="/initiatives"
                onPointerMove={handlePointerMove}
                style={{
                  "--mouse-x": "50%",
                  "--mouse-y": "50%",
                }}
                className={`group relative isolate inline-flex min-h-[48px] items-center justify-center gap-5 overflow-hidden rounded-[4px] bg-[#254C34] px-6 py-3 text-[14px] font-semibold text-white transition-colors duration-300 hover:bg-[#345A3B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#254C34] ${
                  isMarathi
                    ? "leading-[1.7] tracking-normal"
                    : ""
                }`}
              >

                {/* CURSOR LIGHT */}

                <span
                  aria-hidden="true"
                  style={{
                    background:
                      "radial-gradient(100px circle at var(--mouse-x) var(--mouse-y), rgba(255,255,255,0.25), transparent 85%)",
                  }}
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                {/* SOFT SHINE */}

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
                    className="pointer-events-none absolute inset-y-0 left-0 w-[40%] skew-x-[-25deg] bg-linear-to-r from-transparent via-white/20 to-transparent"
                  />

                )}

                <span className="relative z-10">

                  {t(
                    "View All Initiatives",
                    "सर्व उपक्रम पहा"
                  )}

                </span>

                <ArrowUpRight
                  size={18}
                  strokeWidth={1.8}
                  className="relative z-10 shrink-0 text-[#E3C68C] transition-transform duration-300 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
                />

              </Link>

            </motion.div>

          </motion.div>

        </motion.div>

        {/* =====================================
            RIGHT SIDE SINGLE IMAGE
        ===================================== */}

        <motion.div
          initial={{
            opacity: reduceMotion ? 1 : 0,
            x: reduceMotion ? 0 : 35,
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
            duration: reduceMotion ? 0 : 0.9,
            ease,
          }}
          className="relative min-w-0"
        >

          {/* MINIMAL OFFSET FRAME */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-3 -top-3 hidden h-[65%] w-[65%] border-r border-t border-[#345A3B]/25 sm:block"
          />

          {/* =====================================
              FOUNDATION PHOTOGRAPH
          ===================================== */}

          <div className="group relative isolate h-[320px] w-full overflow-hidden rounded-[6px] bg-[#D8DED1] sm:h-[420px] lg:h-full lg:min-h-[480px]">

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
                src={INITIATIVE_IMAGE}
                alt={t(
                  "Lokseva Social Foundation tree plantation initiative",
                  "लोकसेवा सोशल फाउंडेशनचा वृक्षारोपण उपक्रम"
                )}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="h-full w-full object-cover object-center transition-transform duration-[1200ms] ease-out motion-safe:group-hover:scale-105"
              />

            </motion.div>

            {/* NATURAL IMAGE DEPTH */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/10 via-transparent to-transparent"
            />

          </div>

          {/* MINIMAL GOLDEN CORNER */}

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
              duration: reduceMotion ? 0 : 0.9,
              delay: reduceMotion ? 0 : 0.4,
              ease,
            }}
            className="absolute -bottom-1 left-0 h-[4px] w-20 origin-left bg-[#BF9147]"
          />

        </motion.div>

      </div>

    </section>
  );
}
