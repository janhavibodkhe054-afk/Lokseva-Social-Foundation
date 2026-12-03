
import React, { useState } from "react";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import {
  BookOpen,
  GraduationCap,
  Users,
  Target,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";

const ease = [0.22, 1, 0.36, 1];

/* =====================================
   PROJECT PHOTOS
===================================== */

const projectImages = [
  {
    id: 1,
    image: "/book.png",
    alt: "Illustrative image of educational book distribution",
    altMr: "शैक्षणिक पुस्तक वाटप",
  },
  {
    id: 2,
    image: "/book2.png",
    alt: "Illustrative image of MPSC study books",
    altMr: "विद्यार्थ्यांना शैक्षणिक सहाय्य",
  },
];

/* =====================================
   PROJECT DETAILS
===================================== */

const projectDetails = [
  {
    id: "beneficiaries",
    icon: Users,
    label: "Beneficiaries",
    labelMr: "लाभार्थी",
    value: "Underprivileged Students",
    valueMr: "गरजू विद्यार्थी",
  },
  {
    id: "support",
    icon: BookOpen,
    label: "Support Provided",
    labelMr: "दिलेली मदत",
    value: "MPSC Preparation Books",
    valueMr: "एमपीएससी परीक्षेची पुस्तके",
  },
  {
    id: "focus",
    icon: GraduationCap,
    label: "Focus",
    labelMr: "प्रमुख उद्देश",
    value: "Competitive Examination Preparation",
    valueMr: "स्पर्धा परीक्षेची तयारी",
  },
];

/* =====================================
   PROJECT CONTENT
===================================== */

const descriptions = [
  {
    en: "Access to the right educational resources can make a meaningful difference in a student's journey.",

    mr: "योग्य शैक्षणिक साहित्याची उपलब्धता विद्यार्थ्यांच्या शैक्षणिक वाटचालीत महत्त्वपूर्ण बदल घडवू शकते.",
  },
  {
    en: "Lokseva Social Foundation distributed MPSC preparation books to underprivileged students, helping them access study material required for competitive examination preparation.",

    mr: "लोकसेवा सोशल फाउंडेशनच्या वतीने गरजू विद्यार्थ्यांना एमपीएससी परीक्षेच्या तयारीसाठी आवश्यक पुस्तकांचे वाटप करण्यात आले. यामाध्यमातून विद्यार्थ्यांना स्पर्धा परीक्षेसाठी आवश्यक अभ्यास साहित्य उपलब्ध करून देण्यात आले.",
  },
  {
    en: "Through this initiative, the foundation aims to encourage learning, support educational aspirations and create better opportunities for young individuals.",

    mr: "या उपक्रमाच्या माध्यमातून शिक्षणाला प्रोत्साहन देणे, विद्यार्थ्यांच्या शैक्षणिक आकांक्षांना पाठबळ देणे आणि तरुणांसाठी अधिक चांगल्या संधी निर्माण करणे हे संस्थेचे उद्दिष्ट आहे.",
  },
];

/* =====================================
   PROJECT OBJECTIVES
===================================== */

const objectives = [
  {
    id: "resources",
    icon: BookOpen,
    title: "Improve Access to Study Resources",
    titleMr: "अभ्यास साहित्याची उपलब्धता वाढवणे",
  },
  {
    id: "preparation",
    icon: GraduationCap,
    title: "Encourage Competitive Examination Preparation",
    titleMr: "स्पर्धा परीक्षेच्या तयारीला प्रोत्साहन",
  },
  {
    id: "aspirations",
    icon: Target,
    title: "Support Educational Aspirations",
    titleMr: "शैक्षणिक आकांक्षांना पाठबळ",
  },
];

/* =====================================
   PROJECT IMAGE COMPONENT
===================================== */

function ProjectPhoto({
  item,
  t,
  className = "",
}) {
  const [imageError, setImageError] =
    useState(false);

  return (
    <div
      className={`group relative isolate min-w-0 overflow-hidden rounded-md bg-[#EDE7D5] ${className}`}
    >

      {!imageError ? (

        <img
          src={item.image}
          alt={t(item.alt, item.altMr)}
          loading="eager"
          decoding="async"
          draggable={false}
          onError={() => setImageError(true)}
          className="h-full w-full object-cover object-center transition-transform duration-[1100ms] ease-out motion-safe:group-hover:scale-[1.05]"
        />

      ) : (

        <div className="flex h-full w-full flex-col gap-2 items-center justify-center text-[#B2A582]">

          <BookOpen
            size={55}
            strokeWidth={1}
            aria-hidden="true"
          />

          <span className="text-xs">
            {t("Photo unavailable", "छायाचित्र उपलब्ध नाही")}
          </span>

        </div>

      )}

      {/* SUBTLE IMAGE OVERLAY */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/15 via-transparent to-transparent"
      />

    </div>
  );
}

/* =====================================
   EDUCATIONAL PHOTO SHOWCASE
===================================== */

function EducationMedia({
  t,
  isMarathi,
  reduceMotion,
}) {
  return (
    <div className="relative min-w-0">

      {/* MAIN PROJECT PHOTO */}

      <ProjectPhoto
        item={projectImages[0]}
        t={t}
        className="h-[250px] w-full sm:h-[320px] lg:h-[350px] xl:h-[380px]"
      />

      {/* =====================================
          OFFSET BOTTOM LAYOUT
      ===================================== */}

      <div className="relative z-10 -mt-5 ml-3 grid grid-cols-[0.85fr_1.15fr] items-center gap-3 sm:-mt-7 sm:ml-5 sm:gap-4">

        {/* EDUCATION HIGHLIGHT */}

        <motion.div
          initial={{
            opacity: 1,
            x: 0,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.85,
            delay: reduceMotion ? 0 : 0.25,
            ease,
          }}
          className="relative isolate flex min-h-[135px] min-w-0 flex-col justify-center overflow-hidden rounded-md bg-[#193A70] px-4 py-5 text-white sm:min-h-[160px] sm:px-5 lg:min-h-[180px]"
        >

          {/* ANIMATED BOOK ICON */}

          <motion.div
            initial={{
              opacity: 1,
              scale: 1,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 0.7,
              delay: reduceMotion ? 0 : 0.4,
              ease,
            }}
            className="mb-3 text-[#FFD54A]"
          >

            <BookOpen
              size={36}
              strokeWidth={1.5}
              aria-hidden="true"
            />

          </motion.div>

          <p
            className={`font-extrabold ${
              isMarathi
                ? "font-marathi text-[16px] leading-[1.65] tracking-normal sm:text-[20px]"
                : "font-poppins text-[16px] leading-[1.4] tracking-[-0.02em] sm:text-[21px]"
            }`}
          >

            {t(
              "MPSC Preparation Books",
              "एमपीएससी परीक्षेची पुस्तके"
            )}

          </p>

          <span
            aria-hidden="true"
            className="mt-3 h-[3px] w-8 rounded-full bg-[#FFD54A]"
          />

          {/* MOVING LIGHT SHADING */}

          {!reduceMotion && (

            <motion.span
              aria-hidden="true"
              initial={{ x: "-180%" }}
              whileInView={{ x: "450%" }}
              viewport={{ once: true }}
              transition={{
                duration: 1.8,
                delay: 0.8,
                ease: "easeInOut",
              }}
              className="pointer-events-none absolute inset-y-0 left-0 w-[40%] skew-x-[-25deg] bg-linear-to-r from-transparent via-white/15 to-transparent"
            />

          )}

        </motion.div>

        {/* SECOND PROJECT PHOTO */}

        <ProjectPhoto
          item={projectImages[1]}
          t={t}
          className="h-[155px] border-[5px] border-[#FFFCF1] sm:h-[195px] lg:h-[210px] xl:h-[225px]"
        />

      </div>

      <p className="mt-2 text-right text-[11px] text-[#857960]">
        {t("AI-generated illustrative images", "एआय निर्मित प्रातिनिधिक छायाचित्रे")}
      </p>

      {/* BOTTOM COLOUR ACCENT */}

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
          duration: reduceMotion ? 0 : 1,
          delay: reduceMotion ? 0 : 0.5,
          ease,
        }}
        className="mt-4 h-[3px] w-[45%] origin-left rounded-full bg-linear-to-r from-[#F59E0B] to-[#FFD54A]"
      />

    </div>
  );
}

