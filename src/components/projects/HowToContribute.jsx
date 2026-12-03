
import React from "react";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import { Link } from "react-router-dom";

import {
  BookOpen,
  HandHeart,
  Handshake,
  Target,
  ArrowUpRight,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";

const ease = [0.22, 1, 0.36, 1];

/* =========================================
   CONTRIBUTION DATA
========================================= */

const contributionOptions = [
  {
    id: "education",

    title: "Educational Resources",
    titleMr: "शैक्षणिक साहित्य",

    description:
      "Contribute books and learning materials.",

    descriptionMr:
      "पुस्तके आणि शैक्षणिक साहित्याच्या माध्यमातून योगदान द्या.",

    icon: BookOpen,

    color: "#946800",
    background: "#FFF0BC",
    accent: "#E8B82E",
  },

  {
    id: "volunteer",

    title: "Volunteer Support",
    titleMr: "स्वयंसेवक सहाय्य",

    description:
      "Share your time, knowledge and skills.",

    descriptionMr:
      "आपला वेळ, ज्ञान आणि कौशल्यांच्या माध्यमातून योगदान द्या.",

    icon: HandHeart,

    color: "#07552B",
    background: "#DDEED6",
    accent: "#218448",
  },

  {
    id: "collaboration",

    title: "Institutional Collaboration",
    titleMr: "संस्थात्मक सहकार्य",

    description:
      "Connect with us to explore meaningful partnerships.",

    descriptionMr:
      "अर्थपूर्ण भागीदारीच्या संधींसाठी आमच्याशी संपर्क साधा.",

    icon: Handshake,

    color: "#193A70",
    background: "#DFEAF9",
    accent: "#397BC5",
  },

  {
    id: "support",

    title: "Project Support",
    titleMr: "उपक्रमासाठी सहाय्य",

    description:
      "Enquire about supporting the planned initiative.",

    descriptionMr:
      "नियोजित उपक्रमासाठी सहाय्य करण्याबाबत अधिक माहिती जाणून घ्या.",

    icon: Target,

    color: "#A95015",
    background: "#FFE4CD",
    accent: "#F59E0B",
  },
];

/* =========================================
   CONTRIBUTION CARD
========================================= */

function ContributionCard({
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
        y: reduceMotion ? 0 : 22,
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
        duration: reduceMotion ? 0 : 0.75,
        delay: reduceMotion ? 0 : index * 0.12,
        ease,
      }}
      whileHover={
        reduceMotion ? {} : { y: -5 }
      }
      className="group relative isolate flex min-w-0 flex-col overflow-hidden bg-white px-4 py-5 sm:px-6 sm:py-6 lg:px-7"
    >

      {/* =====================================
          ANIMATED TOP ACCENT
      ===================================== */}

      <motion.span
        aria-hidden="true"
        initial={{
          scaleX: reduceMotion ? 1 : 0,
        }}
        whileInView={{
          scaleX: 1,
        }}
        viewport={{ once: true }}
        transition={{
          duration: reduceMotion ? 0 : 0.8,
          delay: reduceMotion
            ? 0
            : index * 0.12,
          ease,
        }}
        style={{
          backgroundColor: item.accent,
        }}
        className="absolute inset-x-0 top-0 h-[3px] origin-left"
      />

      {/* =====================================
          CONTRIBUTION ICON
      ===================================== */}

      <motion.div
        whileHover={
          reduceMotion
            ? {}
            : {
                rotate: -6,
                scale: 1.08,
              }
        }
        transition={{
          type: "spring",
          stiffness: 250,
          damping: 18,
        }}
        style={{
          color: item.color,
          backgroundColor: item.background,
        }}
        className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-lg sm:h-[54px] sm:w-[54px]"
      >

        <Icon
          size={27}
          strokeWidth={1.65}
          aria-hidden="true"
        />

        {/* ICON LIGHT REVEAL */}

        {!reduceMotion && (

          <motion.span
            aria-hidden="true"
            initial={{
              x: "-180%",
            }}
            whileInView={{
              x: "400%",
            }}
            viewport={{ once: true }}
            transition={{
              duration: 1.4,
              delay: 0.5 + index * 0.12,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute inset-y-0 left-0 w-[40%] skew-x-[-25deg] bg-linear-to-r from-transparent via-white/45 to-transparent"
          />

        )}

      </motion.div>

      {/* =====================================
          CONTRIBUTION TITLE
      ===================================== */}

      <h3
        className={`mt-4 font-extrabold text-[#193A70] ${
          isMarathi
            ? "font-marathi text-[16px] leading-[1.65] tracking-normal sm:text-[19px]"
            : "font-poppins text-[16px] leading-[1.4] tracking-[-0.02em] sm:text-[19px]"
        }`}
      >

        {t(item.title, item.titleMr)}

      </h3>

      {/* =====================================
          DESCRIPTION
      ===================================== */}

      <p
        className={`mt-2 text-[#59645C] ${
          isMarathi
            ? "text-[13px] leading-[1.9] tracking-normal sm:text-[14px]"
            : "text-[13px] leading-[1.75] sm:text-[14px]"
        }`}
      >

        {t(
          item.description,
          item.descriptionMr
        )}

      </p>

      {/* BOTTOM ACCENT */}

      <div className="mt-auto pt-5">

        <span
          aria-hidden="true"
          style={{
            backgroundColor: item.accent,
          }}
          className="block h-[2px] w-7 rounded-full transition-all duration-500 group-hover:w-12 motion-reduce:transition-none"
        />

      </div>

    </motion.article>
  );
}

/* =========================================
   SUPPORT INITIATIVE BUTTON
========================================= */

function SupportButton({ t, reduceMotion }) {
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
        duration: reduceMotion ? 0 : 0.75,
        delay: reduceMotion ? 0 : 0.2,
        ease,
      }}
      className="mt-6 flex justify-center sm:mt-8"
    >

      <motion.div
        whileHover={
          reduceMotion ? {} : { y: -3 }
        }
        whileTap={
          reduceMotion ? {} : { scale: 0.97 }
        }
        transition={{
          type: "spring",
          stiffness: 280,
          damping: 20,
        }}
        className="w-full sm:w-auto"
      >

        <Link
          to="/contact"
          className="group relative isolate inline-flex min-h-[50px] w-full items-center justify-center gap-6 overflow-hidden rounded-md bg-linear-to-r from-[#063B24] via-[#07552B] to-[#218448] px-6 py-3.5 text-[14px] font-bold text-white shadow-[0_6px_20px_rgba(7,85,43,0.15)] transition-shadow duration-300 hover:shadow-[0_8px_28px_rgba(7,85,43,0.25)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#07552B] sm:min-w-[240px]"
        >

          <span>
            {t(
              "Support This Initiative",
              "या उपक्रमाला सहाय्य करा"
            )}
          </span>

          <ArrowUpRight
            size={20}
            strokeWidth={1.9}
            aria-hidden="true"
            className="shrink-0 text-[#FFD54A] transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
          />

          {/* BUTTON SHINE */}

          {!reduceMotion && (

            <motion.span
              aria-hidden="true"
              initial={{
                x: "-180%",
              }}
              whileInView={{
                x: "450%",
              }}
              viewport={{ once: true }}
              transition={{
                duration: 1.8,
                delay: 0.7,
                ease: "easeInOut",
              }}
              className="pointer-events-none absolute inset-y-0 left-0 -z-10 w-[35%] skew-x-[-25deg] bg-linear-to-r from-transparent via-white/20 to-transparent"
            />

          )}

        </Link>

      </motion.div>

    </motion.div>
  );
}

