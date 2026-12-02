import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LuArrowDown,
  LuChevronRight,
  LuClipboardList,
  LuClock,
  LuExternalLink,
  LuHouse,
  LuMessageCircle,
  LuPhone,
} from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa";
import Seo from "../components/ui/Seo.jsx";
import { Reveal, ease } from "../components/ui/Reveal.jsx";
import { images } from "../assets/images.js";
import {
  admissionForm,
  officeHours,
  phones,
  school,
  whatsapp,
} from "../data/schoolData.js";

const supportHref = whatsapp.withMessage(
  `Hello Fazeelah School, I need help with the admission form for ${school.admissionYear}.`,
);

/* ------------------------------------------------------------------ */
/*  Hero with the two choices: apply online / chat on WhatsApp         */
/* ------------------------------------------------------------------ */
function Hero() {
  return (
    <section
      className="relative isolate overflow-hidden bg-forest-900 pb-16 pt-[120px] text-ivory sm:pb-20 lg:pt-[160px]"
      aria-labelledby="admissions-heading"
    >
      <img
        src={images.schoolFront}
        alt=""
        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-20"
        fetchPriority="high"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-b from-forest-900/80 via-forest-900/90 to-forest-900"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 -top-20 -z-10 h-96 w-96 rounded-full bg-[#F2B632]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-site">
        <motion.div
          className="mx-auto max-w-3xl text-center"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
        >
          <nav aria-label="Breadcrumb" className="flex justify-center">
            <ol className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold text-white/75">
              <li>
                <Link
                  to="/"
                  className="inline-flex items-center gap-1.5 hover:text-[#F2B632]"
                >
                  <LuHouse className="h-3.5 w-3.5" aria-hidden="true" /> Home
                </Link>
              </li>
              <li aria-hidden="true">
                <LuChevronRight className="h-3.5 w-3.5 text-white/40" />
              </li>
              <li aria-current="page" className="text-[#F2B632]">
                Admissions
              </li>
            </ol>
          </nav>

          <p className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#F2B632]/40 bg-[#F2B632]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F2B632] sm:text-xs">
            <span
              className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#F2B632]"
              aria-hidden="true"
            />
            Admissions Open {school.admissionYear}
          </p>
          <h1
            id="admissions-heading"
            className="mt-5 text-[2.4rem] font-medium leading-[1.08] !text-white sm:text-[3.2rem] lg:text-[3.6rem]"
          >
            Apply for <span className="italic text-[#F7C3A6]">Admission</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            {school.classesOffered} · Apply online in a few minutes, or chat
            with our admissions team on WhatsApp for any help.
          </p>
        </motion.div>

        {/* Two ways to start */}
        <motion.div
          className="mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-2"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
        >
          <a
            href="#apply-form"
            className="group relative flex flex-col overflow-hidden rounded-[28px] bg-ivory p-7 text-ink shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)] transition-transform duration-300 hover:-translate-y-1 sm:p-8"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest text-[#F2B632]">
              <LuClipboardList className="h-6 w-6" aria-hidden="true" />
            </span>
            <span className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-clay">
              Step 1 · Apply here
            </span>
            <span className="mt-2 font-serif text-2xl text-ink">
              Fill the Admission Form
            </span>
            <span className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">
              Complete the online application form below and submit it. Our team
              will receive it instantly.
            </span>
            <span className="mt-6 inline-flex min-h-[48px] w-fit items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-bold text-white transition-colors group-hover:bg-forest-700">
              Start application{" "}
              <LuArrowDown
                className="h-4 w-4 transition-transform group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </span>
          </a>

          <a
            href={supportHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex flex-col overflow-hidden rounded-[28px] border border-white/15 bg-white/[0.06] p-7 text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#25D366]/60 hover:bg-white/[0.09] sm:p-8"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#25D366] text-white">
              <FaWhatsapp className="h-6 w-6" aria-hidden="true" />
            </span>
            <span className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-[#7EE2A8]">
              Step 2 · Need help?
            </span>
            <span className="mt-2 font-serif text-2xl text-white">
              Chat with Admissions
            </span>
            <span className="mt-2 flex-1 text-sm leading-relaxed text-white/70">
              Questions about seats, hostel, transport or the form? Chat with
              our admissions team on WhatsApp.
            </span>
            <span className="mt-6 inline-flex min-h-[48px] w-fit items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-[#0B3B22] transition-colors group-hover:bg-[#2FE073]">
              <FaWhatsapp className="h-4 w-4" aria-hidden="true" /> Chat on
              WhatsApp
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  The Google Form + help panel                                       */
/* ------------------------------------------------------------------ */
function FormSection() {
  const [loaded, setLoaded] = useState(false);

  return (
    <section
      id="apply-form"
      className="section-y scroll-mt-20 bg-ivory"
      aria-labelledby="form-heading"
    >
      <div className="container-site grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-10">
        {/* Form card */}
        <div className="min-w-0 overflow-hidden rounded-[28px] border border-forest/10 bg-white shadow-card">
          <div className="flex flex-col gap-4 border-b border-forest/10 bg-sage/60 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <p className="eyebrow">Online Application</p>
              <h2
                id="form-heading"
                className="mt-1 text-2xl font-medium sm:text-3xl"
              >
                Admission Form {school.admissionYear}
              </h2>
            </div>
            <a
              href={admissionForm.shareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-forest/20 bg-white px-4 py-2 text-xs font-bold text-forest transition-colors hover:border-forest hover:bg-forest hover:text-white"
            >
              Open in new tab{" "}
              <LuExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="relative bg-[#F0EBF8]">
            {!loaded && (
              <div
                className="absolute inset-x-0 top-0 flex flex-col items-center gap-3 py-24 text-sm text-ink-soft"
                role="status"
              >
                <span className="h-10 w-10 animate-spin rounded-full border-2 border-forest/20 border-t-forest" />
                Loading the admission form…
              </div>
            )}
            <iframe
              src={admissionForm.embedUrl}
              title={`${school.name} – Admission Form ${school.admissionYear}`}
              className={`block w-full transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
              style={{ height: admissionForm.height || 1600, border: 0 }}
              loading="lazy"
              onLoad={() => setLoaded(true)}
            >
              Loading…
            </iframe>
          </div>

          <p className="border-t border-forest/10 px-5 py-4 text-center text-xs text-ink-soft sm:px-8">
            Form not showing correctly?{" "}
            <a
              href={admissionForm.shareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-clay underline-offset-4 hover:underline"
            >
              Open it in Google Forms
            </a>{" "}
            or{" "}
            <a
              href={supportHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#128C4B] underline-offset-4 hover:underline"
            >
              apply on WhatsApp
            </a>
            .
          </p>
        </div>

        {/* Help panel */}
        <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <div className="rounded-[24px] border border-forest/10 bg-white p-6 shadow-card">
              <p className="eyebrow">How it works</p>
              <ol className="mt-5 space-y-5">
                {(admissionForm.steps || []).map((s, i) => (
                  <li key={s.title} className="flex gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-forest font-serif text-[#F2B632]">
                      {i + 1}
                    </span>
                    <span>
                      <span className="block font-semibold text-ink">
                        {s.title}
                      </span>
                      <span className="mt-0.5 block text-sm leading-relaxed text-ink-soft">
                        {s.text}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          <Reveal>
            <div className="relative overflow-hidden rounded-[24px] bg-forest p-6 text-ivory">
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#25D366]/20 blur-2xl"
                aria-hidden="true"
              />
              <LuMessageCircle
                className="h-7 w-7 text-[#F2B632]"
                aria-hidden="true"
              />
              <p className="mt-3 font-serif text-xl text-white">
                Need help with the form?
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-ivory/70">
                Our admissions team is happy to guide you on WhatsApp or by
                phone.
              </p>
              <a
                href={supportHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-[#0B3B22] transition-colors hover:bg-[#2FE073]"
              >
                <FaWhatsapp className="h-4 w-4" aria-hidden="true" /> Chat on
                WhatsApp
              </a>
              <div className="mt-4 space-y-2 text-sm">
                {phones.map((p) => (
                  <a
                    key={p.href}
                    href={p.href}
                    className="flex items-center gap-2.5 text-ivory/80 hover:text-white"
                  >
                    <LuPhone
                      className="h-4 w-4 text-[#F2B632]"
                      aria-hidden="true"
                    />{" "}
                    {p.label}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="flex items-start gap-3 rounded-[24px] border border-forest/10 bg-white p-5 shadow-card">
              <LuClock
                className="mt-0.5 h-5 w-5 shrink-0 text-clay"
                aria-hidden="true"
              />
              <div className="text-sm">
                <p className="font-semibold text-ink">Office hours</p>
                <p className="text-ink-soft">{officeHours.summary}</p>
                <p className="text-ink-soft">{officeHours.closed}</p>
              </div>
            </div>
          </Reveal>
        </aside>
      </div>
    </section>
  );
}

export default function Admissions() {
  return (
    <>
      <Seo
        title={`Admissions ${school.admissionYear} | Apply Online | ${school.name}`}
        description={`Apply online for admission to ${school.name}, Dharmavaram – ${school.classesOffered}, session ${school.admissionYear}. Fill the admission form or chat with our admissions team on WhatsApp.`}
        path="/admissions"
      />
      <Hero />
      <FormSection />
    </>
  );
}