/* =====================================
   MAIN EDUCATIONAL SUPPORT SECTION
===================================== */

export default function EducationalSupport() {
  const { t, language } = useLanguage();

  const isMarathi = language === "mr";
  const reduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},

    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 1,
      y: 0,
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
      id="educational-support"
      lang={language}
      aria-labelledby="education-heading"
      className={`relative isolate w-full overflow-hidden bg-[#FFFCF1] ${
        isMarathi
          ? "font-marathi"
          : "font-inter"
      }`}
    >

      <div className="mx-auto w-full max-w-[1440px] px-5 py-9 sm:px-8 sm:py-11 lg:px-12 lg:py-12 xl:px-16">

        {/* =====================================
            MAIN PROJECT LAYOUT
        ===================================== */}

        <div className="grid items-center gap-7 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10 xl:gap-14">

          {/* LEFT SIDE PHOTO SHOWCASE */}

          <EducationMedia
            t={t}
            isMarathi={isMarathi}
            reduceMotion={reduceMotion}
          />

          {/* RIGHT SIDE PROJECT CONTENT */}

          <motion.div
            variants={containerVariants}
            initial="visible"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.1,
            }}
            className="min-w-0"
          >

            {/* CATEGORY & STATUS */}

            <motion.div
              variants={itemVariants}
              className="mb-4 flex flex-wrap items-center justify-between gap-3"
            >

              <div className="flex items-center gap-2">

                <span
                  aria-hidden="true"
                  className="h-[3px] w-6 shrink-0 rounded-full bg-[#F59E0B]"
                />

                <span
                  className={`font-extrabold text-[#A67900] ${
                    isMarathi
                      ? "text-[12px] leading-[1.7]"
                      : "text-[10px] uppercase tracking-[1.5px] sm:text-[11px]"
                  }`}
                >

                  {t(
                    "Education & Empowerment",
                    "शिक्षण आणि सक्षमीकरण"
                  )}

                </span>

              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#218448]/20 bg-[#E5F0DF] px-3 py-1.5 text-[11px] font-bold text-[#07552B]">

                <CheckCircle2
                  size={14}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />

                {t("Completed", "पूर्ण")}

              </span>

            </motion.div>

            {/* =====================================
                MAIN HEADING
            ===================================== */}

            <motion.h2
              id="education-heading"
              variants={itemVariants}
              className={`${
                isMarathi
                  ? "font-marathi text-[clamp(28px,3vw,40px)] font-extrabold leading-[1.45] tracking-normal"
                  : "font-poppins text-[clamp(28px,3.2vw,44px)] font-extrabold leading-[1.2] tracking-[-0.03em]"
              }`}
            >

              <span className="block text-[#193A70]">

                {t(
                  "Educational Support Through",
                  "पुस्तक वाटपातून"
                )}

              </span>

              <span className="mt-1 block text-[#B77919]">

                {t(
                  "Book Distribution",
                  "शैक्षणिक सहाय्य"
                )}

              </span>

            </motion.h2>

            {/* PROJECT TAGLINE */}

            <motion.p
              variants={itemVariants}
              className="mt-3 text-[14px] font-semibold leading-[1.8] text-[#946800] sm:text-[16px]"
            >

              {t(
                "Supporting Dreams. Creating Opportunities.",
                "स्वप्नांना पाठबळ. नव्या संधींची निर्मिती."
              )}

            </motion.p>

            {/* =====================================
                PROJECT DETAILS
            ===================================== */}

            <motion.div
              variants={itemVariants}
              className="mt-5 divide-y divide-[#EEE6D1] overflow-hidden rounded-md border border-[#EEE6D1] bg-white px-4 sm:px-5"
            >

              {projectDetails.map((item) => {

                const Icon = item.icon;

                return (
                  <div
                    key={item.id}
                    className="group flex min-w-0 items-center gap-3 py-3 sm:gap-4"
                  >

                    <motion.div
                      whileHover={
                        reduceMotion
                          ? {}
                          : {
                              scale: 1.08,
                              rotate: -5,
                            }
                      }
                      transition={{
                        type: "spring",
                        stiffness: 260,
                        damping: 18,
                      }}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#FFF0BC] text-[#A67900]"
                    >

                      <Icon
                        size={22}
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />

                    </motion.div>

                    <div className="min-w-0 flex-1">

                      <p className="text-[11px] font-medium text-[#857960] sm:text-[12px]">

                        {t(
                          item.label,
                          item.labelMr
                        )}

                      </p>

                      <p className="mt-0.5 wrap-break-word text-[13px] font-bold leading-[1.6] text-[#193A70] sm:text-[14px]">

                        {t(
                          item.value,
                          item.valueMr
                        )}

                      </p>

                    </div>

                    <ArrowUpRight
                      size={16}
                      strokeWidth={1.7}
                      aria-hidden="true"
                      className="hidden shrink-0 text-[#C5B68A] transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 sm:block"
                    />

                  </div>
                );
              })}

            </motion.div>

            {/* =====================================
                PROJECT DESCRIPTION
            ===================================== */}

            <div
              className={`mt-5 space-y-3 text-[#59645C] ${
                isMarathi
                  ? "text-[14px] leading-[1.95] tracking-normal sm:text-[15px]"
                  : "text-[14px] leading-[1.85] sm:text-[15px]"
              }`}
            >

              {descriptions.map((item, index) => (

                <motion.p
                  key={index}
                  variants={itemVariants}
                >

                  {t(item.en, item.mr)}

                </motion.p>

              ))}

            </div>

          </motion.div>

        </div>

        {/* =====================================
            PROJECT OBJECTIVES
        ===================================== */}

        <motion.div
          initial={{
            opacity: 1,
            y: 0,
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
          className="mt-8 border-t border-[#E8DFC5] pt-6 sm:mt-10"
        >

          {/* OBJECTIVES HEADING */}

          <div className="mb-4 flex items-center gap-3">

            <span
              aria-hidden="true"
              className="h-[3px] w-7 rounded-full bg-[#F59E0B]"
            />

            <h3
              className={`font-extrabold text-[#193A70] ${
                isMarathi
                  ? "font-marathi text-[20px] leading-[1.6]"
                  : "font-poppins text-[21px] tracking-[-0.02em] sm:text-[24px]"
              }`}
            >

              {t(
                "Project Objectives",
                "उपक्रमाची उद्दिष्टे"
              )}

            </h3>

          </div>

          {/* OBJECTIVE ITEMS */}

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">

            {objectives.map((item, index) => {

              const Icon = item.icon;

              return (
                <motion.div
                  key={item.id}
                  initial={{
                    opacity: 1,
                    y: 0,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.65,
                    delay: reduceMotion
                      ? 0
                      : index * 0.1,
                    ease,
                  }}
                  whileHover={
                    reduceMotion
                      ? {}
                      : { y: -3 }
                  }
                  className="group relative flex min-w-0 items-center gap-3 overflow-hidden rounded-md border border-[#EBD58C] bg-[#FFF0BC] px-4 py-4 sm:py-5"
                >

                  <Icon
                    size={28}
                    strokeWidth={1.7}
                    aria-hidden="true"
                    className="shrink-0 text-[#A67900]"
                  />

                  <p className="text-[13px] font-bold leading-[1.65] text-[#805B0A] sm:text-[14px]">

                    {t(
                      item.title,
                      item.titleMr
                    )}

                  </p>

                  {/* HOVER ACCENT */}

                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-[#F59E0B] transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none"
                  />

                </motion.div>
              );
            })}

          </div>

        </motion.div>

      </div>

    </section>
  );
}
