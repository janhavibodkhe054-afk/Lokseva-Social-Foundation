
import React from "react";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import {
  GraduationCap,
  HeartPulse,
  Sprout,
  HeartHandshake,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";

const ease = [0.22, 1, 0.36, 1];

const LOGO = "/logo.jpeg";

/* =========================================
   FOUNDATION FOCUS AREAS
========================================= */

const focusAreas = [
  {
    id: "education",
    title: "Education",
    titleMr: "शिक्षण",
    icon: GraduationCap,

    x: 50,
    y: 12,

    color: "#A67900",
    background: "#FFF1BE",
    border: "#EACD78",

    line: {
      x: 250,
      y: 60,
    },
  },

  {
    id: "health",
    title: "Health & Well-being",
    titleMr: "आरोग्य आणि कल्याण",
    icon: HeartPulse,

    x: 88,
    y: 50,

    color: "#C5680C",
    background: "#FFE4CE",
    border: "#F0C19C",

    line: {
      x: 440,
      y: 250,
    },
  },

  {
    id: "environment",
    title: "Environment",
    titleMr: "पर्यावरण संवर्धन",
    icon: Sprout,

    x: 50,
    y: 88,

    color: "#218448",
    background: "#DDEED6",
    border: "#A8CFA1",

    line: {
      x: 250,
      y: 440,
    },
  },

  {
    id: "social",
    title: "Social Welfare",
    titleMr: "समाजकल्याण",
    icon: HeartHandshake,

    x: 12,
    y: 50,

    color: "#193A70",
    background: "#DEE8F8",
    border: "#B3C9EB",

    line: {
      x: 60,
      y: 250,
    },
  },
];

/* =========================================
   OUR STORY CONTENT
========================================= */

const storyContent = [
  {
    id: 1,

    english:
      "Lokseva Social Foundation was established on 30 July 2026 in Pune, Maharashtra, with a commitment to serving society and encouraging meaningful social development.",

    marathi:
      "समाजसेवा आणि अर्थपूर्ण सामाजिक विकासाला प्रोत्साहन देण्याच्या उद्देशाने ३० जुलै २०२६ रोजी पुणे, महाराष्ट्र येथे लोकसेवा सोशल फाउंडेशनची स्थापना करण्यात आली.",
  },

  {
    id: 2,

    english:
      "Guided by the principle of “सर्वजनहिताय, सर्वजनसुखाय”, the foundation believes that collective efforts can create positive change in people's lives.",

    marathi:
      "‘सर्वजनहिताय, सर्वजनसुखाय’ या तत्त्वाने प्रेरित होऊन सामूहिक प्रयत्नांच्या माध्यमातून लोकांच्या जीवनात सकारात्मक बदल घडवता येतो, असा संस्थेचा विश्वास आहे.",
  },

  {
    id: 3,

    english:
      "Our initiatives focus on education, community health, environmental conservation and social welfare. By bringing individuals and communities together, we aim to build a society where everyone has an opportunity to grow and thrive.",

    marathi:
      "शिक्षण, सामुदायिक आरोग्य, पर्यावरण संवर्धन आणि समाजकल्याण ही आमच्या उपक्रमांची प्रमुख कार्यक्षेत्रे आहेत. व्यक्ती आणि समाजाला एकत्र आणून प्रत्येकाला प्रगतीची आणि विकासाची संधी मिळेल, असा समाज घडवण्याचे आमचे उद्दिष्ट आहे.",
  },

  {
    id: 4,

    english:
      "Our journey has begun with practical initiatives, including blood donation, tree plantation and educational book distribution, laying the foundation for greater social contributions in the years ahead.",

    marathi:
      "रक्तदान, वृक्षारोपण आणि शैक्षणिक पुस्तक वाटप यांसारख्या प्रत्यक्ष सामाजिक उपक्रमांमधून आमच्या वाटचालीची सुरुवात झाली आहे. हे उपक्रम आगामी वर्षांतील अधिक व्यापक सामाजिक योगदानाचा भक्कम पाया ठरत आहेत.",
  },
];

/* =========================================
   INDIVIDUAL DIAGRAM NODE
========================================= */

function FocusNode({
  item,
  index,
  t,
  isMarathi,
  reduceMotion,
}) {
  const Icon = item.icon;

  return (
    <div
      style={{
        left: `${item.x}%`,
        top: `${item.y}%`,
      }}
      className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
    >

      <motion.div
        initial={{
          opacity: reduceMotion ? 1 : 0,
          scale: reduceMotion ? 1 : 0.65,
        }}
        whileInView={{
          opacity: 1,
          scale: 1,
        }}
        viewport={{ once: true }}
        transition={{
          duration: reduceMotion ? 0 : 0.75,
          delay: reduceMotion
            ? 0
            : 0.35 + index * 0.12,
          ease,
        }}
        whileHover={
          reduceMotion
            ? {}
            : { scale: 1.07 }
        }
        style={{
          color: item.color,
          backgroundColor: item.background,
          borderColor: item.border,
        }}
        className="relative flex h-[76px] w-[76px] flex-col items-center justify-center gap-1.5 rounded-full border bg-white text-center shadow-[0_4px_18px_rgba(0,0,0,0.04)] sm:h-[100px] sm:w-[100px] sm:gap-2 lg:h-[110px] lg:w-[110px] xl:h-[120px] xl:w-[120px]"
      >

        <Icon
          size={32}
          strokeWidth={1.65}
          aria-hidden="true"
          className="h-6 w-6 sm:h-8 sm:w-8 lg:h-9 lg:w-9"
        />

        <span
          className={`max-w-[90%] font-bold ${
            isMarathi
              ? "font-marathi text-[9px] leading-[1.5] tracking-normal sm:text-[11px]"
              : "font-poppins text-[9px] leading-[1.3] sm:text-[11px]"
          }`}
        >

          {t(item.title, item.titleMr)}

        </span>

      </motion.div>

    </div>
  );
}

/* =========================================
   ANIMATED FOUNDATION DIAGRAM
========================================= */

function ServiceDiagram({
  t,
  isMarathi,
  reduceMotion,
}) {
  const [isPaused, setIsPaused] =
    React.useState(false);

  const animateDiagram =
    !reduceMotion && !isPaused;

  return (
    <motion.div
      initial={{
        opacity: reduceMotion ? 1 : 0,
        y: reduceMotion ? 0 : 20,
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
        duration: reduceMotion ? 0 : 0.9,
        ease,
      }}
      className="relative mx-auto w-full max-w-[540px]"
    >

      {/* =====================================
          MAIN CIRCULAR DIAGRAM
      ===================================== */}

      <div className="relative mx-auto aspect-square w-full max-w-[500px]">

        {/* =====================================
            SVG CONNECTING LINES
        ===================================== */}

        <svg
          viewBox="0 0 500 500"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        >

          {/* INNER CIRCLE */}

          <motion.circle
            cx="250"
            cy="250"
            r="116"
            stroke="#CFDECA"
            strokeWidth="1.5"
            initial={{
              pathLength: reduceMotion ? 1 : 0,
            }}
            whileInView={{
              pathLength: 1,
            }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 1.8,
              ease,
            }}
          />

          {/* ROTATING OUTER CIRCLE */}

          <motion.g
            animate={{
              rotate: animateDiagram ? 360 : 0,
            }}
            transition={{
              duration: animateDiagram ? 65 : 0,
              repeat: animateDiagram ? Infinity : 0,
              ease: "linear",
            }}
            style={{
              originX: "250px",
              originY: "250px",
            }}
          >

            <circle
              cx="250"
              cy="250"
              r="190"
              stroke="#BCD1B6"
              strokeWidth="1.4"
              strokeDasharray="5 8"
            />

          </motion.g>

          {/* CONNECTING LINES */}

          {focusAreas.map((item, index) => (

            <motion.line
              key={item.id}
              x1="250"
              y1="250"
              x2={item.line.x}
              y2={item.line.y}
              stroke={item.color}
              strokeWidth="1.8"
              strokeOpacity="0.55"
              strokeDasharray="5 5"
              initial={{
                pathLength: reduceMotion ? 1 : 0,
              }}
              whileInView={{
                pathLength: 1,
              }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 1.2,
                delay: reduceMotion
                  ? 0
                  : index * 0.12,
                ease,
              }}
            />

          ))}

          {/* =================================
              MOVING CONNECTION DOTS
          ================================= */}

          {animateDiagram &&

            focusAreas.map((item, index) => (

              <motion.circle
                key={item.id}
                r="4.5"
                fill={item.color}
                initial={{
                  cx: 250,
                  cy: 250,
                  opacity: 0,
                }}
                animate={{
                  cx: [250, item.line.x],
                  cy: [250, item.line.y],
                  opacity: [0, 1, 1, 0],
                }}
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  repeatDelay: 0.8,
                  delay: index * 0.4,
                  ease: "linear",
                }}
              />

            ))}

        </svg>

        {/* =====================================
            CENTRAL FOUNDATION LOGO
        ===================================== */}

        <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">

          <motion.div
            initial={{
              opacity: reduceMotion ? 1 : 0,
              scale: reduceMotion ? 1 : 0.7,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 0.9,
              ease,
            }}
            className="relative flex h-[125px] w-[125px] items-center justify-center rounded-full border border-[#C7DAC1] bg-white p-3 shadow-[0_8px_35px_rgba(7,85,43,0.08)] sm:h-[165px] sm:w-[165px] sm:p-4 lg:h-[180px] lg:w-[180px] xl:h-[195px] xl:w-[195px]"
          >

            <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-full border border-[#218448]/15 bg-[#F8FAF6] p-2.5">

              <img
                src={LOGO}
                alt={t(
                  "Lokseva Social Foundation Logo",
                  "लोकसेवा सोशल फाउंडेशनचे बोधचिन्ह"
                )}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="h-[72px] w-[72px] rounded-full object-contain sm:h-[100px] sm:w-[100px] lg:h-[110px] lg:w-[110px]"
              />

              <span className="mt-1 font-bold text-[#07552B] text-[10px] sm:text-[12px]">

                {t(
                  "Since 2026",
                  "स्थापना २०२६"
                )}

              </span>

            </div>

          </motion.div>

        </div>

        {/* =====================================
            FOUR FOCUS AREA NODES
        ===================================== */}

        {focusAreas.map((item, index) => (

          <FocusNode
            key={item.id}
            item={item}
            index={index}
            t={t}
            isMarathi={isMarathi}
            reduceMotion={reduceMotion}
          />

        ))}

      </div>

      {/* =====================================
          FOUNDATION MOTTO
      ===================================== */}

      <motion.div
        initial={{
          opacity: reduceMotion ? 1 : 0,
          y: reduceMotion ? 0 : 12,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{ once: true }}
        transition={{
          duration: reduceMotion ? 0 : 0.8,
          delay: reduceMotion ? 0 : 0.3,
          ease,
        }}
        className="mt-5 text-center sm:mt-7"
      >

        <p className="font-marathi text-[clamp(18px,2vw,27px)] font-extrabold leading-[1.7] tracking-normal text-[#07552B]">

          सर्वजनहिताय, सर्वजनसुखाय

        </p>

        <div
          aria-hidden="true"
          className="mt-3 flex justify-center gap-1"
        >

          <span className="h-[3px] w-5 rounded-full bg-[#F59E0B]" />
          <span className="h-[3px] w-5 rounded-full bg-[#FFD54A]" />
          <span className="h-[3px] w-5 rounded-full bg-[#218448]" />
          <span className="h-[3px] w-5 rounded-full bg-[#193A70]" />

        </div>

        {!reduceMotion && (

          <button
            type="button"
            onClick={() =>
              setIsPaused((previous) => !previous)
            }
            className="mt-3 cursor-pointer text-[11px] text-[#68736C] underline underline-offset-4 hover:text-[#07552B] focus-visible:outline-2 focus-visible:outline-[#218448]"
          >

            {isPaused
              ? t(
                  "Resume animation",
                  "हालचाल सुरू करा"
                )
              : t(
                  "Pause animation",
                  "हालचाल थांबवा"
                )}

          </button>

        )}

      </motion.div>

    </motion.div>
  );
}

