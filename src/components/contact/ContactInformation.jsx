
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
  HeartHandshake,
  ArrowUpRight,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";

const CONTACT_IMAGE = "/images/contact-community.webp";

const ease = [0.22, 1, 0.36, 1];

/* =========================================
   CONTACT DETAILS
========================================= */

const contactDetails = [
  {
    id: "office",

    title: "Registered Office",
    titleMr: "नोंदणीकृत कार्यालय",

    primary: "Lokseva Social Foundation",
    primaryMr: "लोकसेवा सोशल फाउंडेशन",

    secondary: "Katraj, Pune, Maharashtra – 411046",
    secondaryMr: "कात्रज, पुणे, महाराष्ट्र – ४११०४६",

    icon: MapPin,

    color: "#218448",
    background: "#EAF5E6",
  },

  {
    id: "phone",

    title: "Contact Number",
    titleMr: "संपर्क क्रमांक",

    primary: "+91 72773 85385",
    primaryMr: "+91 72773 85385",

    icon: Phone,

    color: "#C5680C",
    background: "#FFF0DF",

    href: "tel:+917277385385",
  },

  {
    id: "email",

    title: "Email Address",
    titleMr: "ई-मेल पत्ता",

    primary: "loksevasocialfoundation@gmail.com",
    primaryMr: "loksevasocialfoundation@gmail.com",

    icon: Mail,

    color: "#193A70",
    background: "#EAF0FA",

    href: "mailto:loksevasocialfoundation@gmail.com",
  },

  {
    id: "hours",

    title: "Working Hours",
    titleMr: "कार्यालयीन वेळ",

    primary: "Monday – Saturday: 10:00 AM – 6:00 PM",
    primaryMr: "सोमवार – शनिवार: सकाळी १० ते संध्याकाळी ६",

    secondary: "Sunday: Closed",
    secondaryMr: "रविवार: बंद",

    icon: Clock3,

    color: "#997000",
    background: "#FFF5CE",
  },
];

/* =========================================
   CONTACT INFORMATION ROW
========================================= */

function ContactRow({
  item,
  t,
  isMarathi,
  variants,
  reduceMotion,
}) {
  const Icon = item.icon;

  return (
    <motion.div
      variants={variants}
      className="group flex min-w-0 items-start gap-3.5 border-b border-[#193A70]/10 py-3.5 last:border-b-0 sm:gap-4 sm:py-4"
    >

      {/* COLOURED ICON */}

      <motion.div
        whileHover={
          reduceMotion
            ? {}
            : {
                scale: 1.08,
                rotate: -5,
              }
        }
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 20,
        }}
        style={{
          backgroundColor: item.background,
          color: item.color,
        }}
        className="flex h-[45px] w-[45px] shrink-0 items-center justify-center rounded-lg sm:h-[49px] sm:w-[49px]"
      >

        <Icon
          size={23}
          strokeWidth={1.8}
          aria-hidden="true"
        />

      </motion.div>

      {/* INFORMATION */}

      <div className="min-w-0 flex-1">

        <h3
          className={`font-extrabold text-[#193A70] ${
            isMarathi
              ? "font-marathi text-[16px] leading-[1.6]"
              : "font-poppins text-[16px] leading-[1.4] tracking-[-0.02em]"
          }`}
        >

          {t(item.title, item.titleMr)}

        </h3>

        {/* PRIMARY INFORMATION */}

        {item.href ? (

          <a
            href={item.href}
            style={{
              "--contact-accent": item.color,
              overflowWrap: "anywhere",
            }}
            className="mt-1 block rounded-sm text-[13px] font-medium leading-[1.7] text-[#505D54] transition-colors duration-300 hover:text-(--contact-accent) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#218448] sm:text-[14px]"
          >

            {t(item.primary, item.primaryMr)}

          </a>

        ) : (

          <p className="mt-1 text-[13px] font-medium leading-[1.75] text-[#505D54] sm:text-[14px]">

            {t(item.primary, item.primaryMr)}

          </p>

        )}

        {/* SECONDARY INFORMATION */}

        {item.secondary && (

          <p className="mt-0.5 text-[13px] leading-[1.75] text-[#68736C] sm:text-[14px]">

            {t(item.secondary, item.secondaryMr)}

          </p>

        )}

      </div>

    </motion.div>
  );
}

/* =========================================
   CONTACT INFORMATION SECTION
========================================= */

