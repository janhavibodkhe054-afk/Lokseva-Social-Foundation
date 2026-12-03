
import React, { useState } from "react";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import { Link } from "react-router-dom";

import {
  ChevronRight,
  GraduationCap,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";

const ease = [0.22, 1, 0.36, 1];

const HERO_IMAGE = "https://www.adventurevolunteer.org/en/wp-content/uploads/2025/04/beneficios-voluntariado-768x575-1.jpg";

/* =========================================
   PANORAMIC HERO IMAGE
========================================= */

function FutureHeroImage({ t, reduceMotion }) {
  const [imageError, setImageError] = useState(false);

  return (
    <motion.div
      initial={{
        opacity: reduceMotion ? 1 : 0,
        y: reduceMotion ? 0 : 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.9,
        delay: reduceMotion ? 0 : 0.25,
        ease,
      }}
      className="relative w-full"
    >

      {/* MAIN LANDSCAPE IMAGE */}

      <div className="group relative isolate h-[215px] w-full overflow-hidden rounded-t-md bg-[#DCE8D0] sm:h-[280px] md:h-[310px] lg:h-[340px] xl:h-[370px]">

        {!imageError ? (

          <motion.img
            src={HERO_IMAGE}
            alt={t(
              "Education and a brighter future for children",
              "शिक्षण आणि मुलांचे उज्ज्वल भविष्य"
            )}
            fetchPriority="high"
            decoding="async"
            draggable={false}
            onError={() => setImageError(true)}
            initial={{
              scale: reduceMotion ? 1 : 1.08,
            }}
            animate={{
              scale: 1,
            }}
            transition={{
              duration: reduceMotion ? 0 : 2.4,
              ease,
            }}
            className="absolute inset-0 h-full w-full object-cover object-[center_45%]"
          />

        ) : (

          <div className="flex h-full w-full items-center justify-center bg-[#DCE8D0] text-[#8BA683]">

            <GraduationCap
              size={70}
              strokeWidth={1.2}
              aria-hidden="true"
            />

          </div>

        )}

        {/* SUBTLE IMAGE SHADING */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/10 via-transparent to-transparent"
        />

        {/* =====================================
            CINEMATIC CURTAIN REVEAL
        ===================================== */}

        {!reduceMotion && (

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 flex overflow-hidden"
          >

            {/* LEFT CURTAIN */}

            <motion.div
              initial={{ x: "0%" }}
              animate={{ x: "-101%" }}
              transition={{
                duration: 1.35,
                delay: 0.2,
                ease,
              }}
              className="h-full w-1/2 bg-[#E5EFDC]"
            />

            {/* RIGHT CURTAIN */}

            <motion.div
              initial={{ x: "0%" }}
              animate={{ x: "101%" }}
              transition={{
                duration: 1.35,
                delay: 0.2,
                ease,
              }}
              className="h-full w-1/2 bg-[#E5EFDC]"
            />

          </div>

        )}

      </div>

      {/* =====================================
          FOUNDATION BRAND COLOUR STRIP
      ===================================== */}

      <div
        aria-hidden="true"
        className="grid h-[4px] w-full grid-cols-4 overflow-hidden rounded-b-md"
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
            animate={{
              scaleX: 1,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.7,
              delay: reduceMotion
                ? 0
                : 0.7 + index * 0.12,
              ease,
            }}
            style={{
              backgroundColor: color,
            }}
            className="origin-left"
          />

        ))}

      </div>

    </motion.div>
  );
}

/* =========================================
   MAIN FUTURE PROJECTS HERO
========================================= */

export default function FutureProjectsHero() {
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
      y: reduceMotion ? 0 : 18,
    },

    visible: {
      opacity: 1,
      y: 0,

      transition: {
        duration: reduceMotion ? 0 : 0.85,
        ease,
      },
    },
  };

  return (
    <section
      id="future-projects-hero"
      lang={language}
      aria-labelledby="future-projects-heading"
      className={`relative isolate w-full overflow-hidden bg-[#F4F8EF] ${
        isMarathi ? "font-marathi" : "font-inter"
      }`}
    >

      {/* SOFT BACKGROUND GRADIENT */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-[#F4F8EF] via-[#F8FAF6] to-white"
      />

      <div className="mx-auto w-full max-w-[1600px] px-4 pb-4 pt-7 sm:px-7 sm:pb-6 sm:pt-9 lg:px-10 lg:pb-8 lg:pt-10 xl:px-14">

        {/* =====================================
            CENTER ALIGNED HERO CONTENT
        ===================================== */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mx-auto max-w-[1100px] text-center"
        >

          {/* BREADCRUMB */}

          <motion.nav
            variants={itemVariants}
            aria-label={t(
              "Breadcrumb",
              "पृष्ठ मार्गदर्शक"
            )}
            className="mb-4 sm:mb-5"
          >

            <ol className="flex flex-wrap items-center justify-center gap-2 text-[12px] font-medium sm:text-[13px]">

              <li>

                <Link
                  to="/"
                  className="text-[#647165] transition-colors duration-300 hover:text-[#07552B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#07552B]"
                >

                  {t("Home", "मुख्यपृष्ठ")}

                </Link>

              </li>

              <li aria-hidden="true">

                <ChevronRight
                  size={14}
                  strokeWidth={1.7}
                  className="text-[#9AA995]"
                />

              </li>

              <li
                aria-current="page"
                className="font-semibold text-[#07552B]"
              >

                {t(
                  "Future Projects",
                  "भावी उपक्रम"
                )}

              </li>

            </ol>

          </motion.nav>

          {/* GOLDEN ACCENT LINE */}

          <motion.div
            aria-hidden="true"
            initial={{
              scaleX: reduceMotion ? 1 : 0,
            }}
            animate={{
              scaleX: 1,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.8,
              ease,
            }}
            className="mx-auto mb-4 h-[3px] w-10 origin-center rounded-full bg-[#F59E0B]"
          />

          {/* =====================================
              MAIN HEADING
          ===================================== */}

          <motion.h1
            id="future-projects-heading"
            variants={itemVariants}
            className={`${
              isMarathi
                ? "font-marathi text-[clamp(30px,3.3vw,46px)] font-extrabold leading-[1.45] tracking-normal"
                : "font-poppins text-[clamp(32px,3.6vw,52px)] font-black leading-[1.14] tracking-[-0.03em]"
            }`}
          >

            <span className="text-[#193A70]">

              {t(
                "Building a",
                "उज्ज्वल भविष्याची"
              )}

            </span>

            {" "}

            <span className="text-[#218448]">

              {t(
                "Brighter Future",
                "वाटचाल"
              )}

            </span>

          </motion.h1>

          {/* =====================================
              SUBHEADING
          ===================================== */}

          <motion.p
            variants={itemVariants}
            className={`mx-auto mt-3 max-w-[750px] px-2 font-medium text-[#536453] ${
              isMarathi
                ? "text-[14px] leading-[1.9] tracking-normal sm:text-[15px]"
                : "text-[14px] leading-[1.8] sm:text-[16px]"
            }`}
          >

            {t(
              "Empowering Young Minds. Transforming Tomorrow.",

              "बालमनांना सक्षम बनवून उज्ज्वल उद्या घडवणे."
            )}

          </motion.p>

        </motion.div>

        {/* =====================================
            FULL WIDTH PANORAMIC PHOTO
        ===================================== */}

        <div className="mt-6 sm:mt-7 lg:mt-8">

          <FutureHeroImage
            t={t}
            reduceMotion={reduceMotion}
          />

        </div>

      </div>

    </section>
  );
}
