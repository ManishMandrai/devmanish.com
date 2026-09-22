import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import useTheme from "../hooks/useThemeHook";

const Contact = () => {
  const formRef = useRef();
  const [sent, setSent] = useState(false);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        import.meta.env.VITE_SERVICE_ID,
        import.meta.env.VITE_TEMPLATE_ID,
        formRef.current,
        { publicKey: import.meta.env.VITE_PUBLIC_KEY }
      )
      .then(() => {
        setSent(true);
        formRef.current.reset();
        setTimeout(() => setSent(false), 3000);
      });
  };

  const cardBg = isDark ? "#0d0d0d" : "#ffffff";
  const headerBg = isDark ? "#161616" : "#f8f8f7";
  const borderColor = isDark ? "#2a2a2a" : "#e5e5e3";
  const textColor = isDark ? "#e8e6df" : "#1a1a1a";
  const mutedText = isDark ? "#8a8a86" : "#6b6b68";
  const placeholderColor = isDark ? "#5c5c58" : "#a3a3a0";

  const fieldClasses = `
    w-full bg-transparent
    font-mono text-sm py-2.5 px-1
    focus:outline-none
    transition-colors duration-200
  `;

  return (
    <section className="max-w-3xl mx-auto px-4 py-16">
   

      {/* Terminal window */}
      <div
        className="rounded-xl overflow-hidden shadow-sm border"
        style={{ backgroundColor: cardBg, borderColor }}
      >
        {/* Title bar */}
        <div
          className="flex items-center gap-2 px-4 py-3 border-b"
          style={{ backgroundColor: headerBg, borderColor }}
        >
          <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
          <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
          <span className="w-3 h-3 rounded-full bg-[#27c93f]" />
          <span
            className="ml-2 text-xs font-mono"
            style={{ color: mutedText }}
          >
            contact.tsx
          </span>
        </div>

        {/* Body */}
        <div className="p-6">
          <p className="font-mono text-sm mb-6" style={{ color: textColor }}>
            <span className="text-emerald-600 dark:text-emerald-400">$</span>{" "}
            send_message --to=manish
            <span className="text-emerald-600 dark:text-emerald-400 animate-pulse">
              _
            </span>
          </p>

          <form ref={formRef} onSubmit={sendEmail} className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <input
                type="text"
                name="to_name"
                placeholder="name"
                className={fieldClasses}
                style={{
                  color: textColor,
                  borderBottom: `1px solid ${borderColor}`,
                }}
                required
              />
              <input
                type="email"
                name="your_Email"
                placeholder="email"
                className={fieldClasses}
                style={{
                  color: textColor,
                  borderBottom: `1px solid ${borderColor}`,
                }}
                required
              />
            </div>

            <input
              type="text"
              name="subject"
              placeholder="subject (optional)"
              className={fieldClasses}
              style={{
                color: textColor,
                borderBottom: `1px solid ${borderColor}`,
              }}
            />

            <textarea
              name="message"
              rows="4"
              placeholder="message"
              className={`${fieldClasses} resize-none`}
              style={{
                color: textColor,
                borderBottom: `1px solid ${borderColor}`,
              }}
              required
            ></textarea>

            {sent && (
              <p className="font-mono text-sm text-emerald-600 dark:text-emerald-400">
                &gt; message sent successfully
              </p>
            )}

            <div className="flex justify-end">
              <button
                type="submit"
                className="
                  px-10 py-3 rounded cursor-pointer
                  bg-[#e50914] text-white font-mono font-semibold text-sm
                  shadow-md hover:shadow-lg
                  transition-all duration-200
                "
              >
                send() →
              </button>
            </div>
          </form>
        </div>
      </div>

      <style>{`
        section input::placeholder,
        section textarea::placeholder {
          color: ${placeholderColor};
        }
      `}</style>
    </section>
  );
};

export default Contact;