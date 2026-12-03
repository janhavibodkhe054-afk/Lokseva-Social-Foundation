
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

/* =========================================
   FOCUS AREAS DATA
========================================= */

const focusAreas = [
  {
    id: "education",

    title: "Education & Empowerment",
    titleMr: "शिक्षण आणि सक्षमीकरण",

    description:
      "Supporting underprivileged students through educational resources and opportunities for personal development.",

    descriptionMr:
      "गरजू विद्यार्थ्यांना शैक्षणिक साधने उपलब्ध करून देणे आणि व्यक्तिमत्त्व विकासासाठी संधी निर्माण करणे.",

    icon: GraduationCap,

    background: "#FFE17A",
    hoverBackground: "#FFDA60",
    color: "#473300",
    accent: "#A67900",
  },

  {
    id: "health",

    title: "Health & Well-being",
    titleMr: "आरोग्य आणि कल्याण",

    description:
      "Promoting community health through blood donation initiatives and social awareness.",

    descriptionMr:
      "रक्तदान उपक्रम आणि सामाजिक जनजागृतीच्या माध्यमातून समाजाच्या आरोग्य संवर्धनासाठी कार्य करणे.",

    icon: HeartPulse,

    background: "#FFB47C",
    hoverBackground: "#FFA96A",
    color: "#502505",
    accent: "#B95013",
  },

  {
    id: "environment",

    title: "Environmental Conservation",
    titleMr: "पर्यावरण संवर्धन",

    description:
      "Encouraging environmental responsibility through tree plantation and nature conservation initiatives.",

    descriptionMr:
      "वृक्षारोपण आणि निसर्ग संवर्धनाच्या उपक्रमांतून पर्यावरणीय जबाबदारीची जाणीव निर्माण करणे.",

    icon: Sprout,

    background: "#AEDB91",
    hoverBackground: "#A2D480",
    color: "#17451F",
    accent: "#327639",
  },

  {
    id: "social-welfare",

    title: "Social Welfare",
    titleMr: "समाजकल्याण",

    description:
      "Encouraging collective action and supporting initiatives that contribute to community development.",

    descriptionMr:
      "लोकसहभागाला प्रोत्साहन देत समाजाच्या सर्वांगीण विकासासाठी विविध सामाजिक उपक्रमांना पाठबळ देणे.",

    icon: HeartHandshake,

    background: "#ABC4F5",
    hoverBackground: "#9BB8F0",
    color: "#203C78",
    accent: "#365FA8",
  },
];

const ease = [0.22, 1, 0.36, 1];

/* =========================================
   FOCUS CARD
========================================= */

function FocusCard({
  area,
  index,
  t,
  isMarathi,
  reduceMotion,
}) {
  const Icon = area.icon;

  return (
    <motion.article
      initial={{
        opacity: reduceMotion ? 1 : 0,
        y: reduceMotion ? 0 : 25,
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
        duration: reduceMotion ? 0 : 0.7,
        delay: reduceMotion ? 0 : index * 0.1,
        ease,
      }}
      style={{
        "--card-bg": area.background,
        "--card-hover": area.hoverBackground,
        "--card-accent": area.accent,
        color: area.color,
      }}
      className="group relative isolate flex h-full min-w-0 flex-col overflow-hidden rounded-lg bg-(--card-bg) px-5 py-6 transition-colors duration-500 hover:bg-(--card-hover) sm:px-6 sm:py-7"
    >

      {/* =====================================
          MAIN ICON
      ===================================== */}

      <motion.div
        whileHover={
          reduceMotion
            ? {}
            : {
                rotate: -8,
                scale: 1.08,
              }
        }
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 20,
        }}
        className="mb-4 flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-white/45"
      >

        <Icon
          size={29}
          strokeWidth={1.8}
          aria-hidden="true"
        />

      </motion.div>

      {/* =====================================
          CARD HEADING
      ===================================== */}

      <h3
        className={`relative ${
          isMarathi
            ? "font-marathi text-[21px] font-extrabold leading-[1.45] tracking-normal"
            : "font-poppins text-[clamp(20px,1.65vw,24px)] font-extrabold leading-[1.25] tracking-[-0.025em]"
        }`}
      >

        {t(area.title, area.titleMr)}

      </h3>

      {/* =====================================
          DESCRIPTION
      ===================================== */}

      <p
        className={`relative mt-3 text-[14px] font-medium ${
          isMarathi
            ? "font-marathi leading-[1.8] tracking-normal"
            : "font-inter leading-[1.7]"
        }`}
      >

        {t(
          area.description,
          area.descriptionMr
        )}

      </p>

      {/* =====================================
          MINIMAL HOVER ACCENT
      ===================================== */}

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-(--card-accent) opacity-70 transition-transform duration-500 ease-out motion-safe:group-hover:scale-x-100"
      />

    </motion.article>
  );
}

/* =========================================
   OUR FOCUS AREAS SECTION
========================================= */

export default function OurFocusAreas() {
  const { t, language } = useLanguage();

  const isMarathi = language === "mr";
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="our-focus-areas"
      lang={language}
      aria-labelledby="focus-heading"
      className="relative w-full overflow-hidden bg-[#FFFEFA]"
    >

      {/* =====================================
          MAIN CONTAINER
      ===================================== */}

      <div className="mx-auto w-full max-w-[1440px] px-5 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-14">

        {/* =====================================
            SECTION HEADING
        ===================================== */}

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
            amount: 0.2,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.75,
            ease,
          }}
          className="mx-auto max-w-[1100px] text-center"
        >

          {/* SMALL HEADING */}

          <div className="mb-3 flex items-center justify-center gap-3">

            <span className="h-[2px] w-6 bg-[#E8AA22]" />

            <span
              className={`font-extrabold text-[#AD5B0C] ${
                isMarathi
                  ? "font-marathi text-[13px] leading-[1.6] tracking-normal"
                  : "font-inter text-[11px] uppercase tracking-[2px]"
              }`}
            >

              {t(
                "What We Stand For",
                "आमच्या कार्याची दिशा"
              )}

            </span>

            <span className="h-[2px] w-6 bg-[#E8AA22]" />

          </div>

          {/* MAIN HEADING */}

          <h2
            id="focus-heading"
            className={`text-[#152332] ${
              isMarathi
                ? "font-marathi text-[clamp(30px,3.2vw,46px)] font-extrabold leading-[1.45] tracking-normal"
                : "font-poppins text-[clamp(32px,3.6vw,52px)] font-extrabold leading-[1.14] tracking-[-0.03em]"
            }`}
          >

            {t(
              "Working Towards",
              "समाजाच्या उज्ज्वल"
            )}

            {" "}

            <span className="text-[#D47713]">

              {t(
                "a Better Society",
                "भविष्यासाठी कार्यरत"
              )}

            </span>

          </h2>

        </motion.div>

        {/* =====================================
            FOUR COLUMN RESPONSIVE GRID
        ===================================== */}

        <div className="mt-7 grid grid-cols-1 items-stretch gap-3 sm:mt-9 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">

          {focusAreas.map((area, index) => (

            <FocusCard
              key={area.id}
              area={area}
              index={index}
              t={t}
              isMarathi={isMarathi}
              reduceMotion={reduceMotion}
            />

          ))}

        </div>

      </div>

    </section>
  );
}
