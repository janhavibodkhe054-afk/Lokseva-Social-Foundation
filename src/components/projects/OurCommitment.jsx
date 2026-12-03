import React, { useState } from "react";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  ImageIcon,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";

const ease = [0.22, 1, 0.36, 1];

const COMMITMENT_IMAGE =
  "https://images.openai.com/static-rsc-4/ve9TpgZCStUSljQU-s7MxVymEscmzphE9VrKUFIlA8ekZ4vi01fBwPuL13mn9KtiSXaU8j6Hy_02oqKO-G-5t_ql465oVFR_P-FOeOCH3v_nFk-3URALl8RPhu6RQrWtD0z4FwXTFcxmUVfHrncm7pMKkgoe8K1WkqoVTVKaWMo010CZbM2uWqVGFsa7ylBf?purpose=fullsize";

/* =========================================
   COMMITMENT IMAGE
========================================= */

function CommitmentImage({ t, reduceMotion }) {
  const [imageError, setImageError] =
    useState(false);

  return (
    <div
      className="group relative isolate h-[260px] min-w-0 overflow-hidden rounded-md bg-[#D3E0EC] sm:h-[340px] lg:h-full lg:min-h-[400px] xl:min-h-[420px]"
    >

      {/* MAIN IMAGE */}

      {!imageError ? (

        <img
          src={COMMITMENT_IMAGE}
          alt={t(
            "Representative image of children learning and growing together",
            "एकत्र शिकणाऱ्या आणि विकसित होणाऱ्या मुलांचे प्रातिनिधिक छायाचित्र"
          )}
          loading="eager"
          fetchPriority="auto"
          decoding="async"
          draggable={false}
          onError={() => setImageError(true)}
          className="absolute inset-0 h-full w-full object-cover object-[center_45%]"
        />

      ) : (

        <div className="absolute inset-0 flex items-center justify-center text-[#859DB5]">

          <ImageIcon
            size={65}
            strokeWidth={1.1}
            aria-hidden="true"
          />

        </div>

      )}

      {/* SUBTLE IMAGE SHADING */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/20 via-transparent to-transparent"
      />

      {/* ANIMATED SIDE ACCENT */}

      <motion.span
        aria-hidden="true"
        initial={{
          scaleY: reduceMotion ? 1 : 0,
        }}
        whileInView={{
          scaleY: 1,
        }}
        viewport={{ once: true }}
        transition={{
          duration: reduceMotion ? 0 : 1,
          delay: reduceMotion ? 0 : 0.4,
          ease,
        }}
        className="absolute inset-y-0 left-0 w-[5px] origin-top bg-[#397BC5]"
      />

      {/* REPRESENTATIVE IMAGE LABEL */}

      {!imageError && (

        <span className="absolute bottom-3 left-4 rounded-sm bg-black/55 px-2.5 py-1.5 text-[10px] font-medium text-white backdrop-blur-sm">

          {t(
            "Representational Image",
            "प्रातिनिधिक छायाचित्र"
          )}

        </span>

      )}

    </div>
  );
}

/* =========================================
   CONNECT BUTTON
========================================= */

function ConnectButton({ t, reduceMotion }) {
  return (
    <motion.div
      whileHover={
        reduceMotion ? {} : { y: -2 }
      }
      whileTap={
        reduceMotion ? {} : { scale: 0.98 }
      }
      transition={{
        type: "spring",
        stiffness: 280,
        damping: 20,
      }}
      className="w-full sm:w-fit"
    >

      <Link
        to="/contact"
        className="group relative isolate inline-flex min-h-[49px] w-full items-center justify-between gap-5 overflow-hidden rounded-md bg-linear-to-r from-[#063B24] via-[#07552B] to-[#218448] px-5 py-3.5 text-[13px] font-bold text-white shadow-[0_5px_20px_rgba(7,85,43,0.15)] transition-shadow duration-300 hover:shadow-[0_8px_25px_rgba(7,85,43,0.25)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#07552B] sm:gap-7 sm:px-6 sm:text-[14px]"
      >

        <span>

          {t(
            "Connect With Our Foundation",
            "आमच्या संस्थेशी संपर्क साधा"
          )}

        </span>

        <ArrowUpRight
          size={20}
          strokeWidth={1.8}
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
              duration: 1.7,
              delay: 0.8,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute inset-y-0 left-0 -z-10 w-[35%] skew-x-[-25deg] bg-linear-to-r from-transparent via-white/20 to-transparent"
          />

        )}

      </Link>

    </motion.div>
  );
}

/* =========================================
   MAIN OUR COMMITMENT SECTION
========================================= */

