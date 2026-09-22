import React, { useState } from "react";
import { FaHeart } from "react-icons/fa";

const Footer = () => {
  const [currentYear] = useState(new Date().getFullYear());

  return (
    <footer className=" mx-auto px-2 py-4">
      <div
        className="
          rounded-2xl border border-[var(--btn-border)]
          bg-[var(--btn-bg)] backdrop-blur-md
          px-2 py-4 sm:px-6
          flex flex-wrap items-center justify-center sm:justify-between
          gap-3
          font-mono text-sm
          text-center sm:text-left
        "
      >
        <p className="text-[var(--text-primary)]">
          <span className="text-emerald-600 dark:text-emerald-400">
            manish@portfolio
          </span>
          <span className="opacity-50"> :~$ </span>
          <span className="font-semibold">echo "thanks for scrolling"</span>
          {/* <span className="text-emerald-600 dark:text-emerald-400">_</span> */}
        </p>

        <p className="flex items-center gap-1.5 text-xs text-[var(--text-primary)] opacity-60">
          <span>&copy; {currentYear} &middot; Built with ❤️ by Manish</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;