
import React from "react";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import {
  HeartHandshake,
  ShieldCheck,
  Scale,
  Sprout,
  Users,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";

const ease = [0.22, 1, 0.36, 1];

/* =========================================
   CORE VALUES DATA
========================================= */

const coreValues = [
  {
    id: "compassion",
    title: "Compassion",
    titleMr: "माणुसकी",

    description:
      "Understanding and responding to the needs of society with empathy.",

    descriptionMr:
      "समाजाच्या गरजा संवेदनशीलतेने समजून घेऊन त्यांना सहानुभूतीपूर्वक प्रतिसाद देणे.",

    icon: HeartHandshake,
    color: "#B96919",
    background: "#FFE5CF",
  },

  {
    id: "integrity",
    title: "Integrity",
    titleMr: "प्रामाणिकपणा",

    description:
      "Acting with honesty, responsibility and ethical commitment.",

    descriptionMr:
      "प्रामाणिकपणा, जबाबदारी आणि नैतिक मूल्यांची बांधिलकी जपत कार्य करणे.",

    icon: ShieldCheck,
    color: "#193A70",
    background: "#DEE8F8",
  },

  {
    id: "equality",
    title: "Equality",
    titleMr: "समानता",

    description:
      "Respecting every individual and promoting inclusive opportunities.",

    descriptionMr:
      "प्रत्येक व्यक्तीचा आदर करणे आणि सर्वसमावेशक संधींना प्रोत्साहन देणे.",

    icon: Scale,
    color: "#946800",
    background: "#FFF0BA",
  },

  {
    id: "sustainability",
    title: "Sustainability",
    titleMr: "शाश्वत विकास",

    description:
      "Working towards long-term social and environmental well-being.",

    descriptionMr:
      "दीर्घकालीन सामाजिक आणि पर्यावरणीय कल्याणासाठी कार्य करणे.",

    icon: Sprout,
    color: "#218448",
    background: "#DDEED6",
  },

  {
    id: "collaboration",
    title: "Collaboration",
    titleMr: "सहकार्य",

    description:
      "Bringing people together to achieve shared social goals.",

    descriptionMr:
      "सामायिक सामाजिक उद्दिष्टे साध्य करण्यासाठी लोकांना एकत्र आणणे.",

    icon: Users,
    color: "#326CAB",
    background: "#DFEDF8",
  },
];

/* =========================================
   INDIVIDUAL VALUE
========================================= */

function ValueItem({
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
      className={`group relative z-10 flex min-w-0 flex-col items-center px-2 py-3 text-center sm:px-4 lg:py-0 ${
        index === 4
          ? "col-span-2 sm:col-span-1"
          : ""
      }`}
    >

      {/* =====================================
          CIRCULAR ICON NODE
      ===================================== */}

      <div
        style={{
          borderColor: `${item.color}35`,
        }}
        className="relative flex h-[78px] w-[78px] items-center justify-center rounded-full border bg-[#F8FAF6] sm:h-[88px] sm:w-[88px]"
      >

        {/* ANIMATED OUTER RING */}

        <motion.svg
          viewBox="0 0 100 100"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
        >

          <motion.circle
            cx="50"
            cy="50"
            r="48"
            fill="none"
            stroke={item.color}
            strokeWidth="1.5"
            strokeLinecap="round"
            initial={{
              pathLength: reduceMotion ? 1 : 0,
            }}
            whileInView={{
              pathLength: 1,
            }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 1.5,
              delay: reduceMotion
                ? 0
                : index * 0.15,
              ease,
            }}
          />

        </motion.svg>

        {/* MAIN ICON */}

        <motion.div
          whileHover={
            reduceMotion
              ? {}
              : {
                  scale: 1.1,
                  rotate: -6,
                }
          }
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 18,
          }}
          style={{
            backgroundColor: item.background,
            color: item.color,
          }}
          className="relative flex h-[62px] w-[62px] items-center justify-center overflow-hidden rounded-full sm:h-[70px] sm:w-[70px]"
        >

          <Icon
            size={32}
            strokeWidth={1.65}
            aria-hidden="true"
            className="h-7 w-7 sm:h-8 sm:w-8"
          />

          {/* LIGHT SWEEP */}

          {!reduceMotion && (

            <motion.span
              aria-hidden="true"
              initial={{
                x: "-180%",
              }}
              whileInView={{
                x: "350%",
              }}
              viewport={{ once: true }}
              transition={{
                duration: 1.3,
                delay: 0.6 + index * 0.15,
                ease: "easeInOut",
              }}
              className="pointer-events-none absolute inset-y-0 left-0 w-[45%] skew-x-[-25deg] bg-linear-to-r from-transparent via-white/45 to-transparent"
            />

          )}

        </motion.div>

      </div>

      {/* =====================================
          CONNECTING STEM
      ===================================== */}

      <motion.div
        aria-hidden="true"
        initial={{
          scaleY: reduceMotion ? 1 : 0,
        }}
        whileInView={{
          scaleY: 1,
        }}
        viewport={{ once: true }}
        transition={{
          duration: reduceMotion ? 0 : 0.6,
          delay: reduceMotion
            ? 0
            : 0.2 + index * 0.12,
        }}
        style={{
          backgroundColor: `${item.color}45`,
        }}
        className="h-4 w-px origin-top sm:h-5"
      />

      {/* SMALL CONNECTION DOT */}

      <span
        aria-hidden="true"
        style={{
          backgroundColor: item.color,
        }}
        className="h-[5px] w-[5px] rounded-full"
      />

      {/* =====================================
          VALUE TITLE
      ===================================== */}

      <h3
        style={{
          color: item.color,
        }}
        className={`mt-3 font-extrabold ${
          isMarathi
            ? "font-marathi text-[18px] leading-[1.6] tracking-normal sm:text-[20px]"
            : "font-poppins text-[18px] leading-[1.35] tracking-[-0.025em] xl:text-[21px]"
        }`}
      >

        {t(
          item.title,
          item.titleMr
        )}

      </h3>

      {/* =====================================
          DESCRIPTION
      ===================================== */}

      <p
        className={`mt-2 max-w-[260px] text-[#59645C] ${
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

      {/* HOVER ACCENT */}

      <div
        aria-hidden="true"
        className="mt-4 h-[2px] w-7 overflow-hidden rounded-full"
      >

        <span
          style={{
            backgroundColor: item.color,
          }}
          className="block h-full w-full origin-center scale-x-0 transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none"
        />

      </div>

    </motion.article>
  );
}

/* =========================================
   HORIZONTAL CONNECTION LINE
========================================= */

function ConnectionLine({
  reduceMotion,
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-[10%] top-[44px] hidden h-[2px] lg:block"
    >

      {/* BASE LINE */}

      <div className="absolute inset-0 bg-[#D5E0D1]" />

      {/* ANIMATED COLOUR CONNECTION */}

      <motion.div
        initial={{
          scaleX: reduceMotion ? 1 : 0,
        }}
        whileInView={{
          scaleX: 1,
        }}
        viewport={{ once: true }}
        transition={{
          duration: reduceMotion ? 0 : 2,
          ease,
        }}
        className="absolute inset-0 origin-left bg-linear-to-r from-[#F59E0B] via-[#218448] to-[#193A70]"
      />

      {/* MOVING CONNECTION DOT */}

      {!reduceMotion && (

        <motion.span
          initial={{
            left: "0%",
            opacity: 0,
          }}
          whileInView={{
            left: ["0%", "100%"],
            opacity: [0, 1, 1, 0],
          }}
          viewport={{ once: true }}
          transition={{
            duration: 4,
            delay: 0.5,
            ease: "linear",
          }}
          className="absolute top-1/2 h-[7px] w-[7px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F59E0B] shadow-[0_0_8px_rgba(245,158,11,0.5)]"
        />

      )}

    </div>
  );
}

/* =========================================
   MAIN CORE VALUES SECTION
========================================= */

export default function CoreValues() {
  const { t, language } = useLanguage();

  const isMarathi = language === "mr";
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="core-values"
      lang={language}
      aria-labelledby="core-values-heading"
      className={`relative isolate w-full overflow-hidden bg-[#F8FAF6] ${
        isMarathi
          ? "font-marathi"
          : "font-inter"
      }`}
    >

      <div className="mx-auto w-full max-w-[1440px] px-5 py-9 sm:px-8 sm:py-11 lg:px-12 lg:py-12 xl:px-16">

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
            duration: reduceMotion ? 0 : 0.8,
            ease,
          }}
          className="mx-auto max-w-[950px] text-center"
        >

          <h2
            id="core-values-heading"
            className={`${
              isMarathi
                ? "font-marathi text-[clamp(28px,3vw,40px)] font-extrabold leading-[1.45] tracking-normal"
                : "font-poppins text-[clamp(28px,3.2vw,44px)] font-extrabold leading-[1.2] tracking-[-0.03em]"
            }`}
          >

            <span className="text-[#193A70]">

              {t(
                "Principles That",
                "आमच्या कार्याला"
              )}

            </span>

            {" "}

            <span className="text-[#218448]">

              {t(
                "Guide Our Work",
                "दिशा देणारी मूल्ये"
              )}

            </span>

          </h2>

          {/* HEADING ACCENT */}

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
              duration: reduceMotion ? 0 : 0.8,
              delay: reduceMotion ? 0 : 0.2,
              ease,
            }}
            className="mx-auto mt-4 h-[3px] w-11 origin-center rounded-full bg-[#F59E0B]"
          />

        </motion.div>

        {/* =====================================
            CONNECTED VALUES DIAGRAM
        ===================================== */}

        <div className="relative mt-7 sm:mt-9 lg:mt-10">

          <ConnectionLine
            reduceMotion={reduceMotion}
          />

          <div className="relative grid grid-cols-2 gap-x-2 gap-y-5 sm:grid-cols-3 sm:gap-x-4 lg:grid-cols-5 lg:gap-x-3 xl:gap-x-5">

            {coreValues.map((item, index) => (

              <ValueItem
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

      </div>

    </section>
  );
}
