
import React, { useState } from "react";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import { UserRound } from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";

const ease = [0.22, 1, 0.36, 1];

/* =========================================
   FOUNDATION TEAM
========================================= */

const teamMembers = [
  {
    id: "president",

    name: "Sheetal Prabhakar Thorat",
    nameMr: "शीतल प्रभाकर थोरात",

    role: "President",
    roleMr: "अध्यक्षा",

    image: "/images/team/sheetal-thorat.webp",

    president: true,
    position: "center top",

    accent: "#218448",
  },

  {
    id: "tanuja",

    name: "Tanuja",
    nameMr: "तनुजा",

    role: "Member",
    roleMr: "सदस्य",

    image: "/images/team/tanuja.webp",

    president: false,
    position: "center top",

    accent: "#F59E0B",
  },

  {
    id: "santosh",

    name: "Santosh Kakade",
    nameMr: "संतोष काकडे",

    role: "Member",
    roleMr: "सदस्य",

    image: "/images/team/santosh-kakade.webp",

    president: false,
    position: "center top",

    accent: "#397BC5",
  },
];

/* =========================================
   TEAM MEMBER PROFILE
========================================= */

function TeamMember({
  member,
  index,
  t,
  isMarathi,
  reduceMotion,
}) {
  const [imageError, setImageError] =
    useState(false);

  const isPresident = member.president;

  return (
    <motion.article
      initial={{
        opacity: reduceMotion ? 1 : 0,
        y: reduceMotion ? 0 : 25,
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
        duration: reduceMotion ? 0 : 0.85,
        delay: reduceMotion ? 0 : index * 0.12,
        ease,
      }}
      className={`group relative flex min-w-0 flex-col ${
        isPresident
          ? "order-1 col-span-2 mx-auto w-full max-w-[360px] md:order-2 md:col-span-1 md:max-w-none"
          : member.id === "tanuja"
          ? "order-2 md:order-1"
          : "order-3"
      }`}
    >

      {/* =====================================
          PROFILE PHOTO
      ===================================== */}

      <div
        className={`relative isolate overflow-hidden rounded-md bg-[#E3EBDF] ${
          isPresident
            ? "aspect-[3/3.8] sm:aspect-[3/4]"
            : "aspect-[3/3.7] md:aspect-[3/3.5]"
        }`}
      >

        {/* IMAGE REVEAL */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : {
                  clipPath: "inset(0 0 100% 0)",
                }
          }
          whileInView={{
            clipPath: "inset(0 0 0 0)",
          }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 1.1,
            delay: reduceMotion ? 0 : index * 0.1,
            ease,
          }}
          className="absolute inset-0"
        >

          {!imageError ? (

            <img
              src={member.image}
              alt={t(member.name, member.nameMr)}
              loading="lazy"
              decoding="async"
              draggable={false}
              onError={() => setImageError(true)}
              style={{
                objectPosition: member.position,
              }}
              className="h-full w-full object-cover transition-transform duration-[1000ms] ease-out motion-safe:group-hover:scale-[1.05]"
            />

          ) : (

            <div className="flex h-full w-full items-center justify-center bg-[#E3EBDF] text-[#A0B39A]">

              <UserRound
                size={85}
                strokeWidth={0.9}
                aria-hidden="true"
              />

            </div>

          )}

        </motion.div>

        {/* SUBTLE PHOTO OVERLAY */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/15 via-transparent to-transparent"
        />

        {/* COLOUR CORNER DETAIL */}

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
            duration: reduceMotion ? 0 : 0.9,
            delay: reduceMotion ? 0 : 0.4,
            ease,
          }}
          style={{
            backgroundColor: member.accent,
          }}
          className="absolute bottom-0 left-0 h-[22%] w-[4px] origin-bottom"
        />

      </div>

      {/* =====================================
          NAME AND DESIGNATION
      ===================================== */}

      <div
        className={`relative mx-2 -mt-4 min-w-0 overflow-hidden rounded-sm px-3 py-4 text-center sm:mx-4 sm:px-4 sm:py-5 ${
          isPresident
            ? "bg-[#07552B] shadow-[0_6px_20px_rgba(7,85,43,0.12)]"
            : "border border-[#E1E8DE] bg-white shadow-[0_4px_15px_rgba(0,0,0,0.03)]"
        }`}
      >

        {/* ANIMATED TOP LINE */}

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
            delay: reduceMotion ? 0 : 0.3,
            ease,
          }}
          style={{
            backgroundColor: isPresident
              ? "#FFD54A"
              : member.accent,
          }}
          className="absolute inset-x-0 top-0 h-[3px] origin-left"
        />

        {/* MEMBER NAME */}

        <h3
          className={`font-extrabold ${
            isPresident
              ? "text-white"
              : "text-[#193A70]"
          } ${
            isMarathi
              ? "font-marathi text-[15px] leading-[1.6] tracking-normal sm:text-[18px] lg:text-[20px]"
              : "font-poppins text-[15px] leading-[1.4] tracking-[-0.02em] sm:text-[18px] lg:text-[20px]"
          }`}
        >

          {t(member.name, member.nameMr)}

        </h3>

        {/* MEMBER DESIGNATION */}

        <p
          className={`mt-1 text-[12px] font-semibold sm:text-[13px] ${
            isPresident
              ? "text-[#FFD54A]"
              : "text-[#68736C]"
          }`}
        >

          {t(member.role, member.roleMr)}

        </p>

        {/* PRESIDENT CARD LIGHT SWEEP */}

        {isPresident && !reduceMotion && (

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
              duration: 1.8,
              delay: 0.8,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute inset-y-0 left-0 w-[35%] skew-x-[-25deg] bg-linear-to-r from-transparent via-white/10 to-transparent"
          />

        )}

      </div>

    </motion.article>
  );
}

