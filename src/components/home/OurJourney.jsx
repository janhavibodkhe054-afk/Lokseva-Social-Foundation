
import React, { useEffect, useRef, useState } from "react";

import {
  motion,
  animate,
  useInView,
  useReducedMotion,
} from "framer-motion";

import {
  Landmark,
  Sprout,
  HeartHandshake,
  GraduationCap,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";

/* =========================================
   STATISTICS DATA
========================================= */

const statistics = [
  {
    value: 2026,
    label: "Year of Establishment",
    labelMr: "स्थापना वर्ष",
    icon: Landmark,
    countUp: false,
  },
  {
    value: 500,
    label: "Trees Planted",
    labelMr: "लावलेली झाडे",
    icon: Sprout,
    countUp: true,
  },
  {
    value: 3,
    label: "Social Initiatives Completed",
    labelMr: "पूर्ण झालेले सामाजिक उपक्रम",
    icon: HeartHandshake,
    countUp: true,
  },
  {
    value: 100,
    label: "Students – Future Support Goal",
    labelMr: "विद्यार्थ्यांना मदतीचे भावी उद्दिष्ट",
    icon: GraduationCap,
    countUp: true,
  },
];

const ease = [0.22, 1, 0.36, 1];

/* =========================================
   ANIMATED GRADIENT COUNTER
========================================= */

function AnimatedCounter({
  value,
  countUp,
  isMarathi,
}) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();

  const isInView = useInView(ref, {
    once: true,
    amount: 0.3,
  });

  const [count, setCount] = useState(
    countUp && !reduceMotion ? 0 : value
  );

  const [isCounting, setIsCounting] = useState(false);

  useEffect(() => {
    if (!countUp || reduceMotion) {
      setCount(value);
      setIsCounting(false);
      return;
    }

    if (!isInView) return;

    setIsCounting(true);

    const controls = animate(0, value, {
      duration: 2.4,
      ease: [0.16, 1, 0.3, 1],

      onUpdate: (latest) => {
        setCount(Math.round(latest));
      },

      onComplete: () => {
        setCount(value);
        setIsCounting(false);
      },
    });

    return () => controls.stop();
  }, [value, countUp, isInView, reduceMotion]);

  const formatNumber = (number) =>
    isMarathi
      ? new Intl.NumberFormat(
          "mr-IN-u-nu-deva",
          { useGrouping: false }
        ).format(number)
      : number;

  return (
    <span ref={ref} className="block">

      {/* ANIMATED NUMBER SHADING */}

      <motion.span
        aria-hidden="true"
        initial={{
          backgroundPosition: "0% 50%",
        }}
        animate={{
          backgroundPosition: reduceMotion
            ? "50% 50%"
            : ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{
          duration: reduceMotion
            ? 0
            : isCounting
              ? 1.2
              : 5,
          repeat: reduceMotion ? 0 : Infinity,
          ease: "easeInOut",
        }}
        style={{
          backgroundImage:
            "linear-gradient(110deg, #76A5ED 0%, #C6DEFF 25%, #FFFFFF 48%, #A8CBFF 70%, #76A5ED 100%)",

          backgroundSize: "250% 100%",
          backgroundClip: "text",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
        className="inline-block tabular-nums"
      >
        {formatNumber(count)}
      </motion.span>

      <span className="sr-only">
        {formatNumber(value)}
      </span>

    </span>
  );
}

/* =========================================
   INDIVIDUAL IMPACT BLOCK
========================================= */

function ImpactBlock({
  stat,
  index,
  isMarathi,
  t,
  reduceMotion,
}) {
  const Icon = stat.icon;

  return (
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
        duration: reduceMotion ? 0 : 0.75,
        delay: reduceMotion ? 0 : index * 0.12,
        ease,
      }}
      className={`group relative flex min-w-0 flex-col items-center justify-center gap-2.5 px-3 py-5 text-center sm:flex-row sm:justify-start sm:gap-4 sm:px-5 sm:text-left lg:py-3 ${
        index % 2 === 0
          ? "border-r border-white/15"
          : ""
      } ${
        index < 3
          ? "lg:border-r lg:border-white/15"
          : ""
      } ${
        index < 2
          ? "border-b border-white/15 lg:border-b-0"
          : ""
      }`}
    >

      {/* =====================================
          MINIMAL ANIMATED ICON
      ===================================== */}

      <motion.div
        whileHover={
          reduceMotion
            ? {}
            : {
                y: -3,
                scale: 1.08,
              }
        }
        transition={{
          type: "spring",
          stiffness: 280,
          damping: 18,
        }}
        className="relative flex h-[45px] w-[45px] shrink-0 items-center justify-center rounded-full border border-[#C6DEFF]/20 bg-white/[0.05] transition-colors duration-500 group-hover:bg-white/10 sm:h-[56px] sm:w-[56px]"
      >

        <Icon
          aria-hidden="true"
          strokeWidth={1.5}
          className="h-[24px] w-[24px] text-[#C6DEFF] transition-colors duration-500 group-hover:text-white sm:h-[29px] sm:w-[29px]"
        />

      </motion.div>

      {/* =====================================
          NUMBER AND LABEL
      ===================================== */}

      <div className="min-w-0 flex-1">

        <div
          className={`text-[clamp(30px,2.8vw,42px)] font-extrabold text-white ${
            isMarathi
              ? "font-marathi leading-[1.35] tracking-normal"
              : "font-poppins leading-[1.15] tracking-[-0.035em]"
          }`}
        >

          <AnimatedCounter
            value={stat.value}
            countUp={stat.countUp}
            isMarathi={isMarathi}
          />

        </div>

        <p
          className={`mt-1.5 text-[12px] font-medium text-[#DCE6F5] sm:text-[13px] ${
            isMarathi
              ? "font-marathi leading-[1.75] tracking-normal"
              : "font-inter leading-[1.6]"
          }`}
        >

          {t(stat.label, stat.labelMr)}

        </p>

      </div>

    </motion.div>
  );
}

/* =========================================
   OUR JOURNEY SECTION
========================================= */

export default function OurJourney() {
  const { t, language } = useLanguage();

  const isMarathi = language === "mr";
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="our-journey"
      lang={language}
      aria-label={t(
        "Our Journey in Numbers",
        "आमची वाटचाल आकडेवारीत"
      )}
      className="relative isolate w-full overflow-hidden bg-[#142C50]"
    >

      {/* =====================================
          MAIN CONTAINER
      ===================================== */}

      <div className="mx-auto w-full max-w-[1440px] px-4 py-4 sm:px-8 sm:py-6 lg:px-12 lg:py-8">

        <div className="grid w-full grid-cols-2 lg:grid-cols-4">

          {statistics.map((stat, index) => (

            <ImpactBlock
              key={stat.label}
              stat={stat}
              index={index}
              isMarathi={isMarathi}
              t={t}
              reduceMotion={reduceMotion}
            />

          ))}

        </div>

      </div>

    </section>
  );
}
