
import React from "react";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import {
  HeartHandshake,
  Sprout,
  HeartPulse,
  GraduationCap,
  Users,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";

const ease = [0.22, 1, 0.36, 1];

/* =====================================
   INITIATIVE AREAS
===================================== */

const initiativeAreas = [
  {
    id: "environment",
    title: "Environment",
    titleMr: "पर्यावरण संवर्धन",
    icon: Sprout,
    color: "#07552B",
    background: "#E3EFDC",
    border: "#C5DCBC",
  },
  {
    id: "health",
    title: "Community Health",
    titleMr: "सामुदायिक आरोग्य",
    icon: HeartPulse,
    color: "#A95015",
    background: "#FFE4CD",
    border: "#F4C9A6",
  },
  {
    id: "education",
    title: "Education",
    titleMr: "शिक्षण",
    icon: GraduationCap,
    color: "#805B0A",
    background: "#FFF0BC",
    border: "#EBD58C",
  },
];

/* =====================================
   ANIMATED CONNECTING PATH
===================================== */

function FlowConnector({
  reverse = false,
  reduceMotion,
}) {
  const path = reverse
    ? "M 50 0 V 23 Q 50 30 57 30 H 243 Q 250 30 250 23 V 0 M 150 0 V 60"
    : "M 150 0 V 30 M 50 60 V 37 Q 50 30 57 30 H 243 Q 250 30 250 37 V 60 M 150 30 V 60";

  return (
    <svg
      viewBox="0 0 300 60"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="block h-[44px] w-full sm:h-[54px]"
    >

      {/* BASE CONNECTION */}

      <motion.path
        d={path}
        fill="none"
        stroke="#C9DAC4"
        strokeWidth="1.6"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        initial={{
          pathLength: reduceMotion ? 1 : 0,
        }}
        whileInView={{
          pathLength: 1,
        }}
        viewport={{ once: true }}
        transition={{
          duration: reduceMotion ? 0 : 1.4,
          delay: reduceMotion
            ? 0
            : reverse
              ? 0.6
              : 0.2,
          ease,
        }}
      />

      {/* MOVING CONNECTION DASHES */}

      {!reduceMotion && (

        <motion.path
          d={path}
          fill="none"
          stroke="#218448"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="3 12"
          vectorEffect="non-scaling-stroke"
          initial={{
            strokeDashoffset: 60,
            opacity: 0,
          }}
          whileInView={{
            strokeDashoffset: 0,
            opacity: [0, 1, 1, 0],
          }}
          viewport={{ once: true }}
          transition={{
            duration: 3,
            delay: reverse ? 1.1 : 0.4,
            ease: "linear",
          }}
        />

      )}

      {/* CONNECTION POINT */}

      <motion.circle
        cx="150"
        cy="30"
        r="3.5"
        fill="#218448"
        initial={{
          opacity: reduceMotion ? 1 : 0,
        }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.5,
          delay: reduceMotion ? 0 : 0.7,
        }}
      />

    </svg>
  );
}

/* =====================================
   PURPOSE TO ACTION DIAGRAM
===================================== */

function PurposeDiagram({
  t,
  isMarathi,
  reduceMotion,
}) {
  const reveal = (delay = 0) => ({
    initial: {
      opacity: reduceMotion ? 1 : 0,
      y: reduceMotion ? 0 : 15,
    },

    whileInView: {
      opacity: 1,
      y: 0,
    },

    viewport: {
      once: true,
      amount: 0.15,
    },

    transition: {
      duration: reduceMotion ? 0 : 0.75,
      delay: reduceMotion ? 0 : delay,
      ease,
    },
  });

  return (
    <div className="relative mx-auto w-full max-w-[480px]">

      {/* =====================================
          TOP PURPOSE NODE
      ===================================== */}

      <motion.div
        {...reveal(0)}
        className="mx-auto flex w-fit min-w-[175px] items-center justify-center gap-3 rounded-md bg-[#193A70] px-5 py-3.5 text-white sm:min-w-[200px] sm:px-6 sm:py-4"
      >

        <HeartHandshake
          size={27}
          strokeWidth={1.7}
          aria-hidden="true"
          className="shrink-0 text-[#FFD54A]"
        />

        <span
          className={`font-extrabold ${
            isMarathi
              ? "font-marathi text-[16px] leading-[1.6]"
              : "font-poppins text-[16px] tracking-[-0.02em] sm:text-[18px]"
          }`}
        >

          {t(
            "Our Purpose",
            "आमचा उद्देश"
          )}

        </span>

      </motion.div>

      {/* TOP CONNECTION */}

      <FlowConnector
        reduceMotion={reduceMotion}
      />

      {/* =====================================
          THREE INITIATIVE AREAS
      ===================================== */}

      <div className="grid grid-cols-3 gap-2 sm:gap-3">

        {initiativeAreas.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.id}
              {...reveal(0.2 + index * 0.12)}
              style={{
                backgroundColor: item.background,
                borderColor: item.border,
                color: item.color,
              }}
              className="group flex min-h-[105px] min-w-0 flex-col items-center justify-center gap-2.5 rounded-md border px-2 py-3 text-center sm:min-h-[120px] sm:px-3"
            >

              <motion.div
                whileHover={
                  reduceMotion
                    ? {}
                    : {
                        y: -4,
                        scale: 1.08,
                      }
                }
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 18,
                }}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/65 sm:h-12 sm:w-12"
              >

                <Icon
                  size={27}
                  strokeWidth={1.65}
                  aria-hidden="true"
                  className="h-6 w-6 sm:h-7 sm:w-7"
                />

              </motion.div>

              <span
                className={`font-bold ${
                  isMarathi
                    ? "font-marathi text-[11px] leading-[1.6] tracking-normal sm:text-[13px]"
                    : "font-poppins text-[11px] leading-[1.4] sm:text-[13px]"
                }`}
              >

                {t(
                  item.title,
                  item.titleMr
                )}

              </span>

            </motion.div>
          );
        })}

      </div>

      {/* BOTTOM CONNECTION */}

      <FlowConnector
        reverse
        reduceMotion={reduceMotion}
      />

      {/* =====================================
          COMMON SOCIAL OUTCOME
      ===================================== */}

      <motion.div
        {...reveal(0.65)}
        className="relative mx-auto flex w-fit items-center justify-center gap-3 overflow-hidden rounded-md bg-[#07552B] px-5 py-3.5 text-white sm:px-7 sm:py-4"
      >

        <Users
          size={26}
          strokeWidth={1.7}
          aria-hidden="true"
          className="shrink-0 text-[#FFD54A]"
        />

        <span
          className={`font-extrabold ${
            isMarathi
              ? "font-marathi text-[15px] leading-[1.6]"
              : "font-poppins text-[15px] leading-[1.4] tracking-[-0.02em] sm:text-[17px]"
          }`}
        >

          {t(
            "Positive Social Change",
            "सकारात्मक सामाजिक बदल"
          )}

        </span>

        {/* SUBTLE LIGHT SWEEP */}

        {!reduceMotion && (

          <motion.span
            aria-hidden="true"
            initial={{ x: "-180%" }}
            whileInView={{ x: "400%" }}
            viewport={{ once: true }}
            transition={{
              duration: 1.8,
              delay: 1,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute inset-y-0 left-0 w-[40%] skew-x-[-25deg] bg-linear-to-r from-transparent via-white/15 to-transparent"
          />

        )}

      </motion.div>

    </div>
  );
}

