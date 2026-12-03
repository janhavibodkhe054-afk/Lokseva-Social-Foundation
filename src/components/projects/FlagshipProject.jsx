
import React, { useState } from "react";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import {
  GraduationCap,
  Activity,
  Brain,
  Clock3,
  Target,
  ImageIcon,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";

const ease = [0.22, 1, 0.36, 1];

const PROJECT_TARGET = 100;

/* =====================================
   PROJECT IMAGES
===================================== */

const projectImages = [
  {
    id: "education",

    src: "https://img.magnific.com/free-vector/woman-sitting-meditating-pile-books-student-study-learning-flat-vector-illustration-education-knowledge_74855-8686.jpg?semt=ais_hybrid&w=740&q=80",

    alt: "Representative image of children's education",

    altMr: "मुलांच्या शिक्षणाचे प्रातिनिधिक छायाचित्र",

    position: "center",
  },

  {
    id: "development",

    src: "https://balrakshabharat.org/wp-content/uploads/2024/12/edu-mobile1.webp",

    alt: "Representative image of children's development",

    altMr: "मुलांच्या विकासाचे प्रातिनिधिक छायाचित्र",

    position: "center",
  },
];

/* =====================================
   DEVELOPMENT PILLARS
===================================== */

const focusAreas = [
  {
    id: "education",
    title: "Education",
    titleMr: "शिक्षण",
    icon: GraduationCap,
    color: "#946800",
    background: "#FFF0BC",
  },

  {
    id: "physical",
    title: "Physical Development",
    titleMr: "शारीरिक विकास",
    icon: Activity,
    color: "#B96919",
    background: "#FFE4CD",
  },

  {
    id: "mental",
    title: "Mental Well-being",
    titleMr: "मानसिक स्वास्थ्य",
    icon: Brain,
    color: "#218448",
    background: "#DDEED6",
  },
];

/* =====================================
   REUSABLE PROJECT IMAGE
===================================== */

function ProjectImage({
  item,
  index,
  t,
  reduceMotion,
}) {
  const [imageError, setImageError] =
    useState(false);

  return (
    <motion.div
      initial={false}
      whileHover={reduceMotion ? undefined : { y: -2 }}
      transition={{ duration: 0.2, ease }}
      className={`group relative isolate h-[190px] min-w-0 overflow-hidden bg-[#E4ECD9] sm:h-[250px] lg:h-[260px] xl:h-[290px] ${
        index === 0
          ? "rounded-tl-[65px] rounded-tr-md rounded-b-md sm:rounded-tl-[90px]"
          : "rounded-tr-[65px] rounded-tl-md rounded-b-md sm:rounded-tr-[90px]"
      }`}
    >

      {!imageError ? (

        <img
          src={item.src}
          alt={t(item.alt, item.altMr)}
          loading="eager"
          fetchPriority="auto"
          decoding="async"
          draggable={false}
          onError={() => setImageError(true)}
          style={{
            objectPosition: item.position,
          }}
          className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out motion-safe:group-hover:scale-[1.07]"
        />

      ) : (

        <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-3 text-center text-[#83977B]">

          <ImageIcon
            size={38}
            strokeWidth={1.2}
            aria-hidden="true"
          />

          <span className="text-[11px] font-medium">

            {t(
              "Photo unavailable",
              "छायाचित्र उपलब्ध नाही"
            )}

          </span>

        </div>

      )}

      {/* SUBTLE IMAGE OVERLAY */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/15 via-transparent to-transparent"
      />

    </motion.div>
  );
}

/* =====================================
   100 CHILDREN — TARGET DOT GRID
===================================== */

function TargetDotGrid({ reduceMotion }) {
  const dotColors = [
    "#FFD54A",
    "#65BD55",
    "#72A9EC",
    "#F5A34D",
  ];

  return (
    <div
      aria-hidden="true"
      className="mx-auto grid w-full max-w-[175px] grid-cols-10 gap-[4px] sm:gap-[5px]"
    >

      {Array.from({
        length: PROJECT_TARGET,
      }).map((_, index) => (

        <motion.span
          key={index}
          initial={{
            opacity: reduceMotion ? 1 : 0.15,
            scale: reduceMotion ? 1 : 0.35,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          viewport={{
            once: true,
            amount: 0.1,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.45,
            delay: reduceMotion
              ? 0
              : index * 0.004,
            ease,
          }}
          style={{
            backgroundColor:
              dotColors[Math.floor(index / 25)],
          }}
          className="aspect-square w-full rounded-full"
        />

      ))}

    </div>
  );
}

/* =====================================
   FUTURE TARGET IMPACT PANEL
===================================== */

function ImpactPanel({
  t,
  isMarathi,
  reduceMotion,
}) {
  return (
    <motion.div
      initial={false}
      className="relative isolate mt-3 overflow-hidden rounded-md bg-[#102D50] px-4 py-5 text-white sm:px-6 sm:py-6"
    >

      {/* BACKGROUND GRADIENT */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-br from-[#102D50] via-[#193A70] to-[#244A75]"
      />

      {/* TARGET LABEL */}

      <div className="flex items-center gap-2.5">

        <Target
          size={18}
          strokeWidth={1.7}
          aria-hidden="true"
          className="shrink-0 text-[#FFD54A]"
        />

        <span
          className={`font-bold text-white/80 ${
            isMarathi
              ? "text-[12px] leading-[1.6]"
              : "text-[10px] uppercase tracking-[1.7px] sm:text-[11px]"
          }`}
        >

          {t(
            "Future Project Target",
            "भावी उपक्रमाचे उद्दिष्ट"
          )}

        </span>

      </div>

      {/* =====================================
          TARGET NUMBER + DOT VISUALIZATION
      ===================================== */}

      <div className="mt-4 grid grid-cols-[1.1fr_0.9fr] items-center gap-4 sm:gap-6">

        {/* TARGET NUMBER */}

        <div className="min-w-0">

          <div className="overflow-hidden">

            <motion.p
              initial={false}
              className={`font-black tabular-nums text-[#FFD54A] ${
                isMarathi
                  ? "font-marathi text-[clamp(52px,7vw,88px)] leading-[1.35] tracking-normal"
                  : "font-poppins text-[clamp(60px,7vw,96px)] leading-none tracking-[-0.06em]"
              }`}
            >

              {t("100", "१००")}

            </motion.p>

          </div>

          <p
            className={`mt-2 font-bold text-white ${
              isMarathi
                ? "font-marathi text-[14px] leading-[1.7] sm:text-[17px]"
                : "font-poppins text-[14px] leading-[1.5] sm:text-[18px]"
            }`}
          >

            {t(
              "Children to be Supported",
              "मुलांना सहाय्य करण्याचे उद्दिष्ट"
            )}

          </p>

        </div>

        {/* DOT VISUALIZATION */}

        <div className="border-l border-white/15 pl-4 sm:pl-6">

          <TargetDotGrid
            reduceMotion={reduceMotion}
          />

        </div>

      </div>

      {/* TARGET EXPLANATION */}

      <div className="mt-4 border-t border-white/15 pt-3">

        <p className="text-[11px] leading-[1.7] text-white/75 sm:text-[12px]">

          {t(
            "Each dot represents one child in our future support target.",

            "प्रत्येक बिंदू भविष्यात सहाय्य करण्याचे उद्दिष्ट असलेल्या एका मुलाचे प्रतीक आहे."
          )}

        </p>

      </div>

      {/* ANIMATED LIGHT SWEEP */}

      {!reduceMotion && (

        <motion.span
          aria-hidden="true"
          initial={{ x: "-180%" }}
          whileInView={{ x: "450%" }}
          viewport={{ once: true }}
          transition={{
            duration: 1.8,
            delay: 1,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute inset-y-0 left-0 w-[30%] skew-x-[-25deg] bg-linear-to-r from-transparent via-white/10 to-transparent"
        />

      )}

    </motion.div>
  );
}

/* =====================================
   RIGHT SIDE IMPACT WALL
===================================== */

function ImpactWall({
  t,
  isMarathi,
  reduceMotion,
}) {
  return (
    <div className="relative min-w-0">

      {/* TWO PHOTO LAYOUT */}

      <div className="grid grid-cols-2 gap-2.5 sm:gap-3">

        {projectImages.map((item, index) => (

          <ProjectImage
            key={item.id}
            item={item}
            index={index}
            t={t}
            reduceMotion={reduceMotion}
          />

        ))}

      </div>

      {/* PHOTO DISCLAIMER */}

      <p className="mt-2 text-right text-[10px] font-medium text-[#758071] sm:text-[11px]">

        {t(
          "Representational Images",
          "प्रातिनिधिक छायाचित्रे"
        )}

      </p>

      {/* IMPACT PANEL */}

      <ImpactPanel
        t={t}
        isMarathi={isMarathi}
        reduceMotion={reduceMotion}
      />

    </div>
  );
}

/* =====================================
   CONNECTED DEVELOPMENT STRIP
===================================== */

function DevelopmentStrip({
  t,
  isMarathi,
  reduceMotion,
}) {
  return (
    <motion.div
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
        duration: reduceMotion ? 0 : 0.8,
        ease,
      }}
      className="relative mt-8 overflow-hidden rounded-md border border-[#DFE7D9] bg-[#F4F7F0] sm:mt-10"
    >

      <div className="grid grid-cols-1 divide-y divide-[#DCE5D7] sm:grid-cols-3 sm:divide-x sm:divide-y-0">

        {focusAreas.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.id}
              initial={{
                opacity: reduceMotion ? 1 : 0,
                x: reduceMotion ? 0 : 12,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.65,
                delay: reduceMotion
                  ? 0
                  : index * 0.12,
                ease,
              }}
              className="group relative flex min-w-0 items-center gap-3 px-4 py-3.5 sm:flex-col sm:justify-center sm:gap-2.5 sm:px-4 sm:py-5 sm:text-center lg:flex-row lg:gap-4 lg:text-left"
            >

              {/* ICON */}

              <motion.div
                whileHover={
                  reduceMotion
                    ? {}
                    : {
                        rotate: -6,
                        scale: 1.08,
                      }
                }
                style={{
                  color: item.color,
                  backgroundColor:
                    item.background,
                }}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full sm:h-12 sm:w-12"
              >

                <Icon
                  size={25}
                  strokeWidth={1.7}
                  aria-hidden="true"
                />

              </motion.div>

              {/* PILLAR TITLE */}

              <h3
                className={`font-bold text-[#193A70] ${
                  isMarathi
                    ? "font-marathi text-[15px] leading-[1.7] sm:text-[16px]"
                    : "font-poppins text-[14px] leading-[1.45] sm:text-[16px]"
                }`}
              >

                {t(
                  item.title,
                  item.titleMr
                )}

              </h3>

              {/* HOVER ACCENT */}

              <span
                aria-hidden="true"
                style={{
                  backgroundColor: item.color,
                }}
                className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none"
              />

            </motion.div>
          );
        })}

      </div>

    </motion.div>
  );
}

/* =====================================
   MAIN FLAGSHIP PROJECT
===================================== */

export default function FlagshipProject() {
  const { t, language } = useLanguage();

  const isMarathi = language === "mr";

  const reduceMotion = useReducedMotion();

  return (
    <section
      id="flagship-project"
      lang={language}
      aria-labelledby="flagship-project-heading"
      className={`relative isolate w-full overflow-hidden bg-white ${
        isMarathi
          ? "font-marathi"
          : "font-inter"
      }`}
    >

      {/* =====================================
          SUBTLE BACKGROUND ACCENT
      ===================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-[35%] bg-[#F6F8F3] lg:block"
      />

      <div className="mx-auto w-full max-w-[1440px] px-5 py-9 sm:px-8 sm:py-11 lg:px-12 lg:py-12 xl:px-16">

        {/* =====================================
            MAIN TWO COLUMN LAYOUT
        ===================================== */}

        <div className="grid items-center gap-7 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 xl:gap-16">

          {/* =====================================
              LEFT SIDE CONTENT
          ===================================== */}

          <motion.div
            className="min-w-0"
          >

            {/* SMALL HEADING & STATUS */}

            <motion.div
              className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-3"
            >

              <div className="flex items-center gap-2">

                <span
                  aria-hidden="true"
                  className="h-[3px] w-6 shrink-0 rounded-full bg-[#F59E0B]"
                />

                <span
                  className={`font-extrabold text-[#A96D15] ${
                    isMarathi
                      ? "text-[12px] leading-[1.7] tracking-normal"
                      : "text-[10px] uppercase tracking-[1.6px] sm:text-[11px]"
                  }`}
                >

                  {t(
                    "Our Next Big Mission",
                    "आमचे पुढील महत्त्वाचे ध्येय"
                  )}

                </span>

              </div>

              {/* PLANNED STATUS */}

              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EBD58C] bg-[#FFF4CE] px-2.5 py-1.5 text-[10px] font-bold text-[#805B0A] sm:text-[11px]">

                <Clock3
                  size={13}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />

                {t(
                  "Planned Initiative",
                  "नियोजित उपक्रम"
                )}

              </span>

            </motion.div>

            {/* =====================================
                MAIN HEADING
            ===================================== */}

            <h2
              id="flagship-project-heading"
              className={`${
                isMarathi
                  ? "font-marathi text-[clamp(28px,3vw,40px)] font-extrabold leading-[1.45] tracking-normal"
                  : "font-poppins text-[clamp(28px,3.2vw,44px)] font-extrabold leading-[1.2] tracking-[-0.03em]"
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
                  "One Shared Dream.",
                  "एक सामायिक स्वप्न."
                )}

              </span>

            </h2>

            {/* HEADING ACCENT */}

            <motion.span
              aria-hidden="true"
              className="mt-4 block h-[3px] w-9 rounded-full bg-[#F59E0B]"
            />

            {/* =====================================
                PROJECT NAME
            ===================================== */}

            <h3
              className={`mt-4 max-w-[600px] font-bold text-[#193A70] ${
                isMarathi
                  ? "font-marathi text-[16px] leading-[1.7] sm:text-[18px]"
                  : "font-poppins text-[17px] leading-[1.5] tracking-[-0.015em] sm:text-[20px]"
              }`}
            >

              {t(
                "Student Education & Holistic Development Initiative",

                "विद्यार्थी शिक्षण आणि सर्वांगीण विकास उपक्रम"
              )}

            </h3>

            {/* =====================================
                FIRST PARAGRAPH
            ===================================== */}

            <p
              className={`mt-4 max-w-[680px] text-[#526057] ${
                isMarathi
                  ? "text-[14px] leading-[1.95] tracking-normal sm:text-[15px]"
                  : "text-[14px] leading-[1.85] sm:text-[15px]"
              }`}
            >

              {t(
                "Lokseva Social Foundation aims to support 100 underprivileged children through a long-term initiative focused on education, physical development and mental well-being.",

                "शिक्षण, शारीरिक विकास आणि मानसिक स्वास्थ्य यांवर आधारित दीर्घकालीन उपक्रमाच्या माध्यमातून १०० गरजू मुलांना सहाय्य करण्याचे लोकसेवा सोशल फाउंडेशनचे उद्दिष्ट आहे."
              )}

            </p>

            {/* =====================================
                SECOND PARAGRAPH
            ===================================== */}

            <p
              className={`mt-3 max-w-[680px] text-[#526057] ${
                isMarathi
                  ? "text-[14px] leading-[1.95] tracking-normal sm:text-[15px]"
                  : "text-[14px] leading-[1.85] sm:text-[15px]"
              }`}
            >

              {t(
                "Our vision goes beyond academic assistance. We aim to create a supportive environment where children can develop confidence, discover their potential and work towards a brighter and more independent future.",

                "आमची दूरदृष्टी केवळ शैक्षणिक मदतीपुरती मर्यादित नाही. मुलांमध्ये आत्मविश्वास निर्माण होईल, त्यांना स्वतःच्या क्षमतांची जाणीव होईल आणि उज्ज्वल व स्वावलंबी भविष्याच्या दिशेने वाटचाल करता येईल, असे पोषक वातावरण निर्माण करण्याचा आमचा प्रयत्न आहे."
              )}

            </p>

          </motion.div>

          {/* =====================================
              RIGHT SIDE IMPACT WALL
          ===================================== */}

          <ImpactWall
            t={t}
            isMarathi={isMarathi}
            reduceMotion={reduceMotion}
          />

        </div>

        {/* =====================================
            DEVELOPMENT PILLARS STRIP
        ===================================== */}

        <DevelopmentStrip
          t={t}
          isMarathi={isMarathi}
          reduceMotion={reduceMotion}
        />

      </div>

    </section>
  );
}