export default function OurCommitment() {
  const { t, language } = useLanguage();

  const isMarathi = language === "mr";
  const reduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},

    visible: {
      transition: {
        staggerChildren:
          reduceMotion ? 0 : 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: reduceMotion ? 1 : 0,
      y: reduceMotion ? 0 : 15,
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
      id="our-commitment"
      lang={language}
      aria-labelledby="commitment-heading"
      className={`relative isolate w-full overflow-hidden bg-[#E8EFF8] ${
        isMarathi
          ? "font-marathi"
          : "font-inter"
      }`}
    >

      {/* TWO TONE BACKGROUND */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-[45%] bg-[#F4F7FB] lg:block"
      />

      <div className="mx-auto w-full max-w-[1440px] px-4 py-7 sm:px-8 sm:py-9 lg:px-12 lg:py-12 xl:px-16">

        {/* =====================================
            OVERLAPPING EDITORIAL LAYOUT
        ===================================== */}

        <div className="relative grid items-center lg:grid-cols-[1fr_1fr]">

          {/* =====================================
              LEFT SIDE PHOTO
          ===================================== */}

          <div className="relative min-w-0 lg:self-stretch">

            <CommitmentImage
              t={t}
              reduceMotion={reduceMotion}
            />

          </div>

          {/* =====================================
              OVERLAPPING WHITE CONTENT PANEL
          ===================================== */}

          <motion.div
            initial={false}
            className="relative z-20 mx-3 -mt-6 min-w-0 overflow-hidden rounded-md bg-white px-5 py-7 shadow-[0_12px_40px_rgba(25,58,112,0.09)] sm:mx-6 sm:-mt-8 sm:px-8 sm:py-8 lg:my-6 lg:ml-[-70px] lg:mr-0 lg:px-9 lg:py-9 xl:ml-[-90px] xl:px-11"
          >

            {/* ANIMATED GOLDEN SIDE LINE */}

            <motion.span
              aria-hidden="true"
              initial={{
                scaleY: reduceMotion ? 1 : 0,
              }}
              whileInView={{
                scaleY: 1,
              }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.9,
                delay: reduceMotion ? 0 : 0.4,
                ease,
              }}
              className="absolute left-0 top-0 h-[26%] w-[4px] origin-top bg-[#F59E0B]"
            />

            {/* MAIN CONTENT */}

            <motion.div
              variants={containerVariants}
              initial="visible"
              animate="visible"
              viewport={{
                once: true,
                amount: 0.1,
              }}
              className="min-w-0"
            >

              {/* SMALL HEADING */}

              <motion.div
                variants={itemVariants}
                className="mb-3 flex items-center gap-2.5"
              >

                <span
                  aria-hidden="true"
                  className="h-[2px] w-6 shrink-0 bg-[#F59E0B]"
                />

                <span
                  className={`font-extrabold text-[#A96D15] ${
                    isMarathi
                      ? "text-[12px] leading-[1.7] tracking-normal"
                      : "text-[11px] uppercase tracking-[1.8px]"
                  }`}
                >

                  {t(
                    "Our Commitment",
                    "आमची बांधिलकी"
                  )}

                </span>

              </motion.div>

              {/* =====================================
                  MAIN HEADING
              ===================================== */}

              <motion.h2
                id="commitment-heading"
                variants={itemVariants}
                className={`${
                  isMarathi
                    ? "font-marathi text-[clamp(26px,2.8vw,38px)] font-extrabold leading-[1.45] tracking-normal"
                    : "font-poppins text-[clamp(28px,3vw,42px)] font-extrabold leading-[1.22] tracking-[-0.03em]"
                }`}
              >

                <span className="block text-[#193A70]">

                  {t(
                    "Beyond Education,",
                    "शिक्षणाच्या पलीकडे,"
                  )}

                </span>

                <span className="mt-1 block text-[#218448]">

                  {t(
                    "Towards Overall Development.",
                    "सर्वांगीण विकासाकडे."
                  )}

                </span>

              </motion.h2>

              {/* =====================================
                  DESCRIPTION
              ===================================== */}

              <motion.p
                variants={itemVariants}
                className={`mt-4 max-w-[650px] text-[#526057] ${
                  isMarathi
                    ? "text-[14px] leading-[1.95] tracking-normal sm:text-[15px]"
                    : "text-[14px] leading-[1.85] sm:text-[15px]"
                }`}
              >

                {t(
                  "Every child deserves the opportunity to learn, grow and build a meaningful future. Through this planned initiative, we aspire to support children not only in their educational journey but also in their overall development.",

                  "प्रत्येक मुलाला शिकण्याची, विकसित होण्याची आणि अर्थपूर्ण भविष्य घडवण्याची संधी मिळायला हवी. या नियोजित उपक्रमाच्या माध्यमातून मुलांच्या केवळ शैक्षणिक वाटचालीतच नव्हे, तर त्यांच्या सर्वांगीण विकासातही सहाय्य करण्याचा आमचा संकल्प आहे."
                )}

              </motion.p>

              {/* =====================================
                  CONNECT BUTTON
              ===================================== */}

              <motion.div
                variants={itemVariants}
                className="mt-5 sm:mt-6"
              >

                <ConnectButton
                  t={t}
                  reduceMotion={reduceMotion}
                />

              </motion.div>

            </motion.div>

            {/* BOTTOM CORNER ACCENT */}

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
                duration: reduceMotion ? 0 : 1,
                delay: reduceMotion ? 0 : 0.6,
                ease,
              }}
              className="absolute bottom-0 right-0 h-[4px] w-16 origin-right bg-[#218448]"
            />

          </motion.div>

        </div>

      </div>

    </section>
  );
}
