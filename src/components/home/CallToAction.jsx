
import React from "react";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";

const ease = [0.22, 1, 0.36, 1];

export default function CallToAction() {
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
      y: reduceMotion ? 0 : 20,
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

  const handlePointerMove = (event) => {
    if (reduceMotion) return;

    const rect =
      event.currentTarget.getBoundingClientRect();

    event.currentTarget.style.setProperty(
      "--mouse-x",
      `${event.clientX - rect.left}px`
    );

    event.currentTarget.style.setProperty(
      "--mouse-y",
      `${event.clientY - rect.top}px`
    );
  };

  return (
    <section
      id="call-to-action"
      lang={language}
      aria-labelledby="cta-heading"
      className="relative isolate w-full overflow-hidden bg-[#123A70]"
    >

      {/* =====================================
          MAIN CONTAINER
      ===================================== */}

      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-7 px-5 py-10 sm:px-8 sm:py-12 lg:grid-cols-[1.4fr_0.6fr] lg:gap-16 lg:px-12 lg:py-14 xl:px-16">

        {/* =====================================
            LEFT CONTENT
        ===================================== */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
          className={`min-w-0 ${
            isMarathi
              ? "font-marathi"
              : "font-inter"
          }`}
        >

          {/* ORANGE ACCENT LINE */}

          <motion.div
            initial={{
              scaleX: reduceMotion ? 1 : 0,
            }}
            whileInView={{
              scaleX: 1,
            }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 0.9,
              ease,
            }}
            className="mb-4 h-[3px] w-12 origin-left rounded-full bg-[#FF983D]"
          />

          {/* =====================================
              MAIN HEADING
          ===================================== */}

          <motion.h2
            id="cta-heading"
            variants={itemVariants}
            className={`max-w-[850px] text-white ${
              isMarathi
                ? "font-marathi text-[clamp(30px,3.2vw,46px)] font-extrabold leading-[1.45] tracking-normal"
                : "font-poppins text-[clamp(32px,3.6vw,52px)] font-extrabold leading-[1.14] tracking-[-0.03em]"
            }`}
          >

            {t(
              "Together, We Can Make",
              "एकत्र येऊन आपण"
            )}

            {" "}

            <span className="text-[#FFAA55]">
              {t(
                "a Difference.",
                "बदल घडवू शकतो."
              )}
            </span>

          </motion.h2>

          {/* =====================================
              MAIN DESCRIPTION
          ===================================== */}

          <motion.p
            variants={itemVariants}
            className={`mt-4 max-w-[750px] text-[15px] text-[#E0E9F6] sm:text-[16px] ${
              isMarathi
                ? "leading-[1.9] tracking-normal"
                : "leading-[1.8]"
            }`}
          >

            {t(
              "Your time, participation and support can help create meaningful opportunities and bring positive change to society.",

              "तुमचा वेळ, सहभाग आणि पाठबळ समाजात अर्थपूर्ण संधी निर्माण करण्यासाठी आणि सकारात्मक बदल घडवण्यासाठी महत्त्वपूर्ण ठरू शकते."
            )}

          </motion.p>

          {/* SUPPORTING MESSAGE */}

          <motion.p
            variants={itemVariants}
            className={`mt-2 text-[14px] font-medium text-white sm:text-[15px] ${
              isMarathi
                ? "leading-[1.8] tracking-normal"
                : "leading-[1.7]"
            }`}
          >

            {t(
              "Be a part of our journey towards a better tomorrow.",

              "उज्ज्वल भविष्यासाठीच्या आमच्या या वाटचालीत सहभागी व्हा."
            )}

          </motion.p>

        </motion.div>

        {/* =====================================
            RIGHT SIDE BUTTONS
        ===================================== */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
          className={`flex w-full flex-col gap-3 lg:justify-self-end ${
            isMarathi
              ? "font-marathi"
              : "font-inter"
          }`}
        >

          {/* =====================================
              JOIN OUR MISSION BUTTON
          ===================================== */}

          <motion.div
            variants={itemVariants}
            whileHover={
              reduceMotion ? {} : { y: -3 }
            }
            whileTap={
              reduceMotion ? {} : { scale: 0.97 }
            }
          >

            <Link
              to="/contact#join-mission"
              onPointerMove={handlePointerMove}
              style={{
                "--mouse-x": "50%",
                "--mouse-y": "50%",
              }}
              className="group relative isolate flex min-h-[58px] w-full items-center justify-between gap-5 overflow-hidden rounded-md bg-[#FF983D] px-6 py-4 text-[15px] font-extrabold text-[#142B45] transition-all duration-300 hover:bg-[#FFAA55] hover:shadow-[0_6px_25px_rgba(255,152,61,0.25)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >

              {/* CURSOR LIGHT EFFECT */}

              <span
                aria-hidden="true"
                style={{
                  background:
                    "radial-gradient(120px circle at var(--mouse-x) var(--mouse-y), rgba(255,255,255,0.45), transparent 85%)",
                }}
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />

              {/* AUTOMATIC SHINE */}

              {!reduceMotion && (
                <motion.span
                  aria-hidden="true"
                  initial={{ x: "-200%" }}
                  animate={{ x: "450%" }}
                  transition={{
                    duration: 1.4,
                    repeat: Infinity,
                    repeatDelay: 5,
                    ease: "easeInOut",
                  }}
                  className="pointer-events-none absolute inset-y-0 left-0 w-[40%] skew-x-[-25deg] bg-linear-to-r from-transparent via-white/35 to-transparent"
                />
              )}

              <span className="relative z-10">
                {t(
                  "Join Our Mission",
                  "आमच्या ध्येयात सहभागी व्हा"
                )}
              </span>

              <ArrowUpRight
                size={22}
                strokeWidth={2}
                aria-hidden="true"
                className="relative z-10 shrink-0 transition-transform duration-300 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
              />

            </Link>

          </motion.div>

          {/* =====================================
              CONTACT US BUTTON
          ===================================== */}

          <motion.div
            variants={itemVariants}
            whileHover={
              reduceMotion ? {} : { y: -3 }
            }
            whileTap={
              reduceMotion ? {} : { scale: 0.97 }
            }
          >

            <Link
              to="/contact"
              className="group relative isolate flex min-h-[58px] w-full items-center justify-between gap-5 overflow-hidden rounded-md border border-white/40 px-6 py-4 text-[15px] font-bold text-white transition-colors duration-500 hover:border-white hover:text-[#123A70] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >

              {/* SMOOTH WHITE BACKGROUND REVEAL */}

              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 origin-left scale-x-0 bg-white transition-transform duration-500 ease-out group-hover:scale-x-100"
              />

              <span>
                {t(
                  "Contact Us",
                  "संपर्क साधा"
                )}
              </span>

              <ArrowRight
                size={21}
                strokeWidth={2}
                aria-hidden="true"
                className="shrink-0 transition-transform duration-300 motion-safe:group-hover:translate-x-1"
              />

            </Link>

          </motion.div>

        </motion.div>

      </div>

    </section>
  );
}