/* =========================================
   MAIN CONTRIBUTION SECTION
========================================= */

export default function HowToContribute() {
  const { t, language } = useLanguage();

  const isMarathi = language === "mr";
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="how-to-contribute"
      lang={language}
      aria-labelledby="contribute-heading"
      className={`relative isolate w-full overflow-hidden bg-[#F5F8F2] ${
        isMarathi
          ? "font-marathi"
          : "font-inter"
      }`}
    >

      {/* SUBTLE BACKGROUND SHADING */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-white via-[#F5F8F2] to-[#EDF3E9]"
      />

      <div className="mx-auto w-full max-w-[1440px] px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12 xl:px-16">

        {/* =====================================
            SECTION HEADER
        ===================================== */}

        <motion.div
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
            amount: 0.2,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
            ease,
          }}
          className="mx-auto max-w-[1000px] text-center"
        >

          {/* SMALL HEADING */}

          <div className="mb-3 flex items-center justify-center gap-2.5">

            <span
              aria-hidden="true"
              className="h-[2px] w-6 bg-[#F59E0B]"
            />

            <span
              className={`font-extrabold text-[#A96D15] ${
                isMarathi
                  ? "text-[12px] leading-[1.7] tracking-normal"
                  : "text-[11px] uppercase tracking-[1.8px]"
              }`}
            >

              {t(
                "How You Can Contribute",
                "तुम्ही कसे योगदान देऊ शकता?"
              )}

            </span>

            <span
              aria-hidden="true"
              className="h-[2px] w-6 bg-[#F59E0B]"
            />

          </div>

          {/* MAIN HEADING */}

          <h2
            id="contribute-heading"
            className={`${
              isMarathi
                ? "font-marathi text-[clamp(26px,2.8vw,38px)] font-extrabold leading-[1.45] tracking-normal"
                : "font-poppins text-[clamp(28px,3vw,42px)] font-extrabold leading-[1.2] tracking-[-0.03em]"
            }`}
          >

            <span className="text-[#193A70]">

              {t(
                "Help Us Shape",
                "उज्ज्वल उद्या घडवण्यासाठी"
              )}

            </span>

            {" "}

            <span className="text-[#218448]">

              {t(
                "a Better Tomorrow",
                "आम्हाला साथ द्या"
              )}

            </span>

          </h2>

          {/* ANIMATED ACCENT */}

          <motion.span
            aria-hidden="true"
            initial={{
              scaleX: reduceMotion ? 1 : 0,
            }}
            whileInView={{
              scaleX: 1,
            }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 0.85,
              delay: reduceMotion ? 0 : 0.2,
              ease,
            }}
            className="mx-auto mt-4 block h-[3px] w-10 origin-center rounded-full bg-[#F59E0B]"
          />

        </motion.div>

        {/* =====================================
            CONNECTED CONTRIBUTION PANEL
        ===================================== */}

        <div className="mt-7 overflow-hidden rounded-lg border border-[#DCE5D8] bg-[#DCE5D8] shadow-[0_6px_25px_rgba(7,85,43,0.04)] sm:mt-9">

          <div className="grid grid-cols-2 items-stretch gap-px lg:grid-cols-4">

            {contributionOptions.map((item, index) => (

              <ContributionCard
                key={item.id}
                item={item}
                index={index}
                t={t}
                isMarathi={isMarathi}
                reduceMotion={reduceMotion}
              />

            ))}

          </div>

        </div>

        {/* =====================================
            SUPPORT THIS INITIATIVE CTA
        ===================================== */}

        <SupportButton
          t={t}
          reduceMotion={reduceMotion}
        />

      </div>

    </section>
  );
}