export default function ContactInformation() {
  const { t, language } = useLanguage();

  const isMarathi = language === "mr";
  const reduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},

    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.09,
        delayChildren: reduceMotion ? 0 : 0.05,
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
        duration: reduceMotion ? 0 : 0.7,
        ease,
      },
    },
  };

  return (
    <section
      id="contact-information"
      lang={language}
      aria-labelledby="contact-information-heading"
      className="relative isolate w-full overflow-hidden bg-[#123E2B]"
    >

      {/* =====================================
          MAIN CONTAINER
      ===================================== */}

      <div className="relative mx-auto grid w-full max-w-[1600px] items-center gap-0 px-4 py-5 sm:px-6 sm:py-7 lg:grid-cols-[1.25fr_0.75fr] lg:px-6 lg:py-8 xl:px-8">

        {/* =====================================
            LEFT SIDE LARGE COMMUNITY IMAGE
        ===================================== */}

        <motion.div
          initial={{
            opacity: reduceMotion ? 1 : 0,
            x: reduceMotion ? 0 : -30,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          viewport={{
            once: true,
            amount: 0.15,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.9,
            ease,
          }}
          className="group relative isolate h-[350px] w-full overflow-hidden bg-[#224D37] sm:h-[450px] lg:h-full lg:min-h-[650px] xl:min-h-[680px]"
        >

          {/* =====================================
              IMAGE REVEAL
          ===================================== */}

          <motion.div
            initial={
              reduceMotion
                ? false
                : {
                    clipPath: "inset(0 100% 0 0)",
                  }
            }
            whileInView={{
              clipPath: "inset(0 0% 0 0)",
            }}
            viewport={{
              once: true,
              amount: 0.1,
            }}
            transition={{
              duration: reduceMotion ? 0 : 1.2,
              ease,
            }}
            className="absolute inset-0"
          >

            <img
              src={CONTACT_IMAGE}
              alt={t(
                "Community participation and social welfare",
                "लोकसहभाग आणि समाजकल्याण"
              )}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="h-full w-full object-cover object-center transition-transform duration-[1500ms] ease-out motion-safe:group-hover:scale-105"
            />

          </motion.div>

          {/* IMAGE OVERLAY */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#082A1C]/95 via-[#082A1C]/10 to-black/10"
          />

          {/* =====================================
              TOP LEFT FOUNDATION SYMBOL
          ===================================== */}

          <motion.div
            initial={{
              opacity: reduceMotion ? 1 : 0,
              scale: reduceMotion ? 1 : 0.8,
              rotate: reduceMotion ? 0 : -15,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
              rotate: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 0.85,
              delay: reduceMotion ? 0 : 0.3,
              ease,
            }}
            className="absolute left-5 top-5 flex h-[65px] w-[65px] items-center justify-center rounded-full bg-[#FFD54A] text-[#123E2B] sm:left-8 sm:top-8 sm:h-[78px] sm:w-[78px]"
          >

            <HeartHandshake
              size={34}
              strokeWidth={1.6}
              aria-hidden="true"
            />

          </motion.div>

          {/* =====================================
              IMAGE BOTTOM MESSAGE
          ===================================== */}

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="absolute inset-x-0 bottom-0 p-5 sm:p-8 lg:max-w-[650px] lg:p-10 xl:p-12"
          >

            {/* ORANGE ACCENT LINE */}

            <motion.div
              variants={itemVariants}
              className="mb-4 h-[3px] w-10 bg-[#F59E0B]"
            />

            <motion.p
              variants={itemVariants}
              className={`text-white ${
                isMarathi
                  ? "font-marathi text-[clamp(25px,3vw,40px)] font-extrabold leading-[1.5] tracking-normal"
                  : "font-poppins text-[clamp(26px,3.2vw,44px)] font-extrabold leading-[1.2] tracking-[-0.03em]"
              }`}
            >

              {t(
                "Together for a",
                "एकत्र येऊया"
              )}

              <span className="block text-[#FFD54A]">

                {t(
                  "Better Tomorrow.",
                  "उज्ज्वल भविष्यासाठी."
                )}

              </span>

            </motion.p>

            {/* FOUNDATION TAGLINE */}

            <motion.p
              variants={itemVariants}
              className="mt-4 font-marathi text-[14px] font-semibold leading-[1.8] tracking-normal text-white/90 sm:text-[16px]"
            >

              सर्वजनहिताय, सर्वजनसुखाय

            </motion.p>

          </motion.div>

        </motion.div>

        {/* =====================================
            RIGHT SIDE OVERLAPPING CONTACT PANEL
        ===================================== */}

        <motion.div
          initial={{
            opacity: reduceMotion ? 1 : 0,
            x: reduceMotion ? 0 : 35,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          viewport={{
            once: true,
            amount: 0.1,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.9,
            delay: reduceMotion ? 0 : 0.1,
            ease,
          }}
          className="relative z-10 mx-0 my-0 min-w-0 bg-white shadow-[0_12px_45px_rgba(0,0,0,0.12)] sm:mx-5 sm:-mt-8 lg:-ml-24 lg:mr-0 lg:mt-0 lg:my-8 xl:-ml-28"
        >

          {/* TOP THEME ACCENT */}

          <div
            aria-hidden="true"
            className="flex h-[4px] w-[110px]"
          >

            <span className="flex-1 bg-[#F59E0B]" />

            <span className="flex-1 bg-[#FFD54A]" />

            <span className="flex-1 bg-[#218448]" />

            <span className="flex-1 bg-[#193A70]" />

          </div>

          {/* =====================================
              PANEL INNER CONTENT
          ===================================== */}

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.05,
            }}
            className={`px-5 py-7 sm:px-8 sm:py-8 lg:px-8 xl:px-10 xl:py-9 ${
              isMarathi
                ? "font-marathi"
                : "font-inter"
            }`}
          >

            {/* =====================================
                MAIN HEADING
            ===================================== */}

            <motion.h2
              id="contact-information-heading"
              variants={itemVariants}
              className={`${
                isMarathi
                  ? "font-marathi text-[clamp(30px,3.2vw,46px)] font-extrabold leading-[1.45] tracking-normal"
                  : "font-poppins text-[clamp(32px,3.6vw,52px)] font-extrabold leading-[1.14] tracking-[-0.03em]"
              }`}
            >

              <span className="text-[#193A70]">

                {t("Get in", "आमच्याशी")}

              </span>

              {" "}

              <span className="text-[#218448]">

                {t("Touch", "संपर्क साधा")}

              </span>

            </motion.h2>

            {/* INTRODUCTION */}

            <motion.p
              variants={itemVariants}
              className={`mt-4 text-[14px] text-[#59645C] sm:text-[15px] ${
                isMarathi
                  ? "leading-[1.9] tracking-normal"
                  : "leading-[1.8]"
              }`}
            >

              {t(
                "Whether you wish to volunteer, support our initiatives, explore collaborations or learn more about our foundation, we would be happy to hear from you.",

                "स्वयंसेवक म्हणून सहभागी होण्यासाठी, आमच्या उपक्रमांना पाठबळ देण्यासाठी, सहकार्याच्या संधी जाणून घेण्यासाठी किंवा संस्थेविषयी अधिक माहिती मिळवण्यासाठी आपण आमच्याशी संपर्क साधू शकता."
              )}

            </motion.p>

            {/* =====================================
                CONTACT INFORMATION ROWS
            ===================================== */}

            <div className="mt-5 border-t border-[#193A70]/10">

              {contactDetails.map((item) => (

                <ContactRow
                  key={item.id}
                  item={item}
                  t={t}
                  isMarathi={isMarathi}
                  variants={itemVariants}
                  reduceMotion={reduceMotion}
                />

              ))}

            </div>

            {/* =====================================
                CONTACT ACTION BUTTONS
            ===================================== */}

            <motion.div
              variants={itemVariants}
              className="mt-5 grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-2"
            >

              {/* CALL US BUTTON */}

              <motion.a
                href="tel:+917277385385"
                whileHover={
                  reduceMotion ? {} : { y: -3 }
                }
                whileTap={
                  reduceMotion ? {} : { scale: 0.97 }
                }
                className="group/button relative isolate flex min-h-[48px] items-center justify-center gap-2.5 overflow-hidden rounded-md bg-[#07552B] px-4 py-3 text-[13px] font-bold text-white transition-colors duration-300 hover:bg-[#19723E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#07552B]"
              >

                {/* BUTTON SHINE */}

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

                <Phone
                  size={17}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="relative z-10 shrink-0 text-[#FFD54A]"
                />

                <span className="relative z-10">

                  {t("Call Us", "फोन करा")}

                </span>

                <ArrowUpRight
                  size={15}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="relative z-10 shrink-0 transition-transform duration-300 motion-safe:group-hover/button:-translate-y-0.5 motion-safe:group-hover/button:translate-x-0.5"
                />

              </motion.a>

              {/* EMAIL BUTTON */}

              <motion.a
                href="mailto:loksevasocialfoundation@gmail.com"
                whileHover={
                  reduceMotion ? {} : { y: -3 }
                }
                whileTap={
                  reduceMotion ? {} : { scale: 0.97 }
                }
                className="group/button relative isolate flex min-h-[48px] items-center justify-center gap-2.5 overflow-hidden rounded-md border border-[#193A70]/35 px-4 py-3 text-[13px] font-bold text-[#193A70] transition-all duration-300 hover:border-[#193A70] hover:bg-[#193A70] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#193A70]"
              >

                <Mail
                  size={18}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="shrink-0"
                />

                <span>

                  {t(
                    "Send an Email",
                    "ई-मेल पाठवा"
                  )}

                </span>

                <ArrowUpRight
                  size={15}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="shrink-0 transition-transform duration-300 motion-safe:group-hover/button:-translate-y-0.5 motion-safe:group-hover/button:translate-x-0.5"
                />

              </motion.a>

            </motion.div>

          </motion.div>

        </motion.div>

      </div>

    </section>
  );
}
