
import React from "react";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import { useLanguage } from "../../context/LanguageContext";

const ease = [0.22, 1, 0.36, 1];

/* =========================================
   GALLERY HERO IMAGES
========================================= */

const galleryImages = [
  {
    id: "plantation",

    image: "https://5.imimg.com/data5/SELLER/Default/2026/7/627282361/TJ/WN/HU/83468596/tree-plantation-services.jpeg",

    alt: "Tree Plantation Initiative",
    altMr: "वृक्षारोपण उपक्रम",

    position: "center",
  },

  {
    id: "blood-donation",

    image: "https://static8.depositphotos.com/1031551/814/i/450/depositphotos_8140291-stock-photo-blood-is-taken.jpg",

    alt: "Blood Donation Camp",
    altMr: "रक्तदान शिबिर",

    position: "center",
  },

  {
    id: "education",

    image: "https://ik.imagekit.io/a4izklulj/images/2024/09/book-distribution-2023-pic-2_1725790960_XcixfjAhF.webp?tr=f-auto",

    alt: "Educational Book Distribution",
    altMr: "शैक्षणिक पुस्तक वाटप",

    position: "center",
  },
];

/* =========================================
   GALLERY IMAGE COMPONENT
========================================= */

function GalleryImage({
  item,
  index,
  t,
  reduceMotion,
  className = "",
}) {
  return (
    <motion.div
      initial={{
        opacity: reduceMotion ? 1 : 0,
        y: reduceMotion ? 0 : 25,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.85,
        delay: reduceMotion ? 0 : index * 0.15,
        ease,
      }}
      className={`group relative isolate min-w-0 overflow-hidden rounded-lg bg-[#DCE7D5] ${className}`}
    >

      <motion.div
        initial={
          reduceMotion
            ? false
            : {
                clipPath: "inset(0 0 100% 0)",
              }
        }
        animate={{
          clipPath: "inset(0 0 0 0)",
        }}
        transition={{
          duration: reduceMotion ? 0 : 1.15,
          delay: reduceMotion ? 0 : index * 0.12,
          ease,
        }}
        className="absolute inset-0"
      >

        <img
          src={item.image}
          alt={t(item.alt, item.altMr)}
          fetchPriority={index === 0 ? "high" : "auto"}
          decoding="async"
          draggable={false}
          style={{
            objectPosition: item.position,
          }}
          className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out motion-safe:group-hover:scale-110"
        />

      </motion.div>

      {/* SUBTLE IMAGE SHADING */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-black/[0.03] transition-colors duration-500 group-hover:bg-transparent"
      />

    </motion.div>
  );
}

/* =========================================
   MAIN GALLERY HERO
========================================= */

export default function GalleryHero() {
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
      y: reduceMotion ? 0 : 24,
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
      id="gallery-hero"
      lang={language}
      aria-labelledby="gallery-hero-heading"
      className={`relative isolate w-full overflow-hidden bg-[#F1F5EC] ${
        isMarathi
          ? "font-marathi"
          : "font-inter"
      }`}
    >

      {/* RIGHT SIDE BACKGROUND */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-[35%] bg-[#E3EDDC] lg:block"
      />

      {/* =====================================
          MAIN CONTAINER
      ===================================== */}

      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-7 px-5 py-9 sm:px-8 sm:py-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12 lg:px-12 lg:py-11 xl:gap-16 xl:px-16">

        {/* =====================================
            LEFT SIDE CONTENT
        ===================================== */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="min-w-0"
        >

          {/* SMALL HEADING */}

          <motion.div
            variants={itemVariants}
            className="mb-4 flex items-center gap-3"
          >

            <motion.span
              initial={{
                scaleX: reduceMotion ? 1 : 0,
              }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: reduceMotion ? 0 : 0.8,
                ease,
              }}
              aria-hidden="true"
              className="h-[3px] w-8 origin-left rounded-full bg-[#F59E0B]"
            />

            <span
              className={`font-extrabold text-[#B56812] ${
                isMarathi
                  ? "text-[13px] leading-[1.7] tracking-normal"
                  : "text-[11px] uppercase tracking-[2px]"
              }`}
            >

              {t(
                "Our Gallery",
                "आमचे छायाचित्र दालन"
              )}

            </span>

          </motion.div>

          {/* =====================================
              MAIN HEADING
          ===================================== */}

          <motion.h1
            id="gallery-hero-heading"
            variants={itemVariants}
            className={`${
              isMarathi
                ? "font-marathi text-[clamp(30px,3.2vw,46px)] font-extrabold leading-[1.45] tracking-normal"
                : "font-poppins text-[clamp(32px,3.6vw,52px)] font-extrabold leading-[1.14] tracking-[-0.03em]"
            }`}
          >

            <span className="block text-[#193A70]">

              {t(
                "Moments of",
                "सकारात्मक बदलाचे"
              )}

            </span>

            <span className="mt-1 block text-[#218448]">

              {t(
                "Meaningful Change.",
                "अविस्मरणीय क्षण."
              )}

            </span>

          </motion.h1>

          {/* =====================================
              DESCRIPTION
          ===================================== */}

          <motion.p
            variants={itemVariants}
            className={`mt-5 max-w-[480px] text-[14px] text-[#536052] sm:text-[16px] ${
              isMarathi
                ? "leading-[1.9] tracking-normal"
                : "leading-[1.8]"
            }`}
          >

            {t(
              "A glimpse into our initiatives, community efforts and journey towards a better society.",

              "आमचे सामाजिक उपक्रम, लोकसहभाग आणि समाजाच्या उज्ज्वल भविष्यासाठी सुरू असलेल्या वाटचालीची एक झलक."
            )}

          </motion.p>

        </motion.div>

        {/* =====================================
            RIGHT SIDE IMAGE COLLAGE
        ===================================== */}

        <div className="grid h-[260px] min-w-0 grid-cols-[1.15fr_0.85fr] grid-rows-2 gap-2.5 sm:h-[320px] sm:gap-3 lg:h-[330px] xl:h-[350px]">

          {/* LARGE LEFT PHOTO */}

          <GalleryImage
            item={galleryImages[0]}
            index={0}
            t={t}
            reduceMotion={reduceMotion}
            className="row-span-2"
          />

          {/* TOP RIGHT PHOTO */}

          <GalleryImage
            item={galleryImages[1]}
            index={1}
            t={t}
            reduceMotion={reduceMotion}
          />

          {/* BOTTOM RIGHT PHOTO */}

          <GalleryImage
            item={galleryImages[2]}
            index={2}
            t={t}
            reduceMotion={reduceMotion}
          />

        </div>

      </div>

    </section>
  );
}
