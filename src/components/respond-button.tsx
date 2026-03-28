"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export function RespondButton() {
  const [responded, setResponded] = useState(false);

  return (
    <motion.button
      type="button"
      onClick={() => setResponded(true)}
      className="relative w-full overflow-hidden rounded-full bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-700 sm:w-auto"
      whileTap={{ scale: 0.95 }}
      whileHover={{ scale: 1.03 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      <AnimatePresence mode="wait">
        {responded ? (
          <motion.span
            key="sent"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="inline-flex items-center gap-1.5"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
            Response Sent
          </motion.span>
        ) : (
          <motion.span
            key="respond"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            Respond to Project
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