/* =========================================
   MAIN LEADERSHIP SECTION
========================================= */

export default function OurLeadership() {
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
        duration: reduceMotion ? 0 : 0.75,
        ease,
      },
    },
  };

  return (
    <section
      id="our-leadership"
      lang={language}
      aria-labelledby="leadership-heading"
      className={`relative isolate w-full overflow-hidden bg-[#F5F7F2] ${
        isMarathi
          ? "font-marathi"
          : "font-inter"
      }`}
    >

      <div className="mx-auto w-full max-w-[1440px] px-5 py-9 sm:px-8 sm:py-11 lg:px-12 lg:py-14 xl:px-16">

        {/* =====================================
            SECTION HEADER
        ===================================== */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
          className="mx-auto max-w-[900px] text-center"
        >

          {/* SMALL HEADING */}

          <motion.div
            variants={itemVariants}
            className="mb-3 flex items-center justify-center gap-2.5"
          >

            <span
              aria-hidden="true"
              className="h-[2px] w-6 bg-[#F59E0B]"
            />

            <span
              className={`font-extrabold text-[#A96D15] ${
                isMarathi
                  ? "text-[13px] leading-[1.7] tracking-normal"
                  : "text-[11px] uppercase tracking-[2px]"
              }`}
            >

              {t(
                "Meet Our Team",
                "आमच्या टीमची ओळख"
              )}

            </span>

            <span
              aria-hidden="true"
              className="h-[2px] w-6 bg-[#F59E0B]"
            />

          </motion.div>

          {/* MAIN HEADING */}

          <motion.h2
            id="leadership-heading"
            variants={itemVariants}
            className={`${
              isMarathi
                ? "font-marathi text-[clamp(28px,3vw,40px)] font-extrabold leading-[1.45] tracking-normal"
                : "font-poppins text-[clamp(28px,3.2vw,44px)] font-extrabold leading-[1.2] tracking-[-0.03em]"
            }`}
          >

            <span className="text-[#193A70]">

              {t(
                "People Behind",
                "ध्येयाला आकार देणारी"
              )}

            </span>

            {" "}

            <span className="text-[#218448]">

              {t(
                "the Purpose",
                "माणसं"
              )}

            </span>

          </motion.h2>

          {/* DESCRIPTION */}

          <motion.p
            variants={itemVariants}
            className={`mx-auto mt-3 max-w-[750px] text-[#59645C] ${
              isMarathi
                ? "text-[14px] leading-[1.9] tracking-normal sm:text-[15px]"
                : "text-[14px] leading-[1.8] sm:text-[15px]"
            }`}
          >

            {t(
              "Our foundation is driven by individuals who believe in collective responsibility, community participation and meaningful social service.",

              "सामूहिक जबाबदारी, लोकसहभाग आणि अर्थपूर्ण समाजसेवेवर विश्वास ठेवणाऱ्या व्यक्तींच्या योगदानातून आमची संस्था कार्यरत आहे."
            )}

          </motion.p>

        </motion.div>

        {/* =====================================
            TEAM PROFILE GRID
        ===================================== */}

        <div className="mx-auto mt-7 grid w-full max-w-[1000px] grid-cols-2 items-end gap-x-3 gap-y-6 sm:mt-9 sm:gap-x-5 md:grid-cols-3 md:gap-x-6 lg:mt-10 lg:gap-x-9">

          {teamMembers.map((member, index) => (

            <TeamMember
              key={member.id}
              member={member}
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
