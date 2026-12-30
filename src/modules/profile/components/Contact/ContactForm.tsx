"use client";

import React, { useState, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import siteConfig from "@/content/siteConfig";
import { FiSend } from "react-icons/fi";

const inputVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function Form() {
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const { contact, person } = siteConfig;
  // The message handed to the email app, kept so the visitor can copy it.
  const [draft, setDraft] = useState<string | null>(null);
  const [copyStatus, setCopyStatus] = useState("");
  // False in the server HTML: without JavaScript the form cannot send.
  const ready = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  // Hands the message to the visitor's own email app. Inputs are `required`.
  function sendEmail(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const field = (name: string) => String(data.get(name)).trim();
    const body = `${field("message")}\n\n${field("first_name")} ${field("last_name")} <${field("email")}>`;

    setDraft(`To: ${person.email}\nSubject: ${field("subject")}\n\n${body}`);
    setCopyStatus("");
    window.location.href = `mailto:${person.email}?subject=${encodeURIComponent(field("subject"))}&body=${encodeURIComponent(body)}`;
  }

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft!);
      setCopyStatus("Message copied.");
    } catch {
      setCopyStatus("Could not copy. Select the text in the form instead.");
    }
  }

  /* Shared field class — borderless top/sides, only bottom rule */
  const fieldCls = (name: string) =>
    `block w-full bg-transparent border-0 border-b py-3 text-gray-900 dark:text-white placeholder-gray-600 dark:placeholder-gray-400 transition-colors duration-200 ${
      focusedField === name
        ? "border-gray-900 dark:border-white"
        : "border-gray-300 dark:border-darkBorder"
    }`;

  return (
    <>
      <motion.form
        initial="hidden"
        animate="visible"
        className="space-y-0"
        onSubmit={sendEmail}
        onChange={() => setDraft(null)}
      >
        {/* Name row */}
        <div className="grid sm:grid-cols-2 gap-x-10">
          {/* First Name */}
          <motion.div variants={inputVariants} className="py-2">
            <label
              htmlFor="first_name"
              className="block font-mono text-[9px] tracking-[0.4em] uppercase text-gray-600 dark:text-gray-400 mb-1"
            >
              First Name
            </label>
            <input
              type="text"
              name="first_name"
              id="first_name"
              onFocus={() => setFocusedField("first_name")}
              onBlur={() => setFocusedField(null)}
              className={fieldCls("first_name")}
              placeholder="John"
              required
            />
          </motion.div>

          {/* Last Name */}
          <motion.div variants={inputVariants} className="py-2">
            <label
              htmlFor="last_name"
              className="block font-mono text-[9px] tracking-[0.4em] uppercase text-gray-600 dark:text-gray-400 mb-1"
            >
              Last Name
            </label>
            <input
              type="text"
              name="last_name"
              id="last_name"
              onFocus={() => setFocusedField("last_name")}
              onBlur={() => setFocusedField(null)}
              className={fieldCls("last_name")}
              placeholder="Doe"
              required
            />
          </motion.div>
        </div>

        {/* Email */}
        <motion.div variants={inputVariants} className="py-2">
          <label
            htmlFor="email"
            className="block font-mono text-[9px] tracking-[0.4em] uppercase text-gray-600 dark:text-gray-400 mb-1"
          >
            Email Address
          </label>
          <input
            type="email"
            name="email"
            id="email"
            onFocus={() => setFocusedField("email")}
            onBlur={() => setFocusedField(null)}
            className={fieldCls("email")}
            placeholder="john.doe@example.com"
            required
          />
        </motion.div>

        {/* Subject */}
        <motion.div variants={inputVariants} className="py-2">
          <label
            htmlFor="subject"
            className="block font-mono text-[9px] tracking-[0.4em] uppercase text-gray-600 dark:text-gray-400 mb-1"
          >
            Subject
          </label>
          <input
            type="text"
            name="subject"
            id="subject"
            onFocus={() => setFocusedField("subject")}
            onBlur={() => setFocusedField(null)}
            className={fieldCls("subject")}
            placeholder="Project Discussion"
            required
          />
        </motion.div>

        {/* Message */}
        <motion.div variants={inputVariants} className="py-2">
          <label
            htmlFor="message"
            className="block font-mono text-[9px] tracking-[0.4em] uppercase text-gray-600 dark:text-gray-400 mb-1"
          >
            Message
          </label>
          <textarea
            name="message"
            id="message"
            rows={5}
            onFocus={() => setFocusedField("message")}
            onBlur={() => setFocusedField(null)}
            className={`${fieldCls("message")} resize-none`}
            placeholder="Tell me about your project or idea..."
            required
          />
        </motion.div>

        {/* Submit */}
        <motion.div variants={inputVariants} className="pt-8">
          <button
            type="submit"
            disabled={!ready}
            className="group relative inline-flex items-center gap-3 px-7 py-3 border border-gray-900 dark:border-white text-gray-900 dark:text-white font-semibold text-sm tracking-wide overflow-hidden hover:text-white dark:hover:text-gray-900 transition-colors duration-300"
          >
            {/* fill layer */}
            <span className="absolute inset-0 bg-gray-900 dark:bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]" />
            <span className="relative z-10 flex items-center gap-2">
              Send Message
              <FiSend className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </span>
          </button>
        </motion.div>

        <noscript>
          <p className="pt-4 text-sm text-gray-600 dark:text-gray-400">
            This form needs JavaScript. Email me at {person.email} instead.
          </p>
        </noscript>

        {/* Fallback: a mailto link fails silently without an email app */}
        <div role="status" className="text-sm text-gray-600 dark:text-gray-400">
          {draft && (
            <div className="pt-5 space-y-2">
              <p>
                Your email app should open with the message ready. If nothing
                happens, copy it and send it to{" "}
                <span className="font-semibold break-all text-gray-900 dark:text-white">
                  {person.email}
                </span>
                .
              </p>
              <button
                type="button"
                onClick={copyDraft}
                className="py-2 pointer-coarse:min-h-11 font-semibold underline underline-offset-4 text-gray-900 dark:text-white"
              >
                Copy message
              </button>
              <p>{copyStatus}</p>
            </div>
          )}
        </div>

        {/* Privacy note */}
        <motion.p
          variants={inputVariants}
          className="pt-5 font-mono text-[9px] tracking-[0.3em] uppercase text-gray-600 dark:text-gray-400"
        >
          {contact.privacyNote}
        </motion.p>
      </motion.form>
    </>
  );
}