/* =========================================
   MAIN OUR STORY SECTION
========================================= */

export default function OurStory() {
  const { t, language } = useLanguage();

  const isMarathi = language === "mr";
  const reduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},

    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.12,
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

  return (
    <section
      id="our-story"
      lang={language}
      aria-labelledby="our-story-heading"
      className={`relative isolate w-full overflow-hidden bg-[#F8FAF6] ${
        isMarathi
          ? "font-marathi"
          : "font-inter"
      }`}
    >

      {/* WHITE CONTENT BACKGROUND */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-[56%] bg-white lg:block"
      />

      {/* =====================================
          MAIN CONTAINER
      ===================================== */}

      <div className="relative mx-auto grid w-full max-w-[1440px] items-center gap-8 px-5 py-10 sm:px-8 sm:py-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:px-12 lg:py-14 xl:gap-20 xl:px-16">

        {/* =====================================
            LEFT SIDE - ANIMATED DIAGRAM
        ===================================== */}

        <div className="order-2 min-w-0 px-2 sm:px-5 lg:order-1 lg:px-1">

          <ServiceDiagram
            t={t}
            isMarathi={isMarathi}
            reduceMotion={reduceMotion}
          />

        </div>

        {/* =====================================
            RIGHT SIDE - STORY CONTENT
        ===================================== */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.1,
          }}
          className="order-1 min-w-0 lg:order-2"
        >

          {/* SMALL HEADING */}

          <motion.div
            variants={itemVariants}
            className="mb-4 flex items-center gap-3"
          >

            <span
              aria-hidden="true"
              className="h-[3px] w-8 shrink-0 rounded-full bg-[#F59E0B]"
            />

            <span
              className={`font-extrabold text-[#218448] ${
                isMarathi
                  ? "text-[13px] leading-[1.7] tracking-normal"
                  : "text-[11px] uppercase tracking-[2px]"
              }`}
            >

              {t(
                "Our Journey",
                "आमची वाटचाल"
              )}

            </span>

          </motion.div>

          {/* =====================================
              MAIN HEADING
          ===================================== */}

          <motion.h2
            id="our-story-heading"
            variants={itemVariants}
            className={`${
              isMarathi
                ? "font-marathi text-[clamp(30px,3.2vw,46px)] font-extrabold leading-[1.45] tracking-normal"
                : "font-poppins text-[clamp(32px,3.6vw,52px)] font-extrabold leading-[1.14] tracking-[-0.03em]"
            }`}
          >

            <span className="block text-[#193A70]">

              {t(
                "A Foundation Built on the",
                "सेवेच्या भावनेतून"
              )}

            </span>

            <span className="mt-1 block text-[#218448]">

              {t(
                "Spirit of Service",
                "उभी राहिलेली संस्था"
              )}

            </span>

          </motion.h2>

          {/* =====================================
              OUR STORY PARAGRAPHS
          ===================================== */}

          <div className="mt-5 space-y-4 sm:mt-6">

            {storyContent.map((item, index) => (

              <motion.p
                key={item.id}
                variants={itemVariants}
                className={`${
                  index === 0
                    ? "font-medium text-[#35483A]"
                    : "text-[#59645C]"
                } ${
                  isMarathi
                    ? "text-[14px] leading-[1.95] tracking-normal sm:text-[15px]"
                    : "text-[14px] leading-[1.85] sm:text-[15px]"
                }`}
              >

                {t(
                  item.english,
                  item.marathi
                )}

              </motion.p>

            ))}

          </div>

          {/* ESTABLISHMENT DATE */}

          <motion.div
            variants={itemVariants}
            className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#218448]/15 pt-5"
          >

            <span className="font-semibold text-[12px] text-[#68736C] sm:text-[13px]">

              {t(
                "Established On",
                "स्थापना दिनांक"
              )}

            </span>

            <span
              className={`font-extrabold text-[#193A70] ${
                isMarathi
                  ? "font-marathi text-[18px] leading-[1.6]"
                  : "font-poppins text-[18px] tracking-[-0.02em]"
              }`}
            >

              {t(
                "30 July 2026",
                "३० जुलै २०२६"
              )}

            </span>

          </motion.div>

        </motion.div>

      </div>

    </section>
  );
}
