
import React from "react";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import { Link } from "react-router-dom";

import { ChevronRight } from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";

const ease = [0.22, 1, 0.36, 1];

/* =====================================
   INITIATIVE IMAGES
===================================== */

const heroImages = [
  {
    id: "plantation",
    image: "https://www.cry.org/wp-content/uploads/child-rights.jpg",
    alt: "Tree Plantation Drive",
    altMr: "वृक्षारोपण अभियान",
    position: "center",
  },
  {
    id: "blood-donation",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgtWO7WhsylaKmSKwRHlMefte-HKgyZgAXlDhZFs4tTg&s=10",
    alt: "Blood Donation Camp",
    altMr: "रक्तदान शिबिर",
    position: "center",
  },
  {
    id: "education",
    image: "https://img.magnific.com/free-photo/people-planting-tree-countryside_23-2149401191.jpg?semt=ais_hybrid&w=740&q=80",
    alt: "Educational Book Distribution",
    altMr: "शैक्षणिक पुस्तक वाटप",
    position: "center",
  },
];

/* =====================================
   DIAGONAL IMAGE PANELS
===================================== */

function InitiativeImages({ t, reduceMotion }) {
  return (
    <div className="relative h-[210px] w-full overflow-hidden sm:h-[280px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[57%]">

      {/* DIAGONAL PHOTO TRACK */}

      <div className="relative -ml-[8%] flex h-full w-[116%] -skew-x-[12deg] gap-1.5 sm:gap-2 lg:ml-0 lg:w-[110%]">

        {heroImages.map((item, index) => (

          <motion.div
            key={item.id}
            initial={{
              opacity: reduceMotion ? 1 : 0,
              y: reduceMotion
                ? 0
                : index % 2 === 0
                  ? "-100%"
                  : "100%",
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: reduceMotion ? 0 : 1.25,
              delay: reduceMotion
                ? 0
                : 0.15 + index * 0.15,
              ease,
            }}
            className="group relative min-w-0 flex-1 overflow-hidden bg-[#294B71]"
          >

            {/* PHOTO */}

            <div className="absolute inset-y-0 -left-[35%] w-[170%] skew-x-[12deg]">

              <motion.img
                src={item.image}
                alt={t(item.alt, item.altMr)}
                fetchPriority={
                  index === 0 ? "high" : "auto"
                }
                decoding="async"
                draggable={false}
                initial={{
                  scale: reduceMotion ? 1 : 1.12,
                }}
                animate={{
                  scale: 1,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 2.2,
                  delay: reduceMotion ? 0 : 0.3,
                  ease,
                }}
                style={{
                  objectPosition: item.position,
                }}
                className="h-full w-full select-none object-cover transition-[filter] duration-500 brightness-[0.92] group-hover:brightness-110"
              />

            </div>

            {/* SUBTLE IMAGE OVERLAY */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#102C54]/25 via-transparent to-transparent"
            />

            {/* ANIMATED LIGHT SWEEP */}

            {!reduceMotion && (

              <motion.span
                aria-hidden="true"
                initial={{
                  x: "-200%",
                }}
                animate={{
                  x: "400%",
                }}
                transition={{
                  duration: 1.6,
                  delay: 1.4 + index * 0.2,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute inset-y-0 left-0 w-[45%] bg-linear-to-r from-transparent via-white/20 to-transparent"
              />

            )}

          </motion.div>

        ))}

      </div>

    </div>
  );
}

/* =====================================
   MAIN INITIATIVES HERO
===================================== */

export default function InitiativesHero() {
  const { t, language } = useLanguage();

  const isMarathi = language === "mr";
  const reduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},

    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.13,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: reduceMotion ? 1 : 0,
      y: reduceMotion ? 0 : 22,
    },

    visible: {
      opacity: 1,
      y: 0,

      transition: {
        duration: reduceMotion ? 0 : 0.8,
        ease,
      },
    },
  };

  return (
    <section
      id="initiatives-hero"
      lang={language}
      aria-labelledby="initiatives-hero-heading"
      className={`relative isolate w-full overflow-hidden bg-[#102C54] ${
        isMarathi
          ? "font-marathi"
          : "font-inter"
      }`}
    >

      {/* SUBTLE BACKGROUND SHADING */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-br from-[#102C54] to-[#214779]"
      />

      {/* =====================================
          MAIN HERO CONTENT
      ===================================== */}

      <div className="relative mx-auto flex w-full max-w-[1600px] flex-col justify-center px-5 pb-7 pt-8 sm:px-8 sm:py-10 lg:min-h-[330px] lg:px-12 lg:py-12 xl:min-h-[370px] xl:px-16">

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 w-full min-w-0 lg:max-w-[43%]"
        >

          {/* =====================================
              BREADCRUMB
          ===================================== */}

          <motion.nav
            variants={itemVariants}
            aria-label={t(
              "Breadcrumb",
              "पृष्ठ मार्गदर्शक"
            )}
            className="mb-5 sm:mb-6"
          >

            <ol className="flex flex-wrap items-center gap-2 text-[12px] font-medium sm:text-[13px]">

              <li>

                <Link
                  to="/"
                  className="text-white/75 transition-colors duration-300 hover:text-[#FFD54A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD54A]"
                >

                  {t("Home", "मुख्यपृष्ठ")}

                </Link>

              </li>

              <li aria-hidden="true">

                <ChevronRight
                  size={14}
                  className="text-white/40"
                />

              </li>

              <li
                aria-current="page"
                className="font-semibold text-[#FFD54A]"
              >

                {t(
                  "Our Initiatives",
                  "आमचे उपक्रम"
                )}

              </li>

            </ol>

          </motion.nav>

          {/* ANIMATED ORANGE LINE */}

          <motion.span
            initial={{
              scaleX: reduceMotion ? 1 : 0,
            }}
            animate={{
              scaleX: 1,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.9,
              ease,
            }}
            aria-hidden="true"
            className="mb-4 block h-[3px] w-10 origin-left rounded-full bg-[#F59E0B]"
          />

          {/* =====================================
              MAIN HEADING
          ===================================== */}

          <h1
            id="initiatives-hero-heading"
            className={`${
              isMarathi
                ? "font-marathi text-[clamp(32px,3.8vw,52px)] font-extrabold leading-[1.45] tracking-normal"
                : "font-poppins text-[clamp(32px,3.6vw,52px)] font-black leading-[1.14] tracking-[-0.03em]"
            }`}
          >

            <span className="block overflow-hidden py-1">

              <motion.span
                initial={{
                  y: reduceMotion ? 0 : "110%",
                }}
                animate={{
                  y: 0,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 1,
                  delay: reduceMotion ? 0 : 0.15,
                  ease,
                }}
                className="block text-white"
              >

                {t("Our", "आमचे")}

              </motion.span>

            </span>

            <span className="block overflow-hidden py-1">

              <motion.span
                initial={{
                  y: reduceMotion ? 0 : "110%",
                }}
                animate={{
                  y: 0,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 1.1,
                  delay: reduceMotion ? 0 : 0.28,
                  ease,
                }}
                className="block text-[#FFD54A]"
              >

                {t("Initiatives", "उपक्रम")}

              </motion.span>

            </span>

          </h1>

          {/* =====================================
              SUBHEADING
          ===================================== */}

          <motion.p
            variants={itemVariants}
            className={`mt-4 max-w-[380px] text-[14px] font-medium text-white/85 sm:text-[16px] ${
              isMarathi
                ? "leading-[1.9] tracking-normal"
                : "leading-[1.8]"
            }`}
          >

            {t(
              "Creating Positive Change Through Meaningful Action.",

              "अर्थपूर्ण कृतीतून सकारात्मक बदल घडवणे."
            )}

          </motion.p>

        </motion.div>

      </div>

      {/* =====================================
          ANIMATED PHOTO PANELS
      ===================================== */}

      <InitiativeImages
        t={t}
        reduceMotion={reduceMotion}
      />

      {/* =====================================
          BOTTOM BRAND COLOUR STRIP
      ===================================== */}

      <div
        aria-hidden="true"
        className="relative z-20 grid h-[4px] w-full grid-cols-4 overflow-hidden"
      >

        {[
          "#F59E0B",
          "#FFD54A",
          "#218448",
          "#397BC5",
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
                : 0.4 + index * 0.12,
              ease,
            }}
            style={{
              backgroundColor: color,
            }}
            className="origin-left"
          />

        ))}

      </div>

    </section>
  );
}
