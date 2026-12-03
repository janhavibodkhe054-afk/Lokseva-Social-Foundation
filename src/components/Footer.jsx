
import React from "react";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  ArrowUp,
  ChevronRight,
  MapPin,
  Phone,
  Mail,
  Clock3,
  HeartHandshake,
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";

const ease = [0.22, 1, 0.36, 1];

const LOGO = "/logo.jpeg";

/* =========================================
   QUICK LINKS
========================================= */

const quickLinks = [
  {
    label: "Home",
    labelMr: "मुख्यपृष्ठ",
    path: "/",
  },
  {
    label: "About Us",
    labelMr: "आमच्याविषयी",
    path: "/about",
  },
  {
    label: "Our Initiatives",
    labelMr: "आमचे उपक्रम",
    path: "/initiatives",
  },
  {
    label: "Future Projects",
    labelMr: "भावी प्रकल्प",
    path: "/future-projects",
  },
  {
    label: "Gallery",
    labelMr: "छायाचित्र दालन",
    path: "/gallery",
  },
  {
    label: "Contact Us",
    labelMr: "संपर्क",
    path: "/contact",
  },
];

/* =========================================
   FOCUS AREAS
========================================= */

const focusAreas = [
  {
    label: "Education & Empowerment",
    labelMr: "शिक्षण आणि सक्षमीकरण",
    path: "/initiatives",
  },
  {
    label: "Health & Well-being",
    labelMr: "आरोग्य आणि कल्याण",
    path: "/initiatives",
  },
  {
    label: "Environmental Conservation",
    labelMr: "पर्यावरण संवर्धन",
    path: "/initiatives",
  },
  {
    label: "Social Welfare",
    labelMr: "समाजकल्याण",
    path: "/initiatives",
  },
];

/* =========================================
   FOOTER LINK
========================================= */

function FooterLink({ item, t }) {
  return (
    <li>
      <Link
        to={item.path}
        className="group relative inline-flex items-center gap-2 py-1.5 text-[13px] text-[#BCC9DB] transition-colors duration-300 hover:text-[#FFD54A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD54A] sm:text-[14px]"
      >
        <ChevronRight
          size={13}
          strokeWidth={2}
          aria-hidden="true"
          className="shrink-0 text-[#F5A34D] transition-transform duration-300 motion-safe:group-hover:translate-x-1"
        />

        <span>
          {t(item.label, item.labelMr)}
        </span>
      </Link>
    </li>
  );
}

/* =========================================
   FOOTER COLUMN HEADING
========================================= */

function FooterHeading({
  children,
  isMarathi,
}) {
  return (
    <div className="mb-4">

      <h3
        className={`font-bold text-white ${
          isMarathi
            ? "font-marathi text-[19px] leading-[1.6] tracking-normal"
            : "font-poppins text-[18px] leading-[1.4] tracking-[-0.02em]"
        }`}
      >
        {children}
      </h3>

      <div
        aria-hidden="true"
        className="mt-3 flex items-center gap-1"
      >
        <span className="h-[3px] w-7 rounded-full bg-[#F5A34D]" />

        <span className="h-[3px] w-2 rounded-full bg-[#FFD54A]" />
      </div>

    </div>
  );
}

/* =========================================
   CONTACT ITEM
========================================= */

