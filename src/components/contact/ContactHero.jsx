
import React from "react";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import {
  MapPin,
  Phone,
  Mail,
  Clock3,
  ArrowUpRight,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";

const CONTACT_IMAGE =
  "https://savioursfoundation.org/wp-content/uploads/2021/03/teach-for-india-1024x576.jpg";

const PHONE = "+917277385385";
const EMAIL = "loksevasocialfoundation@gmail.com";

const ease = [0.22, 1, 0.36, 1];

/* =========================================
   CONTACT DETAIL
========================================= */

function ContactDetail({
  icon: Icon,
  title,
  color,
  children,
  isMarathi,
  variants,
  reduceMotion,
  className = "",
}) {
  return (
    <motion.div
      variants={variants}
      className={`group flex min-w-0 items-start gap-3 ${className}`}
    >

      <motion.div
        whileHover={
          reduceMotion
            ? {}
            : { y: -2, scale: 1.08 }
        }
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 20,
        }}
        style={{ color }}
        className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#E3E8E3] bg-[#F8FAF7] sm:h-10 sm:w-10"
      >

        <Icon
          size={21}
          strokeWidth={1.75}
          aria-hidden="true"
        />

      </motion.div>

      <div className="min-w-0 flex-1">

        <h3
          className={`font-extrabold text-[#153666] ${
            isMarathi
              ? "font-marathi text-[14px] leading-[1.6] tracking-normal"
              : "font-poppins text-[14px] leading-[1.4] tracking-[-0.015em] sm:text-[15px]"
          }`}
        >
          {title}
        </h3>

        <div
          className={`mt-0.5 text-[13px] font-medium text-[#58645C] ${
            isMarathi
              ? "leading-[1.75] tracking-normal"
              : "leading-[1.6]"
          }`}
        >
          {children}
        </div>

      </div>

    </motion.div>
  );
}

/* =========================================
   CONTACT BUTTON
========================================= */