/* =====================================
   MAIN INTRODUCTION SECTION
===================================== */

export default function InitiativesIntro() {
  const { t, language } = useLanguage();

  const isMarathi = language === "mr";
  const reduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},

    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.12,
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
      id="initiatives-intro"
      lang={language}
      aria-labelledby="initiatives-intro-heading"
      className={`relative isolate w-full overflow-hidden bg-[#FFFEFA] ${
        isMarathi
          ? "font-marathi"
          : "font-inter"
      }`}
    >

      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-9 px-5 py-9 sm:px-8 sm:py-11 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:px-12 lg:py-12 xl:gap-20 xl:px-16">

        {/* =====================================
            LEFT CONTENT
        ===================================== */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
          className="min-w-0"
        >

          {/* ORANGE ACCENT */}

          <motion.span
            variants={itemVariants}
            aria-hidden="true"
            className="mb-4 block h-[3px] w-9 rounded-full bg-[#F59E0B]"
          />

          {/* MAIN HEADING */}

          <motion.h2
            id="initiatives-intro-heading"
            variants={itemVariants}
            className={`${
              isMarathi
                ? "font-marathi text-[clamp(28px,3vw,40px)] font-extrabold leading-[1.45] tracking-normal"
                : "font-poppins text-[clamp(28px,3.2vw,44px)] font-extrabold leading-[1.2] tracking-[-0.03em]"
            }`}
          >

            <span className="text-[#193A70]">

              {t(
                "From Purpose",
                "उद्देशातून"
              )}

            </span>

            {" "}

            <span className="text-[#218448]">

              {t(
                "to Action",
                "प्रत्यक्ष कृतीकडे"
              )}

            </span>

          </motion.h2>

          {/* FIRST PARAGRAPH */}

          <motion.p
            variants={itemVariants}
            className={`mt-5 max-w-[680px] text-[#526057] ${
              isMarathi
                ? "text-[14px] leading-[1.95] tracking-normal sm:text-[15px]"
                : "text-[14px] leading-[1.85] sm:text-[15px]"
            }`}
          >

            {t(
              "At Lokseva Social Foundation, we believe that meaningful social change begins with action. Our initiatives address essential community needs while encouraging individuals to actively participate in building a better society.",

              "अर्थपूर्ण सामाजिक बदलाची सुरुवात प्रत्यक्ष कृतीतून होते, असा लोकसेवा सोशल फाउंडेशनचा विश्वास आहे. आमच्या उपक्रमांद्वारे समाजाच्या आवश्यक गरजा पूर्ण करण्यासाठी प्रयत्न केले जातात आणि एक चांगला समाज घडवण्यासाठी प्रत्येक व्यक्तीच्या सक्रिय सहभागाला प्रोत्साहन दिले जाते."
            )}

          </motion.p>

          {/* SECOND PARAGRAPH */}

          <motion.p
            variants={itemVariants}
            className={`mt-4 max-w-[680px] text-[#526057] ${
              isMarathi
                ? "text-[14px] leading-[1.95] tracking-normal sm:text-[15px]"
                : "text-[14px] leading-[1.85] sm:text-[15px]"
            }`}
          >

            {t(
              "Explore the work we have undertaken across environmental conservation, community health and educational support.",

              "पर्यावरण संवर्धन, सामुदायिक आरोग्य आणि शैक्षणिक सहाय्य या क्षेत्रांमध्ये आम्ही राबवलेल्या विविध उपक्रमांची माहिती जाणून घ्या."
            )}

          </motion.p>

        </motion.div>

        {/* =====================================
            RIGHT SIDE FLOW DIAGRAM
        ===================================== */}

        <div className="min-w-0">

          <PurposeDiagram
            t={t}
            isMarathi={isMarathi}
            reduceMotion={reduceMotion}
          />

        </div>

      </div>

    </section>
  );
}
