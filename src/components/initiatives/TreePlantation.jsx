import React, { useState, useRef, useEffect } from "react";

import {
  motion,
  useReducedMotion,
  useInView,
  animate,
} from "framer-motion";

import {
  CalendarDays,
  MapPin,
  CheckCircle2,
  Leaf,
  Trees,
  Users,
  Globe2,
  Sprout,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";

const ease = [0.22, 1, 0.36, 1];

/* =====================================
   PROJECT IMAGES
===================================== */

const projectImage = {
    id: 1,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyTtdXfLyBoVZdop9B0tXboqo0IO9iEq78ts-GGDKQGA&s=10",
    alt: "Tree Plantation Drive 2026",
    altMr: "वृक्षारोपण अभियान २०२६",
  };

/* =====================================
   PROJECT OBJECTIVES
===================================== */

const objectives = [
  {
    id: "conservation",
    title: "Environmental Conservation",
    titleMr: "पर्यावरण संवर्धन",
    icon: Leaf,
  },
  {
    id: "green-cover",
    title: "Green Cover Enhancement",
    titleMr: "हरित क्षेत्रात वाढ",
    icon: Trees,
  },
  {
    id: "participation",
    title: "Community Participation",
    titleMr: "लोकसहभाग",
    icon: Users,
  },
  {
    id: "awareness",
    title: "Environmental Awareness",
    titleMr: "पर्यावरण जनजागृती",
    icon: Globe2,
  },
];

/* =====================================
   ANIMATED TREE COUNTER
===================================== */

function TreeCounter({ t, isMarathi, reduceMotion }) {
  const counterRef = useRef(null);

  const isInView = useInView(counterRef, {
    once: true,
    amount: 0.3,
  });

  const [count, setCount] = useState(
    reduceMotion ? 500 : 0
  );

  useEffect(() => {
    if (reduceMotion) {
      setCount(500);
      return;
    }

    if (!isInView) return;

    const animation = animate(0, 500, {
      duration: 2.2,
      ease: "easeOut",

      onUpdate(value) {
        setCount(Math.round(value));
      },
    });

    return () => animation.stop();
  }, [isInView, reduceMotion]);

  const formattedCount = new Intl.NumberFormat(
    isMarathi ? "mr-IN" : "en-IN"
  ).format(count);

  return (
    <motion.div
      ref={counterRef}
      initial={{
        opacity: reduceMotion ? 1 : 0,
        y: reduceMotion ? 0 : 20,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true }}
      transition={{
        duration: reduceMotion ? 0 : 0.8,
        delay: reduceMotion ? 0 : 0.4,
        ease,
      }}
      className="absolute bottom-4 left-4 z-20 flex items-center gap-3 overflow-hidden rounded-md bg-[#07552B]/95 px-4 py-3 text-white shadow-lg backdrop-blur-md sm:bottom-5 sm:left-5 sm:gap-4 sm:px-6 sm:py-4"
    >

      <Sprout
        size={38}
        strokeWidth={1.5}
        aria-hidden="true"
        className="shrink-0 text-[#B5E58C]"
      />

      <div>

        <p
          aria-hidden="true"
          className={`font-black tabular-nums ${
            isMarathi
              ? "font-marathi text-[36px] leading-[1.3]"
              : "font-poppins text-[36px] leading-none tracking-[-0.04em] sm:text-[44px]"
          }`}
        >
          {formattedCount}
        </p>

        <p className="mt-1 text-[12px] font-medium text-[#D4EBCB] sm:text-[13px]">
          {t("Trees Planted", "लावलेली झाडे")}
        </p>

        <span className="sr-only">
          {t("500 trees planted", "५०० झाडे लावली")}
        </span>

      </div>

    </motion.div>
  );
}

/* =====================================
   SINGLE PROJECT PHOTO
===================================== */

function ProjectGallery({ t, isMarathi, reduceMotion }) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="min-w-0">
      <div className="group relative isolate h-[300px] overflow-hidden rounded-lg bg-[#DCE9D5] sm:h-[380px] lg:h-[460px]">
        {!imageError ? (
          <img
            src={projectImage.image}
            alt={t(projectImage.alt, projectImage.altMr)}
            loading="eager"
            decoding="async"
            draggable={false}
            onError={() => setImageError(true)}
            className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 motion-safe:group-hover:scale-[1.03]"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-[#07552B]">
            {t("Photo unavailable", "छायाचित्र उपलब्ध नाही")}
          </div>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/30 via-transparent to-transparent"
        />
        <TreeCounter t={t} isMarathi={isMarathi} reduceMotion={reduceMotion} />
      </div>
    </div>
  );
}

/* =====================================
   PROJECT DETAIL ITEM
===================================== */

function ProjectDetail({
  icon: Icon,
  label,
  value,
  color,
  className = "",
}) {
  return (
    <div
      className={`flex min-w-0 items-start gap-3 ${className}`}
    >

      <div
        style={{ color }}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#F0F5EC]"
      >

        <Icon
          size={21}
          strokeWidth={1.7}
          aria-hidden="true"
        />

      </div>

      <div className="min-w-0">

        <p className="text-[11px] font-medium text-[#718070] sm:text-[12px]">
          {label}
        </p>

        <p className="mt-1 text-[13px] font-bold leading-[1.6] text-[#193A70] sm:text-[14px]">
          {value}
        </p>

      </div>

    </div>
  );
}

/* =====================================
   MAIN TREE PLANTATION SECTION
===================================== */

export default function TreePlantation() {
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
      opacity: reduceMotion ? 1 : 0,
      y: reduceMotion ? 0 : 18,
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
      id="tree-plantation"
      lang={language}
      aria-labelledby="tree-plantation-heading"
      className={`relative isolate w-full overflow-hidden bg-[#F4F8EF] ${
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

          {/* LEFT PROJECT PHOTO */}

          <ProjectGallery
            t={t}
            isMarathi={isMarathi}
            reduceMotion={reduceMotion}
          />

          {/* RIGHT PROJECT CONTENT */}

          <motion.div
            variants={containerVariants}
            initial={false}
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.1,
            }}
            className="min-w-0"
          >

            {/* CATEGORY AND STATUS */}

            <motion.div
              variants={itemVariants}
              className="mb-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-2"
            >

              <div className="flex items-center gap-2">

                <span
                  aria-hidden="true"
                  className="h-[3px] w-6 shrink-0 rounded-full bg-[#218448]"
                />

                <span
                  className={`font-extrabold text-[#218448] ${
                    isMarathi
                      ? "text-[12px] leading-[1.7]"
                      : "text-[10px] uppercase tracking-[1.5px] sm:text-[11px]"
                  }`}
                >

                  {t(
                    "Environmental Conservation",
                    "पर्यावरण संवर्धन"
                  )}

                </span>

              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#218448]/20 bg-[#E2F0DC] px-3 py-1.5 text-[11px] font-bold text-[#07552B]">

                <CheckCircle2
                  size={14}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />

                {t("Completed", "पूर्ण")}

              </span>

            </motion.div>

            {/* MAIN HEADING */}

            <motion.h2
              id="tree-plantation-heading"
              variants={itemVariants}
              className={`${
                isMarathi
                  ? "font-marathi text-[clamp(28px,3vw,40px)] font-extrabold leading-[1.45] tracking-normal"
                  : "font-poppins text-[clamp(28px,3.2vw,44px)] font-extrabold leading-[1.2] tracking-[-0.03em]"
              }`}
            >

              <span className="text-[#193A70]">

                {t(
                  "Tree Plantation Drive",
                  "वृक्षारोपण अभियान"
                )}

              </span>

              {" "}

              <span className="text-[#218448]">

                {t("2026", "२०२६")}

              </span>

            </motion.h2>

            {/* PROJECT TAGLINE */}

            <motion.p
              variants={itemVariants}
              className={`mt-3 font-semibold text-[#218448] ${
                isMarathi
                  ? "text-[14px] leading-[1.8] sm:text-[15px]"
                  : "text-[14px] leading-[1.7] sm:text-[16px]"
              }`}
            >

              {t(
                "One Tree. One Commitment. A Greener Tomorrow.",
                "एक झाड. एक संकल्प. हरित उद्याच्या दिशेने."
              )}

            </motion.p>

            {/* =====================================
                PROJECT INFORMATION
            ===================================== */}

            <motion.div
              variants={itemVariants}
              className="mt-5 grid grid-cols-1 gap-4 rounded-lg border border-[#DCE7D6] bg-white p-4 sm:grid-cols-[0.8fr_1.2fr] sm:p-5"
            >

              <ProjectDetail
                icon={CalendarDays}
                label={t("Date", "दिनांक")}
                value={t(
                  "10 August 2026",
                  "१० ऑगस्ट २०२६"
                )}
                color="#B77919"
              />

              <ProjectDetail
                icon={MapPin}
                label={t("Location", "ठिकाण")}
                value={t(
                  "Saswad Area, Near Purandar Fort, Pune",
                  "सासवड परिसर, पुरंदर किल्ल्याजवळ, पुणे"
                )}
                color="#218448"
                className="border-t border-[#E4EBE0] pt-4 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0"
              />

            </motion.div>

            {/* =====================================
                PROJECT DESCRIPTION
            ===================================== */}

            <div
              className={`mt-5 space-y-3 text-[#526057] ${
                isMarathi
                  ? "text-[14px] leading-[1.95] tracking-normal sm:text-[15px]"
                  : "text-[14px] leading-[1.85] sm:text-[15px]"
              }`}
            >

              <motion.p variants={itemVariants}>

                {t(
                  "Lokseva Social Foundation undertook a tree plantation drive in the Saswad region near Purandar Fort, Pune, with the plantation of 500 trees.",

                  "लोकसेवा सोशल फाउंडेशनच्या वतीने पुणे जिल्ह्यातील पुरंदर किल्ल्याजवळील सासवड परिसरात ५०० झाडांचे वृक्षारोपण करण्यात आले."
                )}

              </motion.p>

              <motion.p variants={itemVariants}>

                {t(
                  "The initiative reflects our commitment to environmental conservation and encourages individuals to take responsibility for protecting nature.",

                  "हा उपक्रम पर्यावरण संवर्धनाप्रती आमची बांधिलकी दर्शवतो आणि निसर्गाच्या संरक्षणाची जबाबदारी स्वीकारण्यासाठी प्रत्येक व्यक्तीला प्रोत्साहित करतो."
                )}

              </motion.p>

              <motion.p variants={itemVariants}>

                {t(
                  "Through this effort, we aim to promote greener surroundings and inspire greater community participation in environmental protection.",

                  "या प्रयत्नातून परिसर अधिक हिरवागार बनवणे आणि पर्यावरण संरक्षणासाठी लोकसहभाग वाढवणे हे आमचे उद्दिष्ट आहे."
                )}

              </motion.p>

            </div>

          </motion.div>

        </div>

        {/* =====================================
            PROJECT OBJECTIVES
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
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
            ease,
          }}
          className="mt-8 border-t border-[#CADCC4] pt-6 sm:mt-10 sm:pt-7"
        >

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

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">

            {objectives.map((item, index) => {

              const Icon = item.icon;

              return (
                <motion.div
                  key={item.id}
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
                    duration: reduceMotion ? 0 : 0.65,
                    delay: reduceMotion
                      ? 0
                      : index * 0.1,
                    ease,
                  }}
                  whileHover={
                    reduceMotion
                      ? {}
                      : { y: -4 }
                  }
                  className="group relative flex min-w-0 items-center gap-2.5 overflow-hidden rounded-md border border-[#D5E5CD] bg-[#E5EFDE] px-3 py-4 sm:gap-3 sm:px-4 sm:py-5"
                >

                  <Icon
                    size={27}
                    strokeWidth={1.65}
                    aria-hidden="true"
                    className="shrink-0 text-[#218448]"
                  />

                  <p
                    className={`font-bold text-[#07552B] ${
                      isMarathi
                        ? "text-[12px] leading-[1.7] sm:text-[14px]"
                        : "text-[12px] leading-[1.5] sm:text-[14px]"
                    }`}
                  >

                    {t(
                      item.title,
                      item.titleMr
                    )}

                  </p>

                  {/* HOVER ACCENT LINE */}

                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-[#218448] transition-transform duration-500 group-hover:scale-x-100"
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
