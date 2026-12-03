
import React from "react";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import { useLanguage } from "../../context/LanguageContext";

const MAP_EMBED_URL =
  "https://maps.google.com/maps?q=Katraj%2C%20Pune%2C%20Maharashtra%20411046&t=&z=15&ie=UTF8&iwloc=&output=embed";

export default function ContactMap() {
  const { t, language } = useLanguage();

  const reduceMotion = useReducedMotion();

  return (
    <section
      id="contact-map"
      lang={language}
      aria-label={t(
        "Foundation Location Map",
        "संस्थेच्या कार्यालयाचा नकाशा"
      )}
      className="relative w-full overflow-hidden bg-[#F4F6F2]"
    >

      <motion.div
        initial={{
          opacity: reduceMotion ? 1 : 0,
          y: reduceMotion ? 0 : 20,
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
          duration: reduceMotion ? 0 : 0.8,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative h-[300px] w-full sm:h-[350px] lg:h-[420px]"
      >

        <iframe
          title={t(
            "Lokseva Social Foundation Location",
            "लोकसेवा सोशल फाउंडेशन कार्यालयाचे स्थान"
          )}
          src={MAP_EMBED_URL}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 block h-full w-full"
        />

      </motion.div>

    </section>
  );
}
