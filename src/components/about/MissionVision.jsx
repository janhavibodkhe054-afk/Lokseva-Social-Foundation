
import React from "react";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import {
  Target,
  Eye,
  GraduationCap,
  HeartPulse,
  Sprout,
  Users,
  HeartHandshake,
  BookOpen,
  Leaf,
  Globe2,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";

const ease = [0.22, 1, 0.36, 1];

/* =========================================
   MISSION & VISION DATA
========================================= */

const purposeData = [
  {
    id: "mission",

    title: "Our Mission",
    titleMr: "आमचे ध्येय",

    description:
      "To contribute to social welfare through meaningful initiatives in education, healthcare, environmental conservation and community development, while encouraging active public participation.",

    descriptionMr:
      "शिक्षण, आरोग्यसेवा, पर्यावरण संवर्धन आणि सामुदायिक विकासाच्या माध्यमातून अर्थपूर्ण सामाजिक उपक्रम राबवणे आणि सक्रिय लोकसहभागाला प्रोत्साहन देत समाजकल्याणासाठी योगदान देणे.",

    icon: Target,

    supportingIcons: [
      GraduationCap,
      HeartPulse,
      Sprout,
      Users,
    ],

    color: "#193A70",
    background: "#F0F4FB",
    iconBackground: "#DFE8F7",
    textColor: "#4A586B",
  },

  {
    id: "vision",

    title: "Our Vision",
    titleMr: "आमची दूरदृष्टी",

    description:
      "To build a compassionate, educated, healthy and environmentally responsible society where every individual has the opportunity to live with dignity and realise their potential.",

    descriptionMr:
      "माणुसकी जपणारा, सुशिक्षित, निरोगी आणि पर्यावरणाप्रती जबाबदार समाज घडवणे, जिथे प्रत्येक व्यक्तीला सन्मानाने जगण्याची आणि स्वतःच्या क्षमतांचा पूर्ण विकास करण्याची संधी मिळेल.",

    icon: Eye,

    supportingIcons: [
      HeartHandshake,
      BookOpen,
      Leaf,
      Globe2,
    ],

    color: "#07552B",
    background: "#EDF4E9",
    iconBackground: "#DCEBD6",
    textColor: "#4A6050",
  },
];

/* =========================================
   PURPOSE BLOCK
========================================= */

function PurposeBlock({
  item,
  index,
  t,
  isMarathi,
  reduceMotion,
}) {
  const Icon = item.icon;

  return (
    <motion.article
      initial={{
        opacity: reduceMotion ? 1 : 0,
        y: reduceMotion ? 0 : 18,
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
        duration: reduceMotion ? 0 : 0.8,
        delay: reduceMotion ? 0 : index * 0.15,
        ease,
      }}
      style={{
        backgroundColor: item.background,
      }}
      className="group relative isolate flex min-w-0 flex-col overflow-hidden px-5 py-6 sm:px-7 sm:py-7 lg:px-10 lg:py-8"
    >

      {/* ICON & HEADING */}

      <div className="flex items-center gap-3.5 sm:gap-4">

        <motion.div
          whileHover={
            reduceMotion
              ? {}
              : {
                  rotate: -8,
                  scale: 1.07,
                }
          }
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 18,
          }}
          style={{
            backgroundColor: item.color,
          }}
          className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg text-white sm:h-[54px] sm:w-[54px]"
        >

          <Icon
            size={27}
            strokeWidth={1.7}
            aria-hidden="true"
          />

          {/* ICON LIGHT SWEEP */}

          {!reduceMotion && (

            <motion.span
              aria-hidden="true"
              initial={{ x: "-180%" }}
              whileInView={{ x: "350%" }}
              viewport={{ once: true }}
              transition={{
                duration: 1.5,
                delay: 0.5 + index * 0.2,
                ease: "easeInOut",
              }}
              className="pointer-events-none absolute inset-y-0 left-0 w-[40%] skew-x-[-25deg] bg-linear-to-r from-transparent via-white/30 to-transparent"
            />

          )}

        </motion.div>

        {/* SMALLER HEADING */}

        <h2
          style={{
            color: item.color,
          }}
          className={`${
            isMarathi
              ? "font-marathi text-[clamp(23px,2.3vw,32px)] font-extrabold leading-[1.55] tracking-normal"
              : "font-poppins text-[clamp(24px,2.6vw,36px)] font-extrabold leading-[1.2] tracking-[-0.03em]"
          }`}
        >

          {t(
            item.title,
            item.titleMr
          )}

        </h2>

      </div>

      {/* ANIMATED ACCENT LINE */}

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
          delay: reduceMotion ? 0 : 0.25,
          ease,
        }}
        style={{
          backgroundColor: item.color,
        }}
        className="my-4 h-[2px] w-9 origin-left rounded-full sm:my-5"
      />

      {/* MISSION / VISION CONTENT */}

      <p
        style={{
          color: item.textColor,
        }}
        className={`max-w-[650px] ${
          isMarathi
            ? "text-[14px] leading-[1.9] tracking-normal sm:text-[15px]"
            : "text-[14px] leading-[1.8] sm:text-[15px]"
        }`}
      >

        {t(
          item.description,
          item.descriptionMr
        )}

      </p>

      {/* SUPPORTING ICONS */}

      <div
        aria-hidden="true"
        className="mt-auto pt-5 sm:pt-6"
      >

        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">

          {item.supportingIcons.map(
            (SupportingIcon, iconIndex) => (

              <motion.div
                key={iconIndex}
                initial={{
                  opacity: reduceMotion ? 1 : 0,
                  scale: reduceMotion ? 1 : 0.8,
                }}
                whileInView={{
                  opacity: 1,
                  scale: 1,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: reduceMotion ? 0 : 0.5,
                  delay: reduceMotion
                    ? 0
                    : 0.3 + iconIndex * 0.1,
                  ease,
                }}
                whileHover={
                  reduceMotion
                    ? {}
                    : { y: -4 }
                }
                style={{
                  color: item.color,
                  backgroundColor:
                    item.iconBackground,
                }}
                className="flex h-9 w-9 items-center justify-center rounded-md sm:h-10 sm:w-10"
              >

                <SupportingIcon
                  size={20}
                  strokeWidth={1.65}
                />

              </motion.div>

            )
          )}

        </div>

      </div>

    </motion.article>
  );
}

