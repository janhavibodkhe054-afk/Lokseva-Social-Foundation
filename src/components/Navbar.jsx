import React, {
  useEffect,
  useCallback,
  useRef,
  useState,
} from "react";

import { createPortal } from "react-dom";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import {
  Link,
  useLocation,
} from "react-router-dom";

import {
  Phone,
  Mail,
  Clock3,
  MapPin,
  ArrowUpRight,
  HeartHandshake,
  ChevronRight,
  House,
  UsersRound,
  HandHeart,
  Target,
  Images,
  MessageCircle,
  X,
} from "lucide-react";

import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";

import { useLanguage } from "../context/LanguageContext";

/* =========================================
   CONFIGURATION
========================================= */

const LOGO = "/logo.jpeg";
const PHONE = "+917277385385";
const EMAIL = "loksevasocialfoundation@gmail.com";
const WHATSAPP_NUMBER = PHONE.replace(/\D/g, "");

// Replace the generic Facebook and Instagram URLs with official profile links.
const SOCIAL_LINKS = [
  { name: "Facebook", icon: FaFacebookF, url: "https://www.facebook.com/", color: "#1877F2" },
  { name: "Instagram", icon: FaInstagram, url: "https://www.instagram.com/", color: "#C13584" },
  { name: "WhatsApp", icon: FaWhatsapp, url: `https://wa.me/${WHATSAPP_NUMBER}`, color: "#087F5B" },
];