function ContactButton({
  href,
  icon: Icon,
  children,
  primary = false,
  reduceMotion,
}) {
  return (
    <motion.a
      href={href}
      whileHover={
        reduceMotion ? {} : { y: -2 }
      }
      whileTap={
        reduceMotion ? {} : { scale: 0.97 }
      }
      className={`group relative isolate flex min-h-[44px] min-w-0 items-center justify-between gap-2 overflow-hidden rounded-md px-4 py-2.5 text-[13px] font-bold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#07552B] ${
        primary
          ? "bg-[#07552B] text-white hover:bg-[#19723E]"
          : "bg-[#FFB05C] text-[#153666] hover:bg-[#FFBF79]"
      }`}
    >

      {/* BUTTON SHINE */}

      {!reduceMotion && (
        <motion.span
          aria-hidden="true"
          initial={{ x: "-200%" }}
          animate={{ x: "450%" }}
          transition={{
            duration: 1.3,
            repeat: Infinity,
            repeatDelay: primary ? 5 : 7,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute inset-y-0 left-0 w-[40%] skew-x-[-25deg] bg-linear-to-r from-transparent via-white/30 to-transparent"
        />
      )}

      <span className="relative z-10 flex min-w-0 items-center gap-2">

        <Icon
          size={16}
          strokeWidth={1.8}
          aria-hidden="true"
          className={`shrink-0 ${
            primary ? "text-[#FFD54A]" : ""
          }`}
        />

        <span>{children}</span>

      </span>

      <ArrowUpRight
        size={16}
        strokeWidth={1.8}
        aria-hidden="true"
        className="relative z-10 shrink-0 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
      />

    </motion.a>
  );
}

/* =========================================
   MAIN CONTACT HERO
========================================= */

export default function ContactHero() {
  const { t, language } = useLanguage();

  const isMarathi = language === "mr";
  const reduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},

    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.08,
        delayChildren: reduceMotion ? 0 : 0.05,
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
        duration: reduceMotion ? 0 : 0.75,
        ease,
      },
    },
  };

  return (
    <section
      id="contact-hero"
      lang={language}
      aria-labelledby="contact-hero-heading"
      className={`relative isolate w-full overflow-hidden bg-[#102F23] ${
        isMarathi
          ? "font-marathi"
          : "font-inter"
      }`}
    >

      {/* =====================================
          MAIN CONTAINER
      ===================================== */}

      <div className="relative mx-auto w-full max-w-[1600px] px-4 py-4 sm:px-6 sm:py-5 lg:px-7 xl:px-9">

        <div className="relative isolate grid min-h-0 items-center lg:min-h-[460px] lg:grid-cols-[1.1fr_0.9fr]">

          {/* =====================================
              LEFT SIDE — ONLY IMAGE
          ===================================== */}

          <motion.div
            initial={
              reduceMotion
                ? false
                : {
                    opacity: 0,
                    clipPath: "inset(0 100% 0 0)",
                  }
            }
            animate={{
              opacity: 1,
              clipPath: "inset(0 0% 0 0)",
            }}
            transition={{
              duration: reduceMotion ? 0 : 1.1,
              ease,
            }}
            className="group relative isolate min-h-[280px] w-full overflow-hidden bg-[#254A36] sm:min-h-[350px] lg:h-full lg:min-h-[460px]"
          >

            <motion.img
              src={CONTACT_IMAGE}
              alt={t(
                "Community and educational development",
                "समुदाय आणि शैक्षणिक विकास"
              )}
              fetchPriority="high"
              decoding="async"
              draggable={false}
              initial={{
                scale: reduceMotion ? 1 : 1.06,
              }}
              animate={{ scale: 1 }}
              transition={{
                duration: reduceMotion ? 0 : 1.8,
                ease,
              }}
              className="absolute inset-0 h-full w-full object-cover object-center"
            />

            {/* VERY LIGHT IMAGE SHADING */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-black/[0.04]"
            />

            {/* RIGHT EDGE SUBTLE SHADING */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 hidden bg-linear-to-r from-transparent via-transparent to-[#102F23]/15 lg:block"
            />

          </motion.div>

          {/* =====================================
              RIGHT CONTACT INFORMATION PANEL
          ===================================== */}

          <motion.div
            id="contact-information"
            initial={{
              opacity: reduceMotion ? 1 : 0,
              x: reduceMotion ? 0 : 25,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.85,
              delay: reduceMotion ? 0 : 0.12,
              ease,
            }}
            className="relative z-20 -mt-3 min-w-0 bg-white shadow-[0_10px_35px_rgba(0,0,0,0.12)] sm:mx-4 sm:-mt-5 lg:my-4 lg:-ml-16 lg:mr-4 xl:-ml-20 xl:mr-6"
          >

            {/* TOP COLOUR ACCENT */}

            <div
              aria-hidden="true"
              className="absolute left-0 top-0 flex h-[4px] w-[110px]"
            >

              <span className="flex-1 bg-[#F59E0B]" />

              <span className="flex-1 bg-[#FFD54A]" />

              <span className="flex-1 bg-[#218448]" />

              <span className="flex-1 bg-[#193A70]" />

            </div>

            {/* PANEL CONTENT */}

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="px-5 py-5 sm:px-6 sm:py-6 xl:px-8"
            >

              {/* =====================================
                  MAIN HEADING
              ===================================== */}

              <motion.h1
                id="contact-hero-heading"
                variants={itemVariants}
                className={`${
                  isMarathi
                    ? "font-marathi text-[clamp(30px,3.2vw,46px)] font-extrabold leading-[1.45] tracking-normal"
                    : "font-poppins text-[clamp(32px,3.6vw,52px)] font-extrabold leading-[1.14] tracking-[-0.03em]"
                }`}
              >

                <span className="text-[#153666]">

                  {t("Get in", "आमच्याशी")}

                </span>

                {" "}

                <span className="text-[#218448]">

                  {t("Touch", "संपर्क साधा")}

                </span>

              </motion.h1>

              {/* INTRODUCTION */}

              <motion.p
                variants={itemVariants}
                className={`mt-3 text-[13px] text-[#68736C] sm:text-[14px] ${
                  isMarathi
                    ? "leading-[1.8] tracking-normal"
                    : "leading-[1.7]"
                }`}
              >

                {t(
                  "Whether you wish to volunteer, support our initiatives, explore collaborations or learn more about our foundation, we would be happy to hear from you.",

                  "स्वयंसेवक म्हणून सहभागी होण्यासाठी, आमच्या उपक्रमांना पाठबळ देण्यासाठी, सहकार्याच्या संधी जाणून घेण्यासाठी किंवा संस्थेविषयी अधिक माहिती मिळवण्यासाठी आपण आमच्याशी संपर्क साधू शकता."
                )}

              </motion.p>

              {/* =====================================
                  REGISTERED OFFICE
              ===================================== */}

              <div className="mt-4 border-y border-[#193A70]/10 py-3">

                <ContactDetail
                  icon={MapPin}
                  title={t(
                    "Registered Office",
                    "नोंदणीकृत कार्यालय"
                  )}
                  color="#218448"
                  isMarathi={isMarathi}
                  variants={itemVariants}
                  reduceMotion={reduceMotion}
                >

                  <p className="font-semibold text-[#35483B]">

                    {t(
                      "Lokseva Social Foundation",
                      "लोकसेवा सोशल फाउंडेशन"
                    )}

                  </p>

                  <p>

                    {t(
                      "Katraj, Pune, Maharashtra – 411046",
                      "कात्रज, पुणे, महाराष्ट्र – ४११०४६"
                    )}

                  </p>

                </ContactDetail>

              </div>

              {/* =====================================
                  PHONE & WORKING HOURS
              ===================================== */}

              <div className="grid grid-cols-1 gap-3 border-b border-[#193A70]/10 py-3 min-[480px]:grid-cols-2 lg:grid-cols-1 min-[1200px]:grid-cols-2">

                {/* CONTACT NUMBER */}

                <ContactDetail
                  icon={Phone}
                  title={t(
                    "Contact Number",
                    "संपर्क क्रमांक"
                  )}
                  color="#D97706"
                  isMarathi={isMarathi}
                  variants={itemVariants}
                  reduceMotion={reduceMotion}
                >

                  <a
                    href={`tel:${PHONE}`}
                    className="inline-block font-semibold transition-colors duration-300 hover:text-[#218448] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#218448]"
                  >

                    +91 72773 85385

                  </a>

                </ContactDetail>

                {/* WORKING HOURS */}

                <ContactDetail
                  icon={Clock3}
                  title={t(
                    "Working Hours",
                    "कार्यालयीन वेळ"
                  )}
                  color="#218448"
                  isMarathi={isMarathi}
                  variants={itemVariants}
                  reduceMotion={reduceMotion}
                >

                  <p>

                    {t(
                      "Monday – Saturday",
                      "सोमवार – शनिवार"
                    )}

                  </p>

                  <p>

                    {t(
                      "10:00 AM – 6:00 PM",
                      "सकाळी १० ते संध्याकाळी ६"
                    )}

                  </p>

                  <p className="text-[12px] font-semibold text-[#B74D32]">

                    {t(
                      "Sunday: Closed",
                      "रविवार: बंद"
                    )}

                  </p>

                </ContactDetail>

              </div>

              {/* =====================================
                  EMAIL ADDRESS
              ===================================== */}

              <div className="border-b border-[#193A70]/10 py-3">

                <ContactDetail
                  icon={Mail}
                  title={t(
                    "Email Address",
                    "ई-मेल पत्ता"
                  )}
                  color="#193A70"
                  isMarathi={isMarathi}
                  variants={itemVariants}
                  reduceMotion={reduceMotion}
                >

                  <a
                    href={`mailto:${EMAIL}`}
                    style={{
                      overflowWrap: "anywhere",
                    }}
                    className="font-medium transition-colors duration-300 hover:text-[#218448] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#218448]"
                  >

                    {EMAIL}

                  </a>

                </ContactDetail>

              </div>

              {/* =====================================
                  CONTACT BUTTONS
              ===================================== */}

              <motion.div
                variants={itemVariants}
                className="mt-4 grid grid-cols-1 gap-2.5 min-[400px]:grid-cols-2"
              >

                <ContactButton
                  href={`tel:${PHONE}`}
                  icon={Phone}
                  primary
                  reduceMotion={reduceMotion}
                >

                  {t(
                    "Call Us",
                    "फोन करा"
                  )}

                </ContactButton>

                <ContactButton
                  href={`mailto:${EMAIL}`}
                  icon={Mail}
                  reduceMotion={reduceMotion}
                >

                  {t(
                    "Email Us",
                    "ई-मेल करा"
                  )}

                </ContactButton>

              </motion.div>

            </motion.div>

          </motion.div>

        </div>

        {/* =====================================
            BOTTOM COLOUR ACCENT
        ===================================== */}

        <motion.div
          initial={{
            opacity: reduceMotion ? 1 : 0,
          }}
          animate={{ opacity: 1 }}
          transition={{
            duration: reduceMotion ? 0 : 0.7,
            delay: reduceMotion ? 0 : 0.5,
          }}
          aria-hidden="true"
          className="flex items-center justify-end gap-1.5 pt-3"
        >

          {[
            "#FF983D",
            "#FFD54A",
            "#65BD55",
            "#6598DF",
          ].map((color, index) => (

            <motion.span
              key={color}
              initial={{
                scaleX: reduceMotion ? 1 : 0,
              }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: reduceMotion ? 0 : 0.6,
                delay: reduceMotion
                  ? 0
                  : 0.5 + index * 0.1,
                ease,
              }}
              style={{
                backgroundColor: color,
              }}
              className="h-[3px] w-5 origin-left rounded-full sm:w-6"
            />

          ))}

        </motion.div>

      </div>

    </section>
  );
}
