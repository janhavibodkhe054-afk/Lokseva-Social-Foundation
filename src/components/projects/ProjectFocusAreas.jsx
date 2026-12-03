
import React from "react";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import {
  GraduationCap,
  Activity,
  Brain,
  Sprout,
  HeartHandshake,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";

const ease = [0.22, 1, 0.36, 1];

/* =====================================
   PROJECT FOCUS AREAS
===================================== */

const focusAreas = [
  {
    id: "education",

    title: "Educational Development",
    titleMr: "शैक्षणिक विकास",

    description:
      "Supporting access to learning resources and educational opportunities.",

    descriptionMr:
      "अभ्यास साहित्य आणि शैक्षणिक संधी उपलब्ध होण्यासाठी सहाय्य करणे.",

    icon: GraduationCap,

    color: "#946800",
    background: "#FFF0BC",
    border: "#EAD48D",
  },

  {
    id: "physical",

    title: "Physical Development",
    titleMr: "शारीरिक विकास",

    description:
      "Encouraging physical activities, fitness awareness and healthy habits.",

    descriptionMr:
      "शारीरिक उपक्रम, तंदुरुस्तीविषयी जागरूकता आणि आरोग्यदायी सवयींना प्रोत्साहन देणे.",

    icon: Activity,

    color: "#A95015",
    background: "#FFE4CD",
    border: "#EDC6A6",
  },

  {
    id: "mental",

    title: "Mental & Emotional Well-being",
    titleMr: "मानसिक आणि भावनिक स्वास्थ्य",

    description:
      "Promoting confidence, emotional resilience and positive personal growth.",

    descriptionMr:
      "आत्मविश्वास, भावनिक खंबीरपणा आणि सकारात्मक वैयक्तिक विकासाला प्रोत्साहन देणे.",

    icon: Brain,

    color: "#193A70",
    background: "#DFEAF9",
    border: "#C5D7EF",
  },

  {
    id: "holistic",

    title: "Holistic Development",
    titleMr: "सर्वांगीण विकास",

    description:
      "Encouraging essential life skills, positive values and overall personality development.",

    descriptionMr:
      "आवश्यक जीवनकौशल्ये, सकारात्मक मूल्ये आणि सर्वांगीण व्यक्तिमत्त्व विकासाला प्रोत्साहन देणे.",

    icon: Sprout,

    color: "#07552B",
    background: "#DDEED6",
    border: "#C5DCBC",
  },
];

/* =====================================
   CONNECTING DIAGRAM
===================================== */

function FocusConnection({ reduceMotion }) {
  return (
    <svg
      viewBox="0 0 800 75"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="hidden h-[65px] w-full lg:block"
    >

      {/* CENTRAL CONNECTION */}

      <motion.path
        d="M400 0 V30 H100 V75
           M400 30 H700 V75
           M300 30 V75
           M500 30 V75"
        fill="none"
        stroke="#BCCEB6"
        strokeWidth="1.7"
        vectorEffect="non-scaling-stroke"
        strokeLinecap="round"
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

      {/* ANIMATED CONNECTION DASHES */}

      {!reduceMotion && (

        <motion.path
          d="M400 0 V30 H100 V75
             M400 30 H700 V75
             M300 30 V75
             M500 30 V75"
          fill="none"
          stroke="#218448"
          strokeWidth="2"
          strokeDasharray="4 13"
          vectorEffect="non-scaling-stroke"
          initial={{
            strokeDashoffset: 70,
            opacity: 0,
          }}
          whileInView={{
            strokeDashoffset: 0,
            opacity: [0, 1, 1, 0],
          }}
          viewport={{ once: true }}
          transition={{
            duration: 2.8,
            delay: 0.5,
            ease: "linear",
          }}
        />

      )}

      {/* FOUR CONNECTION POINTS */}

      {focusAreas.map((item, index) => (

        <motion.circle
          key={item.id}
          cx={100 + index * 200}
          cy="69"
          r="4"
          fill={item.color}
          initial={{
            opacity: reduceMotion ? 1 : 0,
          }}
          whileInView={{
            opacity: 1,
          }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.5,
            delay: reduceMotion
              ? 0
              : 0.6 + index * 0.12,
          }}
        />

      ))}

    </svg>
  );
}

/* =====================================
   INDIVIDUAL FOCUS AREA
===================================== */