function SocialLinks({ dark = false }) {
  const { t } = useLanguage();
  return (
    <div className="flex shrink-0 flex-wrap items-center gap-2" aria-label={t("Social media", "सोशल मीडिया")}>
      {SOCIAL_LINKS.map(({ name, icon: Icon, url, color }) => (
        <a key={name} href={url} target="_blank" rel="noopener noreferrer"
          aria-label={name} title={name}
          style={{ backgroundColor: color }}
          className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 ${dark ? "focus-visible:outline-white" : "focus-visible:outline-[#07377B]"}`}>
          <Icon size={17} color="#FFFFFF" aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

// Add verified payment information before publishing.
const DONATION = {
  accountName: "LOKSEVA SOCIAL FOUNDATION",
  bankName: "IDBI Bank Ltd.",
  accountNumber: "2436102000000596",
  branch: "Bavdhan, Pune",
  ifsc: "", // Add verified IFSC code
  upiId: "", // Add verified foundation UPI ID
  qrImage: "qr.png", // Set to "/donation-qr.png" after adding official QR to public/
};

function DonationPopup({ onClose }) {
  const { t, language } = useLanguage();
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const [status, setStatus] = useState("");
  const [qrError, setQrError] = useState(false);
  useEffect(() => {
    const old = document.body.style.overflow;
    const previous = document.activeElement;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const keydown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        const items = Array.from(dialogRef.current?.querySelectorAll('button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href]') || []);
        if (!items.length) return;
        const first = items[0], last = items[items.length - 1];
        if (e.shiftKey && (document.activeElement === first || !dialogRef.current?.contains(document.activeElement))) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && (document.activeElement === last || !dialogRef.current?.contains(document.activeElement))) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", keydown);
    return () => { document.body.style.overflow = old; document.removeEventListener("keydown", keydown); if (previous?.isConnected) previous.focus(); else document.querySelector('[aria-label="Open menu"], [aria-label="मेनू उघडा"]')?.focus(); };
  }, [onClose]);
  const details = [
    [t("Account Holder", "खातेधारक"), DONATION.accountName],
    [t("Bank Name", "बँकेचे नाव"), DONATION.bankName],
    [t("Account Number", "खाते क्रमांक"), DONATION.accountNumber],
    [t("Branch", "शाखा"), DONATION.branch],
    ["IFSC Code", DONATION.ifsc],
    ["UPI ID", DONATION.upiId],
  ];
  const copy = async (value) => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus(t("Copied successfully", "कॉपी केले"));
    } catch {
      setStatus(t("Please select and copy the details manually.", "कृपया माहिती निवडून कॉपी करा."));
    }
  };
  const whatsapp = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t("Hello, I would like to contribute to Lokseva Social Foundation. Please share the verified donation details.", "नमस्कार, मला लोकसेवा सोशल फाउंडेशनला देणगी द्यायची आहे. कृपया अधिकृत देणगी माहिती पाठवा."))}`;
  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-black/65 p-3 sm:p-5" onClick={onClose}>
      <section ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="donation-title" lang={language} onClick={e => e.stopPropagation()} className={`relative max-h-[calc(100dvh-24px)] w-full max-w-[760px] overflow-y-auto overscroll-contain rounded-xl bg-white p-5 shadow-2xl sm:p-7 ${language === "mr" ? "font-marathi" : "font-inter"}`}>
        <div className="absolute inset-x-0 top-0 flex h-1"><span className="flex-1 bg-[#F59E0B]"/><span className="flex-1 bg-[#07377B]"/><span className="flex-1 bg-[#07552B]"/></div>
        <button ref={closeRef} type="button" onClick={onClose} aria-label={t("Close donation details", "देणगी माहिती बंद करा")} className="absolute right-3 top-3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#EDF2EF] text-[#172A23] hover:bg-[#DCE8DF] focus-visible:outline-2"><X size={22}/></button>
        <div className="mb-5 pr-10">
          <HeartHandshake size={30} className="mb-2 text-[#07552B]" aria-hidden="true"/>
          <h2 id="donation-title" className="text-[26px] font-extrabold leading-[1.4] text-[#07377B] sm:text-[32px]">{t("Donate. Make a Difference.", "देणगी द्या. बदल घडवा.")}</h2>
          <p className="mt-2 text-[14px] leading-relaxed text-[#33443A]">{t("Support our initiatives in education, healthcare, environment and social welfare.", "शिक्षण, आरोग्य, पर्यावरण आणि समाजकल्याणाच्या आमच्या उपक्रमांना पाठबळ द्या.")}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-[1.2fr_0.8fr]">
          <div className="min-w-0 rounded-lg border border-[#DCE5DF] bg-[#F5F8F5] p-4">
            <h3 className="mb-2 text-[17px] font-bold text-[#07377B]">{t("Bank Transfer Details", "बँक खात्याची माहिती")}</h3>
            <dl className="divide-y divide-[#DCE5DF]">
              {details.filter(([label, value]) => value || label === "IFSC Code").map(([label, value]) => <div key={label} className="py-2.5"><dt className="text-[12px] font-semibold text-[#33443A]">{label}</dt><dd className="mt-1 flex items-center justify-between gap-2"><span className="min-w-0 break-words text-[14px] font-bold text-[#172A23]">{value || t("Awaiting confirmation", "पुष्टी बाकी")}</span>{value && <button type="button" onClick={() => copy(value)} aria-label={`${t("Copy", "कॉपी करा")} ${label}`} className="shrink-0 cursor-pointer rounded border border-[#B8C5BC] bg-white px-2 py-1 text-[11px] font-semibold text-[#07552B] hover:bg-[#E5F0DF]">{t("Copy", "कॉपी")}</button>}</dd></div>)}
            </dl>
            <p role="status" className="mt-2 text-[12px] font-medium text-[#07552B]">{status}</p>
          </div>
          <div className="flex min-w-0 flex-col items-center justify-center rounded-lg border border-[#DCE5DF] p-4 text-center">
            <h3 className="mb-3 text-[17px] font-bold text-[#07377B]">{t("Scan & Donate", "स्कॅन करून देणगी द्या")}</h3>
            {DONATION.qrImage && !qrError ? <img src={DONATION.qrImage} alt={t("Official donation payment QR code", "अधिकृत देणगी पेमेंट QR कोड")} loading="eager" onError={() => setQrError(true)} className="aspect-square w-full max-w-[220px] object-contain"/> : <div className="flex min-h-[150px] w-full flex-col items-center justify-center gap-2 rounded-md border border-dashed border-[#B8C5BC] bg-[#F5F8F5] p-4 text-[#33443A]"><HeartHandshake size={32}/><p className="text-[13px] font-medium">{t("Official payment QR code not available yet.", "अधिकृत पेमेंट QR कोड अद्याप उपलब्ध नाही.")}</p></div>}
            <p className="mt-3 text-[12px] leading-relaxed text-[#33443A]">{t("Verify the recipient name and payment details before transferring money.", "पैसे पाठवण्यापूर्वी प्राप्तकर्त्याचे नाव आणि पेमेंट माहिती तपासा.")}</p>
          </div>
        </div>
        {!DONATION.ifsc && <p className="mt-4 text-[13px] font-medium text-[#805B0A]">{t("Please contact the foundation to confirm the IFSC code before making a bank transfer.", "बँक ट्रान्सफर करण्यापूर्वी IFSC कोडची खात्री करण्यासाठी संस्थेशी संपर्क साधा.")}</p>}
        <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="mt-4 flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#07552B] px-4 py-3 text-[14px] font-bold text-white hover:bg-[#064522] focus-visible:outline-2 focus-visible:outline-offset-2"><FaWhatsapp size={21}/>{t("Donation Enquiry on WhatsApp", "देणगीसाठी व्हॉट्सॲपवर संपर्क साधा")}<ArrowUpRight size={17}/></a>
      </section>
    </div>, document.body
  );
}

const navigation = [
  {
    name: "Home",
    marathi: "मुख्यपृष्ठ",
    path: "/",
    icon: House,
  },
  {
    name: "About Us",
    marathi: "आमच्याविषयी",
    path: "/about",
    icon: UsersRound,
  },
  {
    name: "Our Initiatives",
    marathi: "आमचे उपक्रम",
    path: "/initiatives",
    icon: HandHeart,
  },
  {
    name: "Future Projects",
    marathi: "भावी प्रकल्प",
    path: "/future-projects",
    icon: Target,
  },
  {
    name: "Gallery",
    marathi: "छायाचित्रे",
    path: "/gallery",
    icon: Images,
  },
  {
    name: "Contact Us",
    marathi: "संपर्क",
    path: "/contact",
    icon: MessageCircle,
  },
];

const ease = [0.22, 1, 0.36, 1];

/* =========================================
   PREMIUM LIGHT UP BUTTON
========================================= */

function DonateButton({ onClick, mobile = false }) {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();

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
    <motion.div
      whileHover={
        reduceMotion
          ? {}
          : { y: -3, scale: 1.025 }
      }
      whileTap={
        reduceMotion
          ? {}
          : { scale: 0.96 }
      }
      transition={{
        type: "spring",
        stiffness: 350,
        damping: 20,
      }}
      className={mobile ? "w-full" : "shrink-0"}
    >
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={onClick}
        onPointerMove={handlePointerMove}
        style={{
          "--mouse-x": "50%",
          "--mouse-y": "50%",
        }}
        className={`group relative isolate flex cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-[6px] border border-white/20 bg-linear-to-r from-[#063B24] via-[#07552B] to-[#218448] font-bold text-white shadow-[0_4px_18px_rgba(7,85,43,0.22)] transition-shadow duration-500 hover:shadow-[0_0_28px_rgba(33,132,72,0.55),0_10px_25px_rgba(7,85,43,0.25)] ${
          mobile
            ? "w-full px-4 py-[16px] text-[15px]"
            : "px-5 py-[15px] text-[14px] 2xl:px-6"
        }`}
      >

        {/* Cursor Following Light */}

        <span
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(110px circle at var(--mouse-x) var(--mouse-y), rgba(255,255,255,0.55), transparent 85%)",
          }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Automatic Shine */}

        {!reduceMotion && (
          <motion.span
            aria-hidden="true"
            initial={{ x: "-180%" }}
            animate={{ x: "430%" }}
            transition={{
              duration: 1.25,
              repeat: Infinity,
              repeatDelay: 3.5,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute inset-y-0 left-0 w-[40%] skew-x-[-25deg] bg-linear-to-r from-transparent via-white/40 to-transparent"
          />
        )}

        {/* Golden Edge Light */}

        <span className="pointer-events-none absolute inset-x-4 top-0 h-px bg-linear-to-r from-transparent via-[#FBBF24] to-transparent" />

        {/* Hover Shine */}

        <span className="pointer-events-none absolute inset-y-0 -left-full w-[60%] skew-x-[-25deg] bg-white/15 transition-all duration-700 group-hover:left-[140%]" />

        {/* Animated Heart Icon */}

        <HeartHandshake
          size={20}
          strokeWidth={1.9}
          className="relative z-10 shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
        />

        <span className="relative z-10 text-center leading-tight">
          {t(
            "Donate Now",
            "देणगी द्या"
          )}
        </span>

        {/* Golden Animated Arrow */}

        <ArrowUpRight
          size={18}
          strokeWidth={2}
          className="relative z-10 shrink-0 text-[#FBBF24] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
        />

      </button>
    </motion.div>
  );
}

/* =========================================
   MAIN NAVBAR
========================================= */

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [donationOpen, setDonationOpen] = useState(false);
  const closeDonation = useCallback(() => setDonationOpen(false), []);
  const openDonation = () => { setMenuOpen(false); setDonationOpen(true); };
  const [scrolled, setScrolled] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(80);

  const { pathname } = useLocation();
  const { t, language } = useLanguage();

  const reduceMotion = useReducedMotion();

  const headerRef = useRef(null);
  const menuButtonRef = useRef(null);

  const duration = reduceMotion ? 0 : 0.4;

  /* =========================================
     SCROLL EFFECT
  ========================================= */

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, []);

  /* =========================================
     DYNAMIC HEADER HEIGHT
  ========================================= */

  useEffect(() => {
    const header = headerRef.current;

    if (!header) return;

    const updateHeight = () => {
      setHeaderHeight(
        header.getBoundingClientRect().height
      );
    };

    updateHeight();

    const observer = new ResizeObserver(updateHeight);

    observer.observe(header);

    return () => observer.disconnect();
  }, []);

  /* =========================================
     CLOSE MENU ON PAGE CHANGE
  ========================================= */

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  /* =========================================
     MOBILE SCROLL LOCK & ESCAPE
  ========================================= */

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        setMenuOpen(false);
      }
    };

    window.addEventListener(
      "keydown",
      handleEscape
    );

    window.addEventListener(
      "resize",
      handleResize
    );

    return () => {
      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        "keydown",
        handleEscape
      );

      window.removeEventListener(
        "resize",
        handleResize
      );
    };
  }, [menuOpen]);

  /* =========================================
     MOBILE ANIMATION VARIANTS
  ========================================= */

  const menuVariants = {
    hidden: {
      opacity: 0,
    },

    visible: {
      opacity: 1,
      transition: {
        delayChildren: reduceMotion ? 0 : 0.12,
        staggerChildren: reduceMotion ? 0 : 0.065,
      },
    },

    exit: {
      opacity: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.18,
      },
    },
  };

  const linkVariants = {
    hidden: {
      opacity: 0,
      x: reduceMotion ? 0 : 35,
    },

    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration,
        ease,
      },
    },

    exit: {
      opacity: 0,
      x: reduceMotion ? 0 : 15,
    },
  };

  return (
    <>
    <header
      ref={headerRef}
      className={`sticky top-0 z-[70] w-full transition-shadow duration-500 ${
        scrolled
          ? "shadow-[0_6px_30px_rgba(7,55,123,0.09)]"
          : "shadow-none"
      }`}
    >

      {/* =========================================
          TRANSPARENT BLACK TOP BAR
      ========================================= */}

      <motion.div
        initial={false}
        animate={{
          height: scrolled ? 0 : "auto",
          opacity: scrolled ? 0 : 1,
        }}
        transition={{
          duration,
          ease,
        }}
        inert={scrolled}
        className="hidden overflow-hidden bg-black/80 text-white backdrop-blur-xl md:block"
      >

        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-5 px-6 py-[10px] lg:px-10 2xl:px-14">

          {/* Left Contact Information */}

          <div className="flex items-center gap-6">

            <motion.a
              href={`tel:${PHONE}`}
              whileHover={
                reduceMotion ? {} : { y: -1 }
              }
              className="group flex items-center gap-2 text-[12px] font-medium text-white transition-colors duration-300 hover:text-[#FBBF24]"
            >
              <Phone
                size={13}
                className="text-[#F59E0B] transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110"
              />

              +91 72773 85385

            </motion.a>

            <span className="hidden h-3 w-px bg-white/20 lg:block" />

            <motion.a
              href={`mailto:${EMAIL}`}
              whileHover={
                reduceMotion ? {} : { y: -1 }
              }
              className="group hidden items-center gap-2 text-[12px] font-medium text-white transition-colors duration-300 hover:text-[#FBBF24] lg:flex"
            >
              <Mail
                size={14}
                className="text-[#F59E0B] transition-transform duration-300 group-hover:-translate-y-0.5"
              />

              {EMAIL}

            </motion.a>

          </div>

          {/* Right Contact Information */}

          <div className="flex items-center gap-6">

            <div className="hidden items-center gap-2 text-[12px] text-white xl:flex">

              <MapPin
                size={14}
                className="text-[#F59E0B]"
              />

              {t("Katraj, Pune", "कात्रज, पुणे")}

            </div>

            <span className="hidden h-3 w-px bg-white/20 xl:block" />

            <div className="flex items-center gap-2 text-[12px] text-white">

              <Clock3
                size={14}
                className="text-[#F59E0B]"
              />

              {t(
                "Mon – Sat: 10 AM – 6 PM",
                "सोम – शनि: सकाळी १० ते सायं. ६"
              )}

            </div>

            <SocialLinks dark />

          </div>

        </div>

      </motion.div>

      {/* =========================================
          MAIN NAVIGATION BAR
      ========================================= */}

      <nav
        aria-label={t(
          "Main navigation",
          "मुख्य नेव्हिगेशन"
        )}
        className="relative z-50 border-b border-[#07377B]/[0.06] bg-white backdrop-blur-xl"
      >

        <div
          className={`mx-auto flex max-w-[1600px] items-center justify-between gap-2 px-3 transition-all duration-500 sm:gap-4 sm:px-6 lg:px-8 2xl:px-14 ${
            scrolled
              ? "h-[68px] lg:h-[76px]"
              : "h-[78px] lg:h-[90px]"
          }`}
        >

          {/* =========================================
              LOGO & FOUNDATION NAME
          ========================================= */}

          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            aria-label={t(
              "Lokseva Social Foundation",
              "लोकसेवा सोशल फाउंडेशन"
            )}
            className="group flex min-w-0 items-center gap-2 sm:gap-3"
          >

            {/* Animated Logo */}

            <motion.div
              initial={{
                opacity: 0,
                scale: reduceMotion ? 1 : 0.8,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              whileHover={
                reduceMotion
                  ? {}
                  : {
                      scale: 1.1,
                      rotate: -5,
                    }
              }
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 18,
              }}
              className="h-[44px] w-[44px] shrink-0 min-[380px]:h-[52px] min-[380px]:w-[52px] sm:h-[65px] sm:w-[65px]"
            >

              <img
                src={LOGO}
                alt="Lokseva Social Foundation Logo"
                className="h-full w-full object-contain"
              />

            </motion.div>

            {/* Minimal Brand Typography */}

            <motion.div
              initial={{
                opacity: 0,
                x: reduceMotion ? 0 : -12,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                duration,
                delay: reduceMotion ? 0 : 0.1,
                ease,
              }}
              className="flex min-w-0 flex-col"
            >

              <span
                className={`text-[18px] font-extrabold leading-tight tracking-[-0.5px] text-[#07377B] transition-colors duration-300 group-hover:text-[#07552B] min-[380px]:text-[21px] sm:text-[26px] ${
                  language === "mr"
                    ? "font-marathi"
                    : "font-poppins"
                }`}
              >

                {t("LOKSEVA", "लोकसेवा")}

              </span>

              <span
                className={`mt-[3px] whitespace-nowrap text-[7px] font-semibold uppercase leading-tight tracking-[1px] text-[#26352E] min-[380px]:text-[8px] sm:text-[10px] sm:tracking-[1.8px] ${
                  language === "mr"
                    ? "font-marathi"
                    : ""
                }`}
              >

                {t(
                  "Social Foundation",
                  "सोशल फाउंडेशन"
                )}

              </span>

            </motion.div>

          </Link>

          {/* =========================================
              DESKTOP NAVIGATION LINKS
          ========================================= */}

          <div className="hidden items-center gap-4 xl:flex 2xl:gap-7">

            {navigation.map((item, index) => {
              const active =
                pathname === item.path;

              const label = t(
                item.name,
                item.marathi
              );

              return (
                <motion.div
                  key={item.path}
                  initial={{
                    opacity: 0,
                    y: reduceMotion ? 0 : -10,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration,
                    delay: reduceMotion
                      ? 0
                      : 0.1 + index * 0.055,
                    ease,
                  }}
                  whileTap={
                    reduceMotion
                      ? {}
                      : { scale: 0.96 }
                  }
                >

                  <Link
                    to={item.path}
                    aria-current={
                      active ? "page" : undefined
                    }
                    className={`group relative isolate flex items-center whitespace-nowrap py-3 text-[15px] font-semibold tracking-[-0.25px] transition-colors duration-300 2xl:text-[17px] ${
                      language === "mr"
                        ? "font-marathi"
                        : ""
                    } ${
                      active
                        ? "text-[#07377B]"
                        : "text-[#252525] hover:text-[#07377B]"
                    }`}
                  >

                    {/* Text Rolling Animation */}

                    <span className="relative block overflow-hidden">

                      <span className="block transition-transform duration-300 ease-out motion-safe:group-hover:-translate-y-full">

                        {label}

                      </span>

                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-full block text-[#07377B] transition-transform duration-300 ease-out motion-safe:group-hover:-translate-y-full"
                      >

                        {label}

                      </span>

                    </span>

                    {/* Hover Background */}

                    <span className="pointer-events-none absolute -inset-x-2 inset-y-1 -z-10 scale-90 rounded-lg bg-[#07377B]/[0.045] opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100" />

                    {/* Saffron Active Indicator */}

                    {active && (
                      <motion.span
                        layoutId="lokseva-active-nav"
                        transition={
                          reduceMotion
                            ? { duration: 0 }
                            : {
                                type: "spring",
                                stiffness: 380,
                                damping: 32,
                              }
                        }
                        className="absolute inset-x-0 bottom-0 h-[2.5px] rounded-full bg-[#F59E0B]"
                      />
                    )}

                    {/* Animated Hover Underline */}

                    {!active && (
                      <span className="absolute bottom-0 left-1/2 h-[2px] w-0 -translate-x-1/2 rounded-full bg-[#F59E0B] transition-all duration-300 group-hover:w-full" />
                    )}

                  </Link>

                </motion.div>
              );
            })}

          </div>

          {/* =========================================
              DESKTOP LIGHT UP BUTTON
          ========================================= */}

          <motion.div
            initial={{
              opacity: 0,
              x: reduceMotion ? 0 : 15,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration,
              delay: reduceMotion ? 0 : 0.4,
              ease,
            }}
            className="hidden shrink-0 xl:block"
          >

            <DonateButton onClick={openDonation} />

          </motion.div>

          {/* =========================================
              MOBILE NAVIGATION BUTTONS
          ========================================= */}

          <div className="flex shrink-0 items-center gap-2 xl:hidden">

            {/* Animated Call Button */}

            <motion.a
              href={`tel:${PHONE}`}
              aria-label={t(
                "Call foundation",
                "संस्थेला फोन करा"
              )}
              whileTap={
                reduceMotion
                  ? {}
                  : { scale: 0.9 }
              }
              whileHover={
                reduceMotion
                  ? {}
                  : { rotate: -8 }
              }
              className="group relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-[#07377B]/10 bg-[#EFF5FC] text-[#07377B] transition-all duration-300 hover:border-[#07377B] hover:bg-[#07377B] hover:text-white hover:shadow-[0_0_18px_rgba(7,55,123,0.25)] sm:h-11 sm:w-11"
            >

              <Phone
                size={18}
                strokeWidth={1.8}
                className="transition-transform duration-300 group-hover:scale-110"
              />

            </motion.a>

            {/* Animated Hamburger */}

            <motion.button
              ref={menuButtonRef}
              type="button"
              aria-label={
                menuOpen
                  ? t("Close menu", "मेनू बंद करा")
                  : t("Open menu", "मेनू उघडा")
              }
              aria-expanded={menuOpen}
              aria-controls={
                menuOpen
                  ? "mobile-navigation"
                  : undefined
              }
              onClick={() =>
                setMenuOpen((prev) => !prev)
              }
              whileTap={
                reduceMotion
                  ? {}
                  : { scale: 0.9 }
              }
              className={`relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-[7px] text-white transition-all duration-500 sm:h-11 sm:w-11 ${
                menuOpen
                  ? "bg-[#07552B] shadow-[0_0_18px_rgba(7,85,43,0.3)]"
                  : "bg-[#07377B] hover:bg-[#07552B]"
              }`}
            >

              {/* Golden Top Light */}

              <span className="absolute inset-x-2 top-0 h-px bg-linear-to-r from-transparent via-[#FBBF24] to-transparent" />

              <div className="relative h-6 w-6">

                <motion.span
                  animate={{
                    rotate: menuOpen ? 45 : 0,
                    y: menuOpen ? 7 : 0,
                    width: "22px",
                  }}
                  transition={{
                    duration:
                      reduceMotion ? 0 : 0.3,
                    ease,
                  }}
                  className="absolute left-[1px] top-[4px] h-[2px] rounded-full bg-white"
                />

                <motion.span
                  animate={{
                    opacity: menuOpen ? 0 : 1,
                    x: menuOpen ? -10 : 0,
                  }}
                  transition={{
                    duration:
                      reduceMotion ? 0 : 0.2,
                  }}
                  className="absolute left-[1px] top-[11px] h-[2px] w-[22px] rounded-full bg-white"
                />

                <motion.span
                  animate={{
                    rotate: menuOpen ? -45 : 0,
                    y: menuOpen ? -7 : 0,
                    width: menuOpen
                      ? "22px"
                      : "15px",
                  }}
                  transition={{
                    duration:
                      reduceMotion ? 0 : 0.3,
                    ease,
                  }}
                  className="absolute left-[1px] top-[18px] h-[2px] rounded-full bg-white"
                />

              </div>

            </motion.button>

          </div>

        </div>

      </nav>

      {/* =========================================
          ANIMATED MOBILE MENU
      ========================================= */}

      <AnimatePresence>

        {menuOpen && (
          <motion.div
            key="mobile-navigation-wrapper"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration:
                reduceMotion ? 0 : 0.25,
            }}
            className="absolute inset-x-0 top-full z-40 xl:hidden"
          >

            {/* Dark Backdrop */}

            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setMenuOpen(false);
                menuButtonRef.current?.focus();
              }}
              className="fixed inset-0 bg-black/45 backdrop-blur-sm"
            />

            {/* Mobile Menu Panel */}

            <motion.aside
              id="mobile-navigation"
              aria-label={t(
                "Mobile navigation",
                "मोबाइल नेव्हिगेशन"
              )}
              initial={{
                opacity: 0,
                x: reduceMotion ? 0 : "100%",
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              exit={{
                opacity: 0,
                x: reduceMotion ? 0 : "100%",
              }}
              transition={{
                duration,
                ease,
              }}
              style={{
                height: `calc(100dvh - ${headerHeight}px)`,
              }}
              className="absolute right-0 top-0 flex w-full max-w-[430px] flex-col overflow-y-auto overscroll-contain bg-white shadow-2xl"
            >

              {/* Animated Brand Colour Strip */}

              <motion.div
                initial={{
                  scaleX: reduceMotion ? 1 : 0,
                }}
                animate={{
                  scaleX: 1,
                }}
                transition={{
                  duration,
                  ease,
                }}
                className="flex h-[3px] shrink-0 origin-left"
              >

                <span className="flex-1 bg-[#F59E0B]" />

                <span className="flex-1 bg-[#07377B]" />

                <span className="flex-1 bg-[#07552B]" />

              </motion.div>

              {/* =========================================
                  DIRECT MOBILE NAVIGATION
              ========================================= */}

              <motion.div
                variants={menuVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="flex flex-col gap-2 px-4 pb-4 pt-5 sm:px-5"
              >

                {navigation.map((item, index) => {
                  const active =
                    pathname === item.path;

                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={item.path}
                      variants={linkVariants}
                      whileTap={
                        reduceMotion
                          ? {}
                          : { scale: 0.97 }
                      }
                    >

                      <Link
                        to={item.path}
                        onClick={() =>
                          setMenuOpen(false)
                        }
                        aria-current={
                          active
                            ? "page"
                            : undefined
                        }
                        className={`group relative flex items-center justify-between gap-3 overflow-hidden rounded-xl border px-3.5 py-[13px] transition-all duration-300 ${
                          active
                            ? "border-[#07377B]/15 bg-[#EFF5FC] text-[#07377B]"
                            : "border-transparent bg-[#F7F8FA] text-[#172A23] hover:border-[#07377B]/15 hover:bg-[#EFF5FC] hover:text-[#07377B]"
                        }`}
                      >

                        {/* Saffron Active Line */}

                        {active && (
                          <motion.span
                            layoutId="mobile-active-line"
                            className="absolute bottom-3 left-0 top-3 w-[3px] rounded-full bg-[#F59E0B]"
                          />
                        )}

                        <div className="flex min-w-0 items-center gap-3.5">

                          {/* Animated Icon Box */}

                          <span
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-all duration-300 group-hover:scale-105 ${
                              active
                                ? "bg-[#07377B] text-white shadow-[0_3px_12px_rgba(7,55,123,0.18)]"
                                : "bg-white text-[#26352E] group-hover:bg-[#07377B] group-hover:text-white"
                            }`}
                          >

                            <Icon
                              size={19}
                              strokeWidth={1.8}
                            />

                          </span>

                          {/* Navigation Label */}

                          <span
                            className={`text-[16px] font-bold ${
                              language === "mr"
                                ? "font-marathi"
                                : ""
                            }`}
                          >

                            {t(
                              item.name,
                              item.marathi
                            )}

                          </span>

                        </div>

                        {/* Right Side Arrow */}

                        <div className="flex shrink-0 items-center gap-2">

                          <span className="text-[10px] font-semibold text-[#07377B]">

                            {String(
                              index + 1
                            ).padStart(2, "0")}

                          </span>

                          <ChevronRight
                            size={17}
                            strokeWidth={1.8}
                            className={`transition-transform duration-300 group-hover:translate-x-1 ${
                              active
                                ? "text-[#F59E0B]"
                                : "text-[#07377B]"
                            }`}
                          />

                        </div>

                      </Link>

                    </motion.div>
                  );
                })}

              </motion.div>

              {/* =========================================
                  MOBILE LIGHT UP BUTTON
              ========================================= */}

              <motion.div
                initial={{
                  opacity: 0,
                  y: reduceMotion ? 0 : 15,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration,
                  delay:
                    reduceMotion ? 0 : 0.4,
                  ease,
                }}
                className="px-4 pb-6 pt-2 sm:px-5"
              >

                <DonateButton mobile onClick={openDonation} />

              </motion.div>

              {/* =========================================
                  MOBILE CONTACT INFORMATION
              ========================================= */}

              <motion.div
                initial={{
                  opacity: 0,
                  y: reduceMotion ? 0 : 15,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration,
                  delay:
                    reduceMotion ? 0 : 0.48,
                  ease,
                }}
                className="mt-auto border-t border-[#07377B]/[0.07] bg-[#F5F8FC] px-6 py-6"
              >

                <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#07377B]">

                  {t(
                    "Connect With Us",
                    "आमच्याशी संपर्क साधा"
                  )}

                </span>

                {/* Quick Contact Buttons */}

                <div className="mt-4 grid grid-cols-2 gap-3">

                  <motion.a
                    href={`tel:${PHONE}`}
                    whileTap={
                      reduceMotion
                        ? {}
                        : { scale: 0.96 }
                    }
                    className="group flex items-center justify-center gap-2 rounded-lg border border-[#07552B]/10 bg-white px-3 py-3 text-[13px] font-semibold text-[#07552B] transition-all duration-300 hover:border-[#07552B] hover:bg-[#07552B] hover:text-white hover:shadow-[0_4px_15px_rgba(7,85,43,0.15)]"
                  >

                    <Phone
                      size={16}
                      className="transition-transform duration-300 group-hover:rotate-12"
                    />

                    {t("Call Us", "फोन करा")}

                  </motion.a>

                  <motion.a
                    href={`mailto:${EMAIL}`}
                    whileTap={
                      reduceMotion
                        ? {}
                        : { scale: 0.96 }
                    }
                    className="group flex items-center justify-center gap-2 rounded-lg border border-[#07377B]/10 bg-white px-3 py-3 text-[13px] font-semibold text-[#07377B] transition-all duration-300 hover:border-[#07377B] hover:bg-[#07377B] hover:text-white hover:shadow-[0_4px_15px_rgba(7,55,123,0.15)]"
                  >

                    <Mail
                      size={16}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5"
                    />

                    {t("Email Us", "ईमेल करा")}

                  </motion.a>

                </div>

                <div className="mt-5">
                  <p className="mb-2 text-[13px] font-bold text-[#07377B]">{t("Follow & Connect", "आमच्याशी जोडले जा")}</p>
                  <SocialLinks />
                </div>

                {/* Contact Details */}

                <div className="mt-5 flex flex-col gap-3.5">

                  <a
                    href={`tel:${PHONE}`}
                    className="flex items-center gap-3 text-[13px] font-semibold text-[#333333] transition-colors hover:text-[#07552B]"
                  >

                    <Phone
                      size={15}
                      className="shrink-0 text-[#07552B]"
                    />

                    +91 72773 85385

                  </a>

                  <a
                    href={`mailto:${EMAIL}`}
                    className="flex min-w-0 items-center gap-3 text-[12px] text-[#26352E] transition-colors hover:text-[#07377B]"
                  >

                    <Mail
                      size={15}
                      className="shrink-0 text-[#07377B]"
                    />

                    <span className="break-all">
                      {EMAIL}
                    </span>

                  </a>

                  <div className="flex items-center gap-3 text-[12px] text-[#26352E]">

                    <MapPin
                      size={15}
                      className="shrink-0 text-[#07552B]"
                    />

                    {t(
                      "Katraj, Pune, Maharashtra",
                      "कात्रज, पुणे, महाराष्ट्र"
                    )}

                  </div>

                  <div className="flex items-center gap-3 text-[12px] text-[#26352E]">

                    <Clock3
                      size={15}
                      className="shrink-0 text-[#07377B]"
                    />

                    {t(
                      "Mon – Sat: 10 AM – 6 PM",
                      "सोम – शनि: सकाळी १० ते सायं. ६"
                    )}

                  </div>

                </div>

              </motion.div>

            </motion.aside>

          </motion.div>
        )}

      </AnimatePresence>

    </header>
    {donationOpen && <DonationPopup onClose={closeDonation} />}
    </>
  );
}