/* =========================================
   MAIN MISSION & VISION SECTION
========================================= */

export default function MissionVision() {
  const { t, language } = useLanguage();

  const isMarathi = language === "mr";
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="mission-vision"
      lang={language}
      aria-label={t(
        "Mission and Vision",
        "ध्येय आणि दूरदृष्टी"
      )}
      className={`relative w-full overflow-hidden bg-white ${
        isMarathi
          ? "font-marathi"
          : "font-inter"
      }`}
    >

      <div className="mx-auto w-full max-w-[1440px] px-5 py-6 sm:px-8 sm:py-8 lg:px-12 lg:py-10 xl:px-16">

        {/* SINGLE CONNECTED PANEL */}

        <div className="relative isolate overflow-hidden rounded-xl border border-[#DDE6DA]">

          {/* MISSION & VISION */}

          <div className="grid grid-cols-1 items-stretch md:grid-cols-2">

            {purposeData.map((item, index) => (

              <PurposeBlock
                key={item.id}
                item={item}
                index={index}
                t={t}
                isMarathi={isMarathi}
                reduceMotion={reduceMotion}
              />

            ))}

          </div>

          {/* DESKTOP ANIMATED DIVIDER */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-1/2 top-0 z-10 hidden w-[2px] -translate-x-1/2 overflow-hidden bg-white md:block"
          >

            {!reduceMotion && (

              <motion.span
                initial={{
                  y: "-100%",
                }}
                whileInView={{
                  y: ["-100%", "450%"],
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 2.5,
                  ease: "easeInOut",
                }}
                className="absolute top-0 h-1/4 w-full bg-linear-to-b from-transparent via-[#F59E0B] to-transparent"
              />

            )}

          </div>

          {/* BOTTOM BRAND COLOUR STRIP */}

          <div
            aria-hidden="true"
            className="relative z-20 grid h-[3px] w-full grid-cols-4"
          >

            {[
              "#F59E0B",
              "#FFD54A",
              "#218448",
              "#193A70",
            ].map((color, index) => (

              <motion.span
                key={color}
                initial={{
                  scaleX: reduceMotion ? 1 : 0,
                }}
                whileInView={{
                  scaleX: 1,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: reduceMotion ? 0 : 0.7,
                  delay: reduceMotion
                    ? 0
                    : index * 0.1,
                  ease,
                }}
                style={{
                  backgroundColor: color,
                }}
                className="origin-left"
              />

            ))}

          </div>

        </div>

      </div>

    </section>
  );
}
