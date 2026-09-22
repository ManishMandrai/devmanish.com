import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const formRef = useRef();
  const [sent, setSent] = useState(false);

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

  const fieldClasses = `
    contact-field
    w-full bg-transparent
    font-mono text-sm py-2.5 px-1
    focus:outline-none
    transition-colors duration-200
    border-b border-[var(--btn-border)]
    text-[var(--text-primary)]
  `;

  return (
    <section className="max-w-3xl mx-auto px-4 py-16">
      {/* Terminal window */}
      <div
        className="
          rounded-xl overflow-hidden shadow-sm border
          border-[var(--btn-border)]
          bg-[var(--btn-bg)]
          backdrop-blur-md
          text-[var(--text-primary)]
        "
      >
        {/* Title bar */}
        <div
          className="flex items-center gap-2 px-4 py-3 border-b border-[var(--btn-border)]"
          style={{ backgroundColor: "color-mix(in srgb, var(--text-primary) 4%, transparent)" }}
        >
          <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
          <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
          <span className="w-3 h-3 rounded-full bg-[#27c93f]" />
          <span className="ml-2 text-xs font-mono opacity-60">
            contact.tsx
          </span>
        </div>

        {/* Body */}
        <div className="p-6">
          <p className="font-mono text-sm mb-6">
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
                required
              />
              <input
                type="email"
                name="your_Email"
                placeholder="email"
                className={fieldClasses}
                required
              />
            </div>

            <input
              type="text"
              name="subject"
              placeholder="subject (optional)"
              className={fieldClasses}
            />

            <textarea
              name="message"
              rows="4"
              placeholder="message"
              className={`${fieldClasses} resize-none`}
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
        .contact-field::placeholder {
          color: var(--text-primary);
          opacity: 0.45;
        }
      `}</style>
    </section>
  );
};

export default Contact;