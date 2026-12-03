
import React, { useState } from "react";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import {
  Send,
  ChevronDown,
  MessageCircle,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";

/* =========================================
   WHATSAPP NUMBER
========================================= */

const WHATSAPP_NUMBER = "917277385385";

const ease = [0.22, 1, 0.36, 1];

/* =========================================
   ENQUIRY OPTIONS
========================================= */

const enquiryOptions = [
  {
    value: "Volunteering",
    labelMr: "स्वयंसेवक म्हणून सहभाग",
  },
  {
    value: "Support Our Initiatives",
    labelMr: "उपक्रमांना पाठबळ",
  },
  {
    value: "Collaboration",
    labelMr: "सहकार्य",
  },
  {
    value: "Future Projects",
    labelMr: "भावी प्रकल्प",
  },
  {
    value: "General Enquiry",
    labelMr: "सर्वसाधारण चौकशी",
  },
  {
    value: "Other",
    labelMr: "इतर",
  },
];

/* =========================================
   INITIAL FORM DATA
========================================= */

const initialForm = {
  fullName: "",
  mobile: "",
  email: "",
  purpose: "",
  message: "",
};

/* =========================================
   COMMON INPUT STYLES
========================================= */

const inputClass =
  "min-h-[48px] w-full min-w-0 rounded-md border border-[#DCE3DC] bg-[#FAFBF9] px-4 py-3 text-[14px] text-[#263B30] outline-none transition-all duration-300 placeholder:text-[#929A94] hover:border-[#A9BCA9] focus:border-[#218448] focus:bg-white focus:ring-2 focus:ring-[#218448]/10";

const labelClass =
  "mb-2 block text-[13px] font-semibold text-[#193A70] sm:text-[14px]";

/* =========================================
   REUSABLE INPUT FIELD
========================================= */

function InputField({
  label,
  name,
  ...props
}) {
  return (
    <div className="min-w-0">

      <label
        htmlFor={`contact-${name}`}
        className={labelClass}
      >
        {label}

        <span className="ml-1 text-[#D97706]">
          *
        </span>

      </label>

      <input
        id={`contact-${name}`}
        name={name}
        required
        className={inputClass}
        {...props}
      />

    </div>
  );
}

/* =========================================
   MAIN CONTACT FORM
========================================= */

export default function ContactForm() {
  const { t, language } = useLanguage();

  const isMarathi = language === "mr";
  const reduceMotion = useReducedMotion();

  const [formData, setFormData] =
    useState(initialForm);

  const [status, setStatus] = useState("");

  /* =====================================
     ANIMATION VARIANTS
  ===================================== */

  const containerVariants = {
    hidden: {},

    visible: {
      transition: {
        staggerChildren:
          reduceMotion ? 0 : 0.08,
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
        duration: reduceMotion ? 0 : 0.7,
        ease,
      },
    },
  };

  /* =====================================
     HANDLE INPUT CHANGE
  ===================================== */

  const handleChange = (event) => {
    const { name, value } = event.target;

    setStatus("");

    setFormData((previous) => ({
      ...previous,

      [name]:
        name === "mobile"
          ? value.replace(/\D/g, "").slice(0, 10)
          : value,
    }));
  };

  /* =====================================
     WHATSAPP FORM SUBMISSION
  ===================================== */

  const handleSubmit = (event) => {
    event.preventDefault();

    /* FORM VALIDATION */

    if (
      !formData.fullName.trim() ||
      !/^[0-9]{10}$/.test(formData.mobile) ||
      !formData.email.trim() ||
      !formData.purpose ||
      !formData.message.trim()
    ) {
      setStatus("invalid");
      return;
    }

    /* WHATSAPP MESSAGE FORMAT */

    const whatsappMessage = [
      "*NEW WEBSITE ENQUIRY*",
      "*Lokseva Social Foundation*",

      "",

      `*Full Name:* ${formData.fullName.trim()}`,

      `*Mobile Number:* +91 ${formData.mobile}`,

      `*Email Address:* ${formData.email.trim()}`,

      `*Purpose of Enquiry:* ${formData.purpose}`,

      "",

      "*Message:*",

      formData.message.trim(),

      "",

      "_Enquiry received through Lokseva Social Foundation Website._",
    ].join("\n");

    /* GENERATE WHATSAPP LINK */

    const whatsappUrl =
      `https://wa.me/${WHATSAPP_NUMBER}` +
      `?text=${encodeURIComponent(whatsappMessage)}`;

    /* OPEN WHATSAPP */

    window.open(
      whatsappUrl,
      "_blank",
      "noopener,noreferrer"
    );

    /* UPDATE FORM STATUS */

    setStatus("draft");
  };

  /* =====================================
     MAIN SECTION
  ===================================== */

  return (
    <section
      id="join-mission"
      lang={language}
      aria-labelledby="contact-form-heading"
      className={`relative w-full scroll-mt-28 overflow-hidden bg-white ${
        isMarathi
          ? "font-marathi"
          : "font-inter"
      }`}
    >

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: true,
          amount: 0.1,
        }}
        className="mx-auto w-full max-w-[900px] px-5 py-10 sm:px-8 sm:py-12 lg:py-14"
      >

        {/* =====================================
            CENTER HEADING
        ===================================== */}

        <motion.div
          variants={itemVariants}
          className="mx-auto max-w-[750px] text-center"
        >

          <h2
            id="contact-form-heading"
            className={`${
              isMarathi
                ? "font-marathi text-[clamp(30px,3.2vw,46px)] font-extrabold leading-[1.45] tracking-normal"
                : "font-poppins text-[clamp(32px,3.6vw,52px)] font-extrabold leading-[1.14] tracking-[-0.03em]"
            }`}
          >

            <span className="text-[#193A70]">

              {t(
                "Send Us",
                "आम्हाला"
              )}

            </span>

            {" "}

            <span className="text-[#218448]">

              {t(
                "a Message.",
                "संदेश पाठवा."
              )}

            </span>

          </h2>

          {/* DESCRIPTION */}

          <p
            className={`mx-auto mt-3 max-w-[650px] text-[14px] text-[#68736C] sm:text-[15px] ${
              isMarathi
                ? "leading-[1.85] tracking-normal"
                : "leading-[1.75]"
            }`}
          >

            {t(
              "Share your details and let us know how you would like to connect with us.",

              "तुमची माहिती आम्हाला पाठवा आणि तुम्हाला आमच्यासोबत कोणत्या माध्यमातून जोडले जायचे आहे ते कळवा."
            )}

          </p>

        </motion.div>

        {/* =====================================
            CONTACT FORM
        ===================================== */}

        <motion.form
          variants={itemVariants}
          onSubmit={handleSubmit}
          className="mx-auto mt-7 w-full max-w-[780px] sm:mt-9"
        >

          <div className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">

            {/* =====================================
                FULL NAME
            ===================================== */}

            <InputField
              label={t(
                "Full Name",
                "संपूर्ण नाव"
              )}
              name="fullName"
              type="text"
              value={formData.fullName}
              onChange={handleChange}
              placeholder={t(
                "Enter your name",
                "तुमचे नाव लिहा"
              )}
              autoComplete="name"
              maxLength={100}
            />

            {/* =====================================
                MOBILE NUMBER
            ===================================== */}

            <InputField
              label={t(
                "Mobile Number",
                "मोबाईल क्रमांक"
              )}
              name="mobile"
              type="tel"
              value={formData.mobile}
              onChange={handleChange}
              placeholder={t(
                "Enter mobile number",
                "मोबाईल क्रमांक लिहा"
              )}
              autoComplete="tel-national"
              inputMode="numeric"
              pattern="[0-9]{10}"
              maxLength={10}
            />

            {/* =====================================
                EMAIL ADDRESS
            ===================================== */}

            <InputField
              label={t(
                "Email Address",
                "ई-मेल पत्ता"
              )}
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder={t(
                "Enter email address",
                "ई-मेल पत्ता लिहा"
              )}
              autoComplete="email"
              maxLength={254}
            />

            {/* =====================================
                PURPOSE OF ENQUIRY
            ===================================== */}

            <div className="min-w-0">

              <label
                htmlFor="contact-purpose"
                className={labelClass}
              >

                {t(
                  "Purpose of Enquiry",
                  "चौकशीचा उद्देश"
                )}

                <span className="ml-1 text-[#D97706]">
                  *
                </span>

              </label>

              <div className="relative">

                <select
                  id="contact-purpose"
                  name="purpose"
                  value={formData.purpose}
                  onChange={handleChange}
                  required
                  className={`${inputClass} cursor-pointer appearance-none pr-10`}
                >

                  <option value="" disabled>

                    {t(
                      "Select enquiry type",
                      "चौकशीचा प्रकार निवडा"
                    )}

                  </option>

                  {enquiryOptions.map((item) => (

                    <option
                      key={item.value}
                      value={item.value}
                    >

                      {t(
                        item.value,
                        item.labelMr
                      )}

                    </option>

                  ))}

                </select>

                <ChevronDown
                  size={17}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#68736C]"
                />

              </div>

            </div>

            {/* =====================================
                YOUR MESSAGE
            ===================================== */}

            <div className="min-w-0 sm:col-span-2">

              <label
                htmlFor="contact-message"
                className={labelClass}
              >

                {t(
                  "Your Message",
                  "तुमचा संदेश"
                )}

                <span className="ml-1 text-[#D97706]">
                  *
                </span>

              </label>

              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder={t(
                  "Write your message here...",
                  "तुमचा संदेश येथे लिहा..."
                )}
                required
                rows={4}
                maxLength={1000}
                className={`${inputClass} min-h-[115px] resize-y leading-[1.75]`}
              />

            </div>

          </div>

          {/* =====================================
              WHATSAPP SUBMIT BUTTON
          ===================================== */}

          <div className="mt-6 flex justify-center">

            <motion.button
              type="submit"
              whileHover={
                reduceMotion ? {} : { y: -3 }
              }
              whileTap={
                reduceMotion
                  ? {}
                  : { scale: 0.97 }
              }
              className="group relative isolate inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-md bg-linear-to-r from-[#063B24] via-[#07552B] to-[#218448] px-7 py-3.5 text-[14px] font-bold text-white transition-all duration-300 hover:shadow-[0_6px_25px_rgba(7,85,43,0.22)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#07552B] sm:w-auto sm:min-w-[240px]"
            >

              {/* ANIMATED BUTTON SHINE */}

              {!reduceMotion && (

                <motion.span
                  aria-hidden="true"
                  initial={{
                    x: "-200%",
                  }}
                  animate={{
                    x: "450%",
                  }}
                  transition={{
                    duration: 1.4,
                    repeat: Infinity,
                    repeatDelay: 6,
                    ease: "easeInOut",
                  }}
                  className="pointer-events-none absolute inset-y-0 left-0 w-[40%] skew-x-[-25deg] bg-linear-to-r from-transparent via-white/25 to-transparent"
                />

              )}

              {/* WHATSAPP ICON */}

              <MessageCircle
                size={21}
                strokeWidth={1.8}
                aria-hidden="true"
                className="relative z-10 shrink-0"
              />

              {/* BUTTON TEXT */}

              <span className="relative z-10">

                {t(
                  "Send on WhatsApp",
                  "व्हॉट्सॲपवर पाठवा"
                )}

              </span>

              {/* SEND ICON */}

              <Send
                size={17}
                strokeWidth={1.8}
                aria-hidden="true"
                className="relative z-10 shrink-0 text-[#FFD54A] transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-1"
              />

            </motion.button>

          </div>

          {/* =====================================
              WHATSAPP HELPER TEXT
          ===================================== */}

          <p className="mt-3 text-center text-[11px] leading-[1.7] text-[#68736C] sm:text-[12px]">

            {t(
              "Your details will be shared through WhatsApp after you confirm and send the message.",

              "तुम्ही व्हॉट्सॲपवर संदेश पाठवल्यानंतर तुमची माहिती संस्थेला प्राप्त होईल."
            )}

          </p>

          {/* =====================================
              FORM STATUS MESSAGE
          ===================================== */}

          <div
            role="status"
            aria-live="polite"
          >

            {status && (

              <motion.p
                initial={{
                  opacity: 0,
                  y: reduceMotion ? 0 : 5,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                className={`mt-4 rounded-md p-3 text-center text-[13px] leading-relaxed ${
                  status === "invalid"
                    ? "bg-orange-50 text-orange-800"
                    : "bg-[#F1F6ED] text-[#07552B]"
                }`}
              >

                {status === "invalid"
                  ? t(
                      "Please fill in all required fields correctly.",

                      "कृपया सर्व आवश्यक माहिती योग्य प्रकारे भरा."
                    )
                  : t(
                      "Please click Send in WhatsApp to complete your enquiry. If WhatsApp did not open, please try again.",

                      "चौकशी पूर्ण करण्यासाठी व्हॉट्सॲपमध्ये Send बटण दाबा. व्हॉट्सॲप उघडले नसल्यास पुन्हा प्रयत्न करा."
                    )}

              </motion.p>

            )}

          </div>

        </motion.form>

      </motion.div>

    </section>
  );
}
