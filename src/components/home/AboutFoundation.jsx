import React from "react";
import {
  motion,
  useReducedMotion,
} from "framer-motion";

import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  HeartHandshake,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";

const ABOUT_IMAGE = "https://www.shailsatyafoundation.org/wp-content/uploads/2026/10/collaborative-reading-circle.webp";

const ease = [0.22, 1, 0.36, 1];

export default function AboutFoundation() {
  const { t, language } = useLanguage();

  const isMarathi = language === "mr";
  const reduceMotion = useReducedMotion();

  /* CONTENT ANIMATION */

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.12,
        delayChildren: reduceMotion ? 0 : 0.1,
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
        duration: reduceMotion ? 0 : 0.75,
        ease,
      },
    },
  };

  /* BUTTON LIGHT EFFECT */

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
      id="about-foundation"
      lang={language}
      className="relative isolate w-full overflow-hidden bg-[#FAF7EF]"
    >

      {/* =====================================
          DUAL TONE DESKTOP BACKGROUND
      ===================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 -z-10 hidden w-1/2 bg-[#E4EDDC] lg:block"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-1/2 bg-[#FAF7EF] lg:block"
      />

      {/* =====================================
          SUBTLE NATURAL BACKGROUND PATTERN
      ===================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-32 -z-10 hidden h-[350px] w-[350px] rounded-full border border-[#07552B]/10 lg:block"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-40 -z-10 hidden h-[450px] w-[450px] rounded-full border border-[#07552B]/[0.06] lg:block"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 -z-10 h-[240px] w-[240px] opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(#A68D53 1px, transparent 1px)",
          backgroundSize: "15px 15px",
        }}
      />

      {/* =====================================
          MAIN SECTION CONTAINER
      ===================================== */}

      <div className="relative mx-auto grid w-full max-w-[1440px] items-center lg:grid-cols-2">

        {/* =====================================
            LEFT HALF – SAGE GREEN
        ===================================== */}

        <div className="relative flex h-full items-center justify-center bg-[#E4EDDC] px-6 py-12 sm:px-10 sm:py-16 lg:bg-transparent lg:px-12 lg:py-20 xl:px-16">

          <motion.div
            initial={{
              opacity: reduceMotion ? 1 : 0,
              x: reduceMotion ? 0 : -35,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.9,
              ease,
            }}
            className="relative mx-auto w-full min-w-0 max-w-[520px]"
          >

            {/* IMAGE DECORATIVE FRAME */}

            <motion.div
              aria-hidden="true"
              initial={{
                opacity: reduceMotion ? 1 : 0,
                scale: reduceMotion ? 1 : 0.95,
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
              }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.8,
                delay: reduceMotion ? 0 : 0.25,
              }}
              className="pointer-events-none absolute -left-3 -top-3 h-[130px] w-[130px] rounded-tl-xl border-l-2 border-t-2 border-[#07552B]/35"
            />

            {/* =====================================
                FOUNDATION IMAGE
            ===================================== */}

            <div className="group relative isolate h-[280px] w-full overflow-hidden rounded-xl bg-[#CADBC2] shadow-[0_12px_40px_rgba(7,85,43,0.12)] sm:h-[350px] lg:h-[390px] xl:h-[420px]">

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
                  amount: 0.15,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 1.15,
                  ease,
                }}
                className="absolute inset-0"
              >

                <img
                  src={ABOUT_IMAGE}
                  alt={t(
                    "Lokseva Social Foundation initiatives",
                    "लोकसेवा सोशल फाउंडेशनचे सामाजिक उपक्रम"
                  )}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="h-full w-full object-cover object-center transition-transform duration-[1200ms] ease-out motion-safe:group-hover:scale-105"
                />

              </motion.div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/15 via-transparent to-transparent"
              />

            </div>

            {/* =====================================
                ESTABLISHMENT INFORMATION
            ===================================== */}

            <motion.div
              initial={{
                opacity: reduceMotion ? 1 : 0,
                y: reduceMotion ? 0 : 15,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.7,
                delay: reduceMotion ? 0 : 0.35,
                ease,
              }}
              className="relative mt-5 flex items-center gap-3"
            >

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#07552B] text-white">

                <HeartHandshake
                  size={25}
                  strokeWidth={1.6}
                />

              </div>

              <div className="min-w-0">

                <span
                  className={`block text-[16px] font-bold text-[#07552B] ${
                    isMarathi
                      ? "font-marathi leading-relaxed tracking-normal"
                      : "font-poppins"
                  }`}
                >
                  {t("Since 2026", "स्थापना २०२६")}
                </span>

                <span
                  className={`mt-0.5 block text-[12px] text-[#53664E] ${
                    isMarathi
                      ? "font-marathi leading-relaxed"
                      : "font-inter"
                  }`}
                >
                  {t(
                    "Committed to Social Change",
                    "सामाजिक परिवर्तनासाठी कटिबद्ध"
                  )}
                </span>

              </div>

              <div className="ml-auto h-px flex-1 bg-[#07552B]/20" />

            </motion.div>

          </motion.div>

        </div>

        {/* =====================================
            RIGHT HALF – WARM IVORY
        ===================================== */}

        <div className="relative flex h-full items-center bg-[#FAF7EF] px-6 py-12 sm:px-10 sm:py-16 lg:bg-transparent lg:px-12 lg:py-20 xl:px-16">

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.15,
            }}
            className={`w-full min-w-0 max-w-[620px] ${
              isMarathi
                ? "font-marathi"
                : "font-inter"
            }`}
          >

            {/* =====================================
                SMALL HEADING
            ===================================== */}

            <motion.div
              variants={itemVariants}
              className="mb-4 flex items-center gap-3"
            >

              <motion.span
                initial={{
                  width: reduceMotion ? 30 : 0,
                }}
                whileInView={{ width: 30 }}
                viewport={{ once: true }}
                transition={{
                  duration: reduceMotion ? 0 : 0.8,
                  ease,
                }}
                className="h-[3px] shrink-0 rounded-full bg-[#DCA916]"
              />

              <span
                className={`font-extrabold text-[#07552B] ${
                  isMarathi
                    ? "text-[13px] leading-[1.6] tracking-normal"
                    : "text-[11px] uppercase tracking-[2px]"
                }`}
              >
                {t("Who We Are", "आमच्याविषयी")}
              </span>

            </motion.div>

            {/* =====================================
                BOLD MAIN HEADING
            ===================================== */}

            <motion.h2
              variants={itemVariants}
              className={`${
                isMarathi
                  ? "font-marathi text-[clamp(30px,3.2vw,46px)] font-extrabold leading-[1.45] tracking-normal"
                  : "font-poppins text-[clamp(32px,3.6vw,52px)] font-extrabold leading-[1.14] tracking-[-0.03em]"
              }`}
              style={{
                fontFamily: isMarathi
                  ? "'Noto Sans Devanagari', sans-serif"
                  : "'Poppins', sans-serif",
              }}
            >

              <span className="block text-[#10233E]">
                {t(
                  "Small Actions.",
                  "छोटीशी कृती."
                )}
              </span>

              <span className="mt-1 block text-[#07552B]">
                {t(
                  "Meaningful Change.",
                  "मोठा सकारात्मक बदल."
                )}
              </span>

            </motion.h2>

            {/* =====================================
                FOUNDATION DESCRIPTION
            ===================================== */}

            <motion.p
              variants={itemVariants}
              className={`mt-6 text-[15px] font-medium text-[#46534C] sm:text-[16px] ${
                isMarathi
                  ? "leading-[1.9] tracking-normal"
                  : "leading-[1.8]"
              }`}
            >
              {t(
                "Established in 2026, Lokseva Social Foundation is a registered social organisation based in Pune, Maharashtra, committed to the welfare and holistic development of society.",
                "२०२६ मध्ये स्थापन झालेली लोकसेवा सोशल फाउंडेशन ही पुणे, महाराष्ट्र येथील नोंदणीकृत सामाजिक संस्था आहे. समाजकल्याण आणि सर्वांगीण विकासासाठी संस्था कटिबद्ध आहे."
              )}
            </motion.p>

            <motion.p
              variants={itemVariants}
              className={`mt-4 text-[15px] text-[#68736C] sm:text-[16px] ${
                isMarathi
                  ? "leading-[1.9] tracking-normal"
                  : "leading-[1.8]"
              }`}
            >
              {t(
                "Through community-driven initiatives in education, healthcare and environmental conservation, we strive to create opportunities, encourage social responsibility and contribute to a better future for all.",
                "शिक्षण, आरोग्य आणि पर्यावरण संवर्धनाच्या माध्यमातून नव्या संधी निर्माण करणे, सामाजिक जबाबदारीची जाणीव वाढवणे आणि सर्वांसाठी उज्ज्वल भविष्य घडवणे हे आमचे उद्दिष्ट आहे."
              )}
            </motion.p>

            {/* =====================================
                MORE ABOUT US BUTTON
            ===================================== */}

            <motion.div
              variants={itemVariants}
              className="mt-8"
            >

              <motion.div
                whileHover={
                  reduceMotion ? {} : { y: -3 }
                }
                whileTap={
                  reduceMotion ? {} : { scale: 0.96 }
                }
                transition={{
                  type: "spring",
                  stiffness: 350,
                  damping: 22,
                }}
                className="inline-block"
              >

                <Link
                  to="/about"
                  onPointerMove={handlePointerMove}
                  style={{
                    "--mouse-x": "50%",
                    "--mouse-y": "50%",
                  }}
                  className="group relative isolate inline-flex min-h-[50px] items-center justify-center gap-5 overflow-hidden rounded-md bg-linear-to-r from-[#07552B] to-[#19723E] px-6 py-3.5 text-[14px] font-bold text-white shadow-[0_5px_18px_rgba(7,85,43,0.15)] transition-shadow duration-500 hover:shadow-[0_0_28px_rgba(33,132,72,0.4)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#07552B]"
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
                        duration: 1.3,
                        repeat: Infinity,
                        repeatDelay: 5,
                        ease: "easeInOut",
                      }}
                      className="pointer-events-none absolute inset-y-0 left-0 w-[40%] skew-x-[-25deg] bg-linear-to-r from-transparent via-white/30 to-transparent"
                    />
                  )}

                  <span className="relative z-10">
                    {t(
                      "More About Us",
                      "आमच्याविषयी अधिक जाणून घ्या"
                    )}
                  </span>

                  <ArrowUpRight
                    size={18}
                    strokeWidth={2}
                    className="relative z-10 shrink-0 text-[#F5C518] transition-transform duration-300 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
                  />

                </Link>

              </motion.div>

            </motion.div>

          </motion.div>

        </div>

      </div>

      {/* SUBTLE BOTTOM BORDER */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[#07552B]/10"
      />

    </section>
  );
}