function FocusCard({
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
        duration: reduceMotion ? 0 : 0.75,
        delay: reduceMotion ? 0 : index * 0.12,
        ease,
      }}
      whileHover={
        reduceMotion ? {} : { y: -5 }
      }
      style={{
        backgroundColor: item.background,
        borderColor: item.border,
      }}
      className="group relative isolate flex min-w-0 flex-col overflow-hidden rounded-md border px-4 py-5 sm:px-5 sm:py-6 lg:px-6"
    >

      {/* ICON */}

      <motion.div
        whileHover={
          reduceMotion
            ? {}
            : {
                rotate: -7,
                scale: 1.08,
              }
        }
        style={{
          color: item.color,
        }}
        className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/65 sm:h-[56px] sm:w-[56px]"
      >

        <Icon
          size={29}
          strokeWidth={1.65}
          aria-hidden="true"
        />

      </motion.div>

      {/* TITLE */}

      <h3
        style={{
          color: item.color,
        }}
        className={`mt-4 font-extrabold ${
          isMarathi
            ? "font-marathi text-[16px] leading-[1.65] tracking-normal sm:text-[19px]"
            : "font-poppins text-[17px] leading-[1.4] tracking-[-0.02em] sm:text-[20px]"
        }`}
      >

        {t(item.title, item.titleMr)}

      </h3>

      {/* ACCENT LINE */}

      <span
        aria-hidden="true"
        style={{
          backgroundColor: item.color,
        }}
        className="my-3 h-[2px] w-7 rounded-full transition-all duration-500 group-hover:w-12"
      />

      {/* DESCRIPTION */}

      <p
        className={`text-[#46544B] ${
          isMarathi
            ? "text-[13px] leading-[1.9] tracking-normal sm:text-[14px]"
            : "text-[13px] leading-[1.8] sm:text-[14px]"
        }`}
      >

        {t(
          item.description,
          item.descriptionMr
        )}

      </p>

      {/* BOTTOM HOVER LINE */}

      <span
        aria-hidden="true"
        style={{
          backgroundColor: item.color,
        }}
        className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none"
      />

    </motion.article>
  );
}

/* =====================================
   MAIN PROJECT FOCUS AREAS
===================================== */

export default function ProjectFocusAreas() {
  const { t, language } = useLanguage();

  const isMarathi = language === "mr";
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="project-focus-areas"
      lang={language}
      aria-labelledby="project-focus-heading"
      className={`relative isolate w-full overflow-hidden bg-[#F6F8F4] ${
        isMarathi
          ? "font-marathi"
          : "font-inter"
      }`}
    >

      <div className="mx-auto w-full max-w-[1440px] px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12 xl:px-16">

        {/* SECTION HEADING */}

        <motion.div
          initial={{
            opacity: reduceMotion ? 1 : 0,
            y: reduceMotion ? 0 : 18,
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
          className="text-center"
        >

          <h2
            id="project-focus-heading"
            className={`${
              isMarathi
                ? "font-marathi text-[clamp(26px,2.8vw,38px)] font-extrabold leading-[1.45] tracking-normal"
                : "font-poppins text-[clamp(28px,3vw,42px)] font-extrabold leading-[1.2] tracking-[-0.03em]"
            }`}
          >

            <span className="text-[#193A70]">

              {t("Project", "उपक्रमाची")}

            </span>

            {" "}

            <span className="text-[#218448]">

              {t("Focus Areas", "प्रमुख कार्यक्षेत्रे")}

            </span>

          </h2>

          <span
            aria-hidden="true"
            className="mx-auto mt-3 block h-[3px] w-10 rounded-full bg-[#F59E0B]"
          />

        </motion.div>

        {/* CENTRAL DEVELOPMENT NODE */}

        <motion.div
          initial={{
            opacity: reduceMotion ? 1 : 0,
            scale: reduceMotion ? 1 : 0.9,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.75,
            ease,
          }}
          className="mx-auto mt-6 flex w-fit max-w-full items-center justify-center gap-3 rounded-md bg-[#193A70] px-5 py-3 text-center text-white sm:px-7 sm:py-3.5"
        >

          <HeartHandshake
            size={26}
            strokeWidth={1.7}
            aria-hidden="true"
            className="shrink-0 text-[#FFD54A]"
          />

          <span
            className={`font-bold ${
              isMarathi
                ? "font-marathi text-[14px] leading-[1.7] sm:text-[17px]"
                : "font-poppins text-[14px] sm:text-[17px]"
            }`}
          >

            {t(
              "Holistic Child Development",
              "मुलांचा सर्वांगीण विकास"
            )}

          </span>

        </motion.div>

        {/* DESKTOP CONNECTING DIAGRAM */}

        <FocusConnection
          reduceMotion={reduceMotion}
        />

        {/* MOBILE CONNECTOR */}

        <div
          aria-hidden="true"
          className="mx-auto h-5 w-px bg-[#BCCEB6] lg:hidden"
        />

        {/* FOUR FOCUS AREAS */}

        <div className="grid grid-cols-1 items-stretch gap-3 min-[480px]:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-0 lg:[&>article]:rounded-none lg:[&>article:first-child]:rounded-l-md lg:[&>article:last-child]:rounded-r-md">

          {focusAreas.map((item, index) => (

            <FocusCard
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

    </section>
  );
}
