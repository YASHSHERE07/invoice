import { Link, NavLink } from "react-router-dom";
import React from "react";
import CreateInvoiceSheet from "../pages/Invoices/CreateInvoiceSheet";
import { motion } from "framer-motion";
export default function Sidebar() {
  return (
    <aside className="sticky top-0  w-90  mt-4 mb-13">
      <NavLink to="/settings">
        <motion.div
          whileHover={{ scale: 1.03, y: -1 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 340, damping: 22 }}
          className="relative flex items-center gap-3 overflow-hidden rounded-t-xl px-4 py-3 cursor-pointer"
          style={{
            background: "linear-gradient(135deg, #b91c1c 0%, #991b1b 100%)",
            border: "1px solid rgba(255,255,255,0.1)",
            boxShadow:
              "0 4px 20px rgba(185,28,28,0.4), inset 0 1px 0 rgba(255,255,255,0.08)",
            fontFamily: "'DM Sans', system-ui, sans-serif",
          }}
        >
          {/* Shine sweep */}
          <motion.div
            initial={{ x: "-100%", skewX: "-20deg" }}
            animate={{ x: "200%" }}
            transition={{
              duration: 2.4,
              repeat: Infinity,
              repeatDelay: 2,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute inset-0 w-1/3"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)",
            }}
          />

          {/* Spinning gear icon */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
            className="shrink-0 flex h-8 w-8 items-center justify-center rounded-lg"
            style={{
              background: "rgba(0,0,0,0.2)",
              border: "1px solid rgba(255,255,255,0.12)",
              color: "rgba(255,255,255,0.85)",
            }}
          >
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5"
            >
              <path d="M8 1.5v1M8 13.5v1M1.5 8h-1M14.5 8h1M3.05 3.05l.7.7M12.25 12.25l.7.7M12.25 3.75l-.7.7M3.75 12.25l-.7.7" />
              <path d="M6.3 2.3A6 6 0 0 1 9.7 2.3L10.2 4a4.1 4.1 0 0 1 1.2.7l1.7-.5a6 6 0 0 1 1.7 2.95l-1.4 1a4 4 0 0 1 0 1.4l1.4 1A6 6 0 0 1 13.1 13.1l-1.7-.5a4.1 4.1 0 0 1-1.2.7l-.5 1.7a6 6 0 0 1-3.4 0L5.8 13.3a4.1 4.1 0 0 1-1.2-.7l-1.7.5A6 6 0 0 1 1.2 10.1l1.4-1a4 4 0 0 1 0-1.4l-1.4-1A6 6 0 0 1 2.9 3.75l1.7.5a4.1 4.1 0 0 1 1.2-.7z" />
              <circle cx="8" cy="8" r="2" />
            </svg>
          </motion.div>

          {/* Text */}
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[13.5px] font-semibold tracking-tight text-white leading-none">
                Settings
              </span>
              <span
                className="rounded-md px-1.5 py-0.5 text-[8.5px] font-bold uppercase tracking-[0.12em]"
                style={{
                  background: "rgba(0,0,0,0.25)",
                  color: "rgba(255,255,255,0.7)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  fontFamily: "'DM Mono', monospace",
                }}
              >
                💱 Currency
              </span>
            </div>
            <p className="mt-0.5 text-[10.5px] font-light text-red-200/70 leading-none">
              GST · rounding · symbols
            </p>
          </div>

          {/* Arrow */}
          <motion.svg
            viewBox="0 0 8 8"
            fill="none"
            stroke="rgba(255,255,255,0.5)"
            strokeWidth="1.8"
            className="ml-auto h-3 w-3 shrink-0"
            animate={{ x: [0, 2, 0] }}
            transition={{
              duration: 1.6,
              repeat: Infinity,
              ease: "easeInOut",
              repeatDelay: 0.8,
            }}
          >
            <path
              d="M2 1.5l3 2.5-3 2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.svg>
        </motion.div>
      </NavLink>
      <CreateInvoiceSheet />
    </aside>
  );
}