function ContactItem({
  icon: Icon,
  children,
  href,
}) {
  const content = (
    <>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/[0.04] transition-colors duration-300 group-hover:border-[#F5A34D]/40 group-hover:bg-[#F5A34D]/10">

        <Icon
          size={17}
          strokeWidth={1.7}
          aria-hidden="true"
          className="text-[#F5A34D]"
        />

      </span>

      <span className="min-w-0 flex-1 break-words text-[13px] leading-[1.75] text-[#BCC9DB] transition-colors duration-300 group-hover:text-white">
        {children}
      </span>
    </>
  );

  return href ? (
    <a
      href={href}
      className="group flex min-w-0 items-start gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD54A]"
    >
      {content}
    </a>
  ) : (
    <div className="group flex min-w-0 items-start gap-3">
      {content}
    </div>
  );
}

/* =========================================
   MAIN FOOTER COMPONENT
========================================= */

export default function Footer() {
  const { t, language } = useLanguage();

  const isMarathi = language === "mr";

  const reduceMotion = useReducedMotion();

  const currentYear = new Date().getFullYear();

  /* =====================================
     ANIMATION VARIANTS
  ===================================== */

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
        duration: reduceMotion ? 0 : 0.75,
        ease,
      },
    },
  };

  /* =====================================
     BACK TO TOP
  ===================================== */

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "instant" : "smooth",
    });
  };

  /* =====================================
     BUTTON CURSOR EFFECT
  ===================================== */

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
    <footer
      lang={language}
      className={`relative w-full bg-[#10233E] ${
        isMarathi
          ? "font-marathi"
          : "font-inter"
      }`}
    >

      {/* =====================================
          TOP CTA SECTION
      ===================================== */}

      <section
        id="call-to-action"
        aria-labelledby="footer-cta-heading"
        className="relative isolate overflow-hidden bg-[#F5A34D]"
      >

        {/* SUBTLE ORANGE SHADING */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-r from-[#FFB66B] via-[#F5A34D] to-[#EE943C]"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
          className="mx-auto flex w-full max-w-[1440px] flex-col items-start justify-between gap-6 px-5 py-8 sm:px-8 sm:py-10 lg:flex-row lg:items-center lg:gap-12 lg:px-12 xl:px-16"
        >

          {/* CTA CONTENT */}

          <motion.div
            variants={itemVariants}
            className="min-w-0 max-w-[900px]"
          >

            <h2
              id="footer-cta-heading"
              className={`text-[#142C50] ${
                isMarathi
                  ? "font-marathi text-[clamp(26px,2.8vw,38px)] font-extrabold leading-[1.45] tracking-normal"
                  : "font-poppins text-[clamp(26px,2.8vw,40px)] font-extrabold leading-[1.2] tracking-[-0.03em]"
              }`}
            >
              {t(
                "Together, We Can Make a Difference.",
                "एकत्र येऊन आपण बदल घडवू शकतो."
              )}
            </h2>

            <p
              className={`mt-3 max-w-[800px] text-[14px] font-medium text-[#3E342A] sm:text-[15px] ${
                isMarathi
                  ? "leading-[1.85] tracking-normal"
                  : "leading-[1.7]"
              }`}
            >
              {t(
                "Your time, participation and support can help create meaningful opportunities and bring positive change to society.",
                "तुमचा वेळ, सहभाग आणि पाठबळ समाजात अर्थपूर्ण संधी निर्माण करण्यासाठी आणि सकारात्मक बदल घडवण्यासाठी महत्त्वपूर्ण ठरू शकते."
              )}
            </p>

            <p className="mt-1.5 text-[14px] font-bold leading-relaxed text-[#142C50]">
              {t(
                "Be a part of our journey towards a better tomorrow.",
                "उज्ज्वल भविष्यासाठीच्या आमच्या या वाटचालीत सहभागी व्हा."
              )}
            </p>

          </motion.div>

          {/* CTA BUTTONS */}

          <motion.div
            variants={itemVariants}
            className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row lg:w-[220px] lg:flex-col"
          >

            {/* JOIN OUR MISSION */}

            <motion.div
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
                className="group relative isolate flex min-h-[48px] items-center justify-between gap-4 overflow-hidden rounded-md bg-[#142C50] px-5 py-3 text-[14px] font-bold text-white transition-colors duration-300 hover:bg-[#193A70] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#142C50]"
              >

                {/* CURSOR LIGHT */}

                <span
                  aria-hidden="true"
                  style={{
                    background:
                      "radial-gradient(110px circle at var(--mouse-x) var(--mouse-y), rgba(255,255,255,0.35), transparent 85%)",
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
                      repeatDelay: 6,
                      ease: "easeInOut",
                    }}
                    className="pointer-events-none absolute inset-y-0 left-0 w-[40%] skew-x-[-25deg] bg-linear-to-r from-transparent via-white/25 to-transparent"
                  />
                )}

                <span className="relative z-10">
                  {t(
                    "Join Our Mission",
                    "आमच्या ध्येयात सहभागी व्हा"
                  )}
                </span>

                <ArrowUpRight
                  size={19}
                  strokeWidth={2}
                  aria-hidden="true"
                  className="relative z-10 shrink-0 text-[#FFD54A] transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                />

              </Link>
            </motion.div>

            {/* CONTACT US */}

            <motion.div
              whileHover={
                reduceMotion ? {} : { y: -3 }
              }
              whileTap={
                reduceMotion ? {} : { scale: 0.97 }
              }
            >
              <Link
                to="/contact"
                className="group flex min-h-[48px] items-center justify-between gap-4 rounded-md border border-[#142C50]/50 px-5 py-3 text-[14px] font-bold text-[#142C50] transition-all duration-300 hover:border-[#142C50] hover:bg-[#142C50] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#142C50]"
              >
                {t("Contact Us", "संपर्क साधा")}

                <ArrowUpRight
                  size={18}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="shrink-0 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                />
              </Link>
            </motion.div>

          </motion.div>

        </motion.div>

      </section>

      {/* =====================================
          MAIN FOOTER
      ===================================== */}

      <div className="relative overflow-hidden">

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.1,
          }}
          className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-x-8 gap-y-9 px-5 py-10 sm:grid-cols-2 sm:px-8 sm:py-12 lg:grid-cols-[1.2fr_0.75fr_1fr_1.15fr] lg:gap-x-7 lg:px-12 xl:gap-x-10 xl:px-16"
        >

          {/* =================================
              COLUMN 01 – FOUNDATION
          ================================= */}

          <motion.div
            variants={itemVariants}
            className="min-w-0"
          >

            {/* LOGO AND NAME */}

            <Link
              to="/"
              aria-label={t(
                "Lokseva Social Foundation Home",
                "लोकसेवा सोशल फाउंडेशन मुख्यपृष्ठ"
              )}
              className="group inline-flex items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD54A]"
            >

              <div className="flex h-[65px] w-[65px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-1.5 sm:h-[70px] sm:w-[70px]">

                <img
                  src={LOGO}
                  alt="Lokseva Social Foundation"
                  loading="lazy"
                  className="h-full w-full object-contain transition-transform duration-500 motion-safe:group-hover:scale-105"
                />

              </div>

              <div className="min-w-0">

                <p
                  className={`font-extrabold text-white ${
                    isMarathi
                      ? "font-marathi text-[26px] leading-[1.5] tracking-normal"
                      : "font-poppins text-[25px] leading-none tracking-[-0.6px]"
                  }`}
                >
                  {t("LOKSEVA", "लोकसेवा")}
                </p>

                <p className="mt-1 text-[13px] font-medium leading-relaxed text-[#D5E0EF]">

                  {t(
                    "Social Foundation",
                    "सोशल फाउंडेशन"
                  )}

                </p>

              </div>

            </Link>

            {/* ABOUT FOUNDATION */}

            <p
              className={`mt-5 text-[13px] text-[#BCC9DB] sm:text-[14px] ${
                isMarathi
                  ? "leading-[1.9] tracking-normal"
                  : "leading-[1.8]"
              }`}
            >
              {t(
                "Lokseva Social Foundation is committed to social welfare, environmental conservation and educational empowerment, working towards a better future for all.",

                "लोकसेवा सोशल फाउंडेशन समाजकल्याण, पर्यावरण संवर्धन आणि शैक्षणिक सक्षमीकरणाच्या माध्यमातून सर्वांच्या उज्ज्वल भविष्यासाठी कार्यरत आहे."
              )}
            </p>

            {/* FOUNDATION TAGLINE */}

            <div className="mt-5 flex items-start gap-2.5">

              <HeartHandshake
                size={21}
                strokeWidth={1.6}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-[#F5A34D]"
              />

              <p className="font-marathi text-[15px] font-bold leading-[1.7] tracking-normal text-[#FFD54A]">
                सर्वजनहिताय, सर्वजनसुखाय
              </p>

            </div>

          </motion.div>

          {/* =================================
              COLUMN 02 – QUICK LINKS
          ================================= */}

          <motion.div variants={itemVariants}>

            <FooterHeading isMarathi={isMarathi}>
              {t("Quick Links", "महत्त्वाच्या लिंक्स")}
            </FooterHeading>

            <ul className="space-y-0.5">

              {quickLinks.map((item) => (
                <FooterLink
                  key={item.path}
                  item={item}
                  t={t}
                />
              ))}

            </ul>

          </motion.div>

          {/* =================================
              COLUMN 03 – OUR FOCUS
          ================================= */}

          <motion.div variants={itemVariants}>

            <FooterHeading isMarathi={isMarathi}>
              {t("Our Focus Areas", "आमची कार्यक्षेत्रे")}
            </FooterHeading>

            <ul className="space-y-0.5">

              {focusAreas.map((item) => (
                <FooterLink
                  key={item.label}
                  item={item}
                  t={t}
                />
              ))}

            </ul>

            {/* ESTABLISHMENT INFORMATION */}

            <div className="mt-5 border-t border-white/10 pt-4">

              <p className="text-[12px] font-semibold leading-relaxed text-[#FFD54A]">

                {t(
                  "Established in 2026",
                  "स्थापना वर्ष २०२६"
                )}

              </p>

              <p className="mt-1 text-[12px] leading-[1.75] text-[#A9B8CC]">

                {t(
                  "Registered under the Societies Registration Act, 1860.",
                  "संस्था नोंदणी अधिनियम, १८६० अंतर्गत नोंदणीकृत."
                )}

              </p>

            </div>

          </motion.div>

          {/* =================================
              COLUMN 04 – CONTACT DETAILS
          ================================= */}

          <motion.div
            variants={itemVariants}
            className="min-w-0"
          >

            <FooterHeading isMarathi={isMarathi}>
              {t("Get in Touch", "संपर्क साधा")}
            </FooterHeading>

            <div className="flex flex-col gap-3.5">

              {/* ADDRESS */}

              <ContactItem icon={MapPin}>

                {t(
                  "Katraj, Pune, Maharashtra – 411046, India",
                  "कात्रज, पुणे, महाराष्ट्र – ४११०४६, भारत"
                )}

              </ContactItem>

              {/* PHONE */}

              <ContactItem
                icon={Phone}
                href="tel:+917277385385"
              >
                +91 72773 85385
              </ContactItem>

              {/* EMAIL */}

              <ContactItem
                icon={Mail}
                href="mailto:loksevasocialfoundation@gmail.com"
              >
                <span className="break-all">
                  loksevasocialfoundation@gmail.com
                </span>
              </ContactItem>

              {/* OFFICE HOURS */}

              <ContactItem icon={Clock3}>

                <span className="block">

                  {t(
                    "Mon – Sat: 10 AM – 6 PM",
                    "सोमवार – शनिवार: सकाळी १० ते संध्याकाळी ६"
                  )}

                </span>

                <span className="block text-[12px] text-[#94A6BE]">

                  {t(
                    "Sunday Closed",
                    "रविवारी बंद"
                  )}

                </span>

              </ContactItem>

            </div>

          </motion.div>

        </motion.div>

      </div>

      {/* =====================================
          BOTTOM FOOTER
      ===================================== */}

      <div className="border-t border-white/10 bg-[#0C1D33]">

        <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:flex-row lg:px-12 xl:px-16">

          {/* COPYRIGHT */}

          <p className="text-center text-[12px] leading-relaxed text-[#A9B8CC] lg:text-left">

            © {currentYear}{" "}

            <span className="font-semibold text-white">
              {t(
                "Lokseva Social Foundation.",
                "लोकसेवा सोशल फाउंडेशन."
              )}
            </span>

            {" "}

            {t(
              "All Rights Reserved.",
              "सर्व हक्क राखीव."
            )}

          </p>

          {/* DIGITAL DEVELOPMENT CREDIT */}

          <p className="text-center text-[12px] leading-relaxed text-[#D5E0EF]">
            Digitally Engineered by{" "}
            <a
              href="https://www.hashgridtech.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 font-bold text-[#FFD54A] transition-colors duration-300 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD54A]"
            >
              Hashgrid Technologies
              <ArrowUpRight size={13} aria-hidden="true" className="shrink-0 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
            </a>
          </p>

          {/* BACK TO TOP */}

          <motion.button
            type="button"
            onClick={scrollToTop}
            whileHover={
              reduceMotion ? {} : { y: -3 }
            }
            whileTap={
              reduceMotion ? {} : { scale: 0.95 }
            }
            aria-label={t(
              "Back to Top",
              "पृष्ठाच्या शीर्षस्थानी जा"
            )}
            className="group flex cursor-pointer items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD54A]"
          >

            <span className="text-[12px] font-semibold text-[#BCC9DB] transition-colors duration-300 group-hover:text-[#FFD54A]">

              {t("Back to Top", "वर जा")}

            </span>

            <span className="flex h-9 w-9 items-center justify-center rounded-md border border-white/15 bg-white/[0.05] transition-all duration-300 group-hover:border-[#F5A34D] group-hover:bg-[#F5A34D]">

              <ArrowUp
                size={18}
                strokeWidth={1.8}
                aria-hidden="true"
                className="text-[#FFD54A] transition-colors duration-300 group-hover:text-[#142C50]"
              />

            </span>

          </motion.button>

        </div>

      </div>

      {/* =====================================
          WEBSITE THEME COLOUR STRIP
      ===================================== */}

      <div
        aria-hidden="true"
        className="grid h-[4px] w-full grid-cols-4"
      >

        <div className="bg-[#F59E0B]" />

        <div className="bg-[#FFD54A]" />

        <div className="bg-[#218448]" />

        <div className="bg-[#397BC5]" />

      </div>

    </footer>
  );
}
