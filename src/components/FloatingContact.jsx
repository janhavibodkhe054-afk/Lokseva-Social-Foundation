
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";

import { useLanguage } from "../context/LanguageContext";

const PHONE = "+917277385385";
const WHATSAPP_NUMBER = "917277385385";

export default function FloatingContact() {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();

  const whatsappMessage = encodeURIComponent(
    t(
      "Hello, I would like to know more about Lokseva Social Foundation.",
      "नमस्कार, मला लोकसेवा सोशल फाउंडेशनविषयी अधिक माहिती हवी आहे."
    )
  );

  const contacts = [
    {
      id: "whatsapp",
      label: t(
        "Chat on WhatsApp",
        "व्हॉट्सॲपवर संपर्क"
      ),
      href: `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`,
      icon: FaWhatsapp,
      background: "#25D366",
      glow: "rgba(37,211,102,0.30)",
      external: true,
    },
    {
      id: "call",
      label: t(
        "Call Us",
        "आम्हाला फोन करा"
      ),
      href: `tel:${PHONE}`,
      icon: FaPhoneAlt,
      background: "#DC2626",
      glow: "rgba(220,38,38,0.30)",
      external: false,
    },
  ];

  return (
    <div
      aria-label={t(
        "Quick Contact",
        "त्वरित संपर्क"
      )}
      className="pointer-events-none fixed bottom-[calc(16px+env(safe-area-inset-bottom))] left-3 z-[55] flex flex-col items-start gap-2.5 sm:bottom-6 sm:left-5"
    >

      {contacts.map((item) => {
        const Icon = item.icon;

        return (
          <motion.a
            key={item.id}
            href={item.href}
            target={
              item.external
                ? "_blank"
                : undefined
            }
            rel={
              item.external
                ? "noopener noreferrer"
                : undefined
            }
            aria-label={item.label}
            initial={false}
            whileHover={
              reduceMotion
                ? {}
                : { scale: 1.1 }
            }
            whileTap={
              reduceMotion
                ? {}
                : { scale: 0.92 }
            }
            transition={{
              type: "spring",
              stiffness: 350,
              damping: 22,
            }}
            style={{
              backgroundColor: item.background,
              boxShadow: `0 4px 12px ${item.glow}`,
            }}
            className="group pointer-events-auto relative flex h-[36px] w-[36px] cursor-pointer items-center justify-center rounded-full border border-white/40 text-white outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 sm:h-[40px] sm:w-[40px]"
          >

            {/* SUBTLE WHATSAPP PULSE */}

            {item.id === "whatsapp" &&
              !reduceMotion && (
                <motion.span
                  aria-hidden="true"
                  initial={{
                    scale: 1,
                    opacity: 0,
                  }}
                  animate={{
                    scale: [1, 1.35, 1.5],
                    opacity: [0.45, 0.15, 0],
                  }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    repeatDelay: 5,
                    ease: "easeOut",
                  }}
                  className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#25D366]"
                />
              )}

            {/* CONTACT ICON */}

            <Icon
              aria-hidden="true"
              className={`relative z-10 text-white ${
                item.id === "whatsapp"
                  ? "text-[20px] sm:text-[22px]"
                  : "text-[14px] sm:text-[16px]"
              }`}
            />

            {/* DESKTOP HOVER LABEL */}

            <span
              aria-hidden="true"
              style={{
                backgroundColor: item.background,
              }}
              className="pointer-events-none absolute left-full top-1/2 ml-3 hidden -translate-x-2 -translate-y-1/2 whitespace-nowrap rounded-md px-3 py-2 text-[12px] font-semibold text-white opacity-0 shadow-lg transition-all duration-300 md:block md:group-hover:translate-x-0 md:group-hover:opacity-100 md:group-focus-visible:translate-x-0 md:group-focus-visible:opacity-100"
            >

              <span
                style={{
                  backgroundColor: item.background,
                }}
                className="absolute -left-1 top-1/2 h-2 w-2 -translate-y-1/2 rotate-45"
              />

              <span className="relative">
                {item.label}
              </span>

            </span>

          </motion.a>
        );
      })}

    </div>
  );
}